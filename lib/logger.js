// Small leveled logger. Console gets colour when attached to a TTY; a run log file gets plain text plus stack traces.
// Levels: debug < info < warn < error. Set LOG_LEVEL in .env to change the minimum (default info).
import { appendFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };
const COLOURS = { debug: '\x1b[90m', info: '\x1b[36m', warn: '\x1b[33m', error: '\x1b[31m' };
const RESET = '\x1b[0m';

let minLevel = LEVELS[process.env.LOG_LEVEL] ?? LEVELS.info;
let fileSink = null;

export const setLogLevel = (level) => { minLevel = LEVELS[level] ?? minLevel; };

export function setLogFile(file) {
  mkdirSync(path.dirname(file), { recursive: true });
  fileSink = file;
}

// detail: an Error (its stack goes to the file, and to the console at debug level) or extra text.
export function createLogger(scope) {
  const write = (level, message, detail) => {
    if (LEVELS[level] < minLevel) return;
    const stamp = new Date().toISOString().slice(11, 19);
    const line = `${stamp} ${level.toUpperCase().padEnd(5)} [${scope}] ${message}`;
    const colour = process.stderr.isTTY && COLOURS[level] ? COLOURS[level] : '';
    const text = detail && (level === 'debug' || fileSink) ? `${line}\n${detail}` : line;
    const out = level === 'warn' || level === 'error' ? console.error : console.log;
    out(colour ? `${colour}${line}${RESET}` : line);
    if (detail && level === 'debug') console.log(detail);
    if (fileSink) appendFileSync(fileSink, text + '\n');
  };
  const describe = (e) => (e instanceof Error ? e.stack || e.message : e == null ? null : String(e));
  return {
    debug: (m, e) => write('debug', m, describe(e)),
    info: (m) => write('info', m),
    warn: (m, e) => write('warn', m, describe(e)),
    error: (m, e) => write('error', e instanceof Error ? `${m}: ${e.message}` : m, describe(e))
  };
}

export const silentLogger = { debug() {}, info() {}, warn() {}, error() {} };
