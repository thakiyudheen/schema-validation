// Google Apps Script for the schema-view sheet. Same spreadsheet as before.
//
// doGet  (unchanged): reads the input pages and URLs from SOURCE_SHEET.
// doPost (new): receives {data} from schema-view (sheet-post-report.json) and adds the rows to the top of 'Log'.
//                     Nothing is overwritten. Invalid rows are added too, with status 'rejected' and the reason.
//
// After changing this file: Deploy > Manage deployments > Edit > Version: New version > Deploy.
// Keeping the same deployment keeps the same URL, so SHEET_WEBHOOK_URL in .env stays valid.

const SHEET_ID = '1ZZXhmNqE-U3pDw2VdXAztSpD3x4Ai6eNNg4Je05lYko';
const SOURCE_SHEET = 'Sheet1';   // input, read by doGet
const RESULT_SHEET = 'Log';     // the only tab: valid rows overwritten by URL, invalid rows added with status 'rejected'

// Result tab columns, in sheet order. Change the order here to change the sheet.
// Keys sent by schema-view that are not in this list (for example reportFile) are not written.
const RESULT_COLUMNS = [
  'checkedAt', 'pageUrl', 'status',
  'expectedFound', 'missingNodes', 'nodeTypes',
  'errors', 'errorNodes', 'errorDetails',
  'warnings', 'warningNodes', 'warningDetails',
  'page', 'row', 'url', 'pageType',
  'updatedAt'
];
const VALID_STATUS = ['pass', 'warn', 'fail', 'error'];

// ---------- GET (unchanged) ----------

function doGet() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SOURCE_SHEET);
  const values = sheet.getDataRange().getValues();

  const pages = [];          // final result
  const byName = {};         // quick lookup so same name is never duplicated
  let currentName = '';

  for (let i = 0; i < values.length; i++) {
    const rowNumber = i + 1;                       // real sheet row number
    const colA = String(values[i][0]).trim();
    const colC = String(values[i][2]).trim();

    // If A is filled, it becomes the current page name; if empty, keep the last one
    if (colA) currentName = colA;
    if (!currentName) continue;

    // Skip header-like or empty URL cells
    if (!colC || !/^https?:\/\//i.test(colC)) continue;

    if (!byName[currentName]) {
      byName[currentName] = { name: currentName, urls: [] };
      pages.push(byName[currentName]);
    }
    byName[currentName].urls.push({ row: rowNumber, url: colC });
  }

  return json(pages);
}

// ---------- POST (new) ----------

function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    lock.waitLock(30000);
    locked = true;

    const body = JSON.parse(e.postData.contents);
    if (body.type && body.type !== 'Schema') throw new Error(`unknown type "${body.type}"`);
    if (!Array.isArray(body.data)) throw new Error('data must be a list of rows');

    const summary = writeResults(body.data);
    return json(Object.assign({ status: 'ok' }, summary));
  } catch (err) {
    const message = String(err && err.message ? err.message : err);
    appendRows(RESULT_SHEET, RESULT_COLUMNS, [rejectedLine(now(), '-', message)]);
    return json({ status: 'error', message: message });
  } finally {
    if (locked) lock.releaseLock();
  }
}

// Adds the batch to the top of the Log tab (newest first, right under the header). Nothing is overwritten.
function writeResults(rows) {
  const sheet = getOrCreateSheet(SpreadsheetApp.openById(SHEET_ID), RESULT_SHEET);
  sheet.getRange(1, 1, 1, RESULT_COLUMNS.length).setValues([RESULT_COLUMNS]);
  sheet.setFrozenRows(1);

  const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
  let written = 0;
  let rejected = 0;
  const lines = rows.map((item) => {
    const problem = checkRow(item);
    if (problem) {
      rejected++;
      return rejectedLine(stamp, item && item.url ? String(item.url) : '-', problem);
    }
    written++;
    return RESULT_COLUMNS.map((column) => {
      if (column === 'updatedAt') return stamp;
      const v = item[column];
      return v === undefined || v === null ? '' : v;
    });
  });

  if (lines.length) {
    sheet.insertRowsBefore(2, lines.length);
    sheet.getRange(2, 1, lines.length, RESULT_COLUMNS.length).setValues(lines);
  }
  return { written: written, rejected: rejected, updatedAt: stamp };
}

// A row that is not valid, written to the same tab in column order: status 'rejected' and the reason in errorDetails.
function rejectedLine(stamp, url, reason) {
  return RESULT_COLUMNS.map((column) => {
    if (column === 'checkedAt' || column === 'updatedAt') return stamp;
    if (column === 'url') return url;
    if (column === 'status') return 'rejected';
    if (column === 'errorDetails') return reason;
    return '';
  });
}

// Returns a reason when the row must not be written to the result tab, otherwise null.
function checkRow(item) {
  if (!item || typeof item !== 'object') return 'row is not an object';
  if (!item.url) return 'missing url';
  if (!/^https?:\/\//i.test(String(item.url).trim())) return 'url is not http(s)';
  if (!VALID_STATUS.includes(item.status)) return `status "${item.status}" is not one of ${VALID_STATUS.join(', ')}`;
  return null;
}

// ---------- helpers ----------

function getOrCreateSheet(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function appendRows(sheetName, columns, rows) {
  if (!rows.length) return;
  const sheet = getOrCreateSheet(SpreadsheetApp.openById(SHEET_ID), sheetName);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, columns.length).setValues([columns]);
    sheet.setFrozenRows(1);
  }
  sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, columns.length).setValues(rows);
}

function now() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
