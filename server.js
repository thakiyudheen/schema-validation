#!/usr/bin/env node
// Express API for the schema checker.
//
//   POST /review-urls            run now and wait for the summary
//   POST /review-urls?async=1    start now, return 202, poll GET /status
//   GET  /status                 current state and last result
//   GET  /health                 health check
//
// The actual work lives in index.js (`run()`), so `node index.js` still runs
// one check directly without starting this server.
//
// Run: node server   |   npm start
import express from 'express';
import { loadDotEnv } from './lib/config.js';
import { createLogger } from './lib/logger.js';
import { SheetError } from './lib/sheet.js';
import { run } from './index.js';

await loadDotEnv();

const log = createLogger('server');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

// ---------------------------------------------------------------------------
// Run state
// ---------------------------------------------------------------------------
let running = false;
let lastRun = null;

/** Starts one run unless one is already going. Never throws. */
async function startRun() {
  if (running) return null;
  running = true;
  const startedAt = new Date().toISOString();
  const started = Date.now();
  try {
    const result = await run();
    lastRun = { startedAt, finishedAt: new Date().toISOString(), durationMs: Date.now() - started, ok: result.ok, result };
  } catch (e) {
    if (!(e instanceof SheetError)) log.error('run failed', e);
    else log.error(e.message);
    lastRun = { startedAt, finishedAt: new Date().toISOString(), durationMs: Date.now() - started, ok: false, error: e.message };
  } finally {
    running = false;
  }
  return lastRun;
}

// ---------------------------------------------------------------------------
// HTTP API
// ---------------------------------------------------------------------------
const app = express();
app.disable('x-powered-by');
app.use(express.json());

const handleRun = async (req, res) => {
  if (running) return res.status(409).json({ error: 'a run is already in progress', lastRun });

  const isAsync = req.query.async === '1' || req.query.async === 'true' || req.query.wait === 'false';
  if (isAsync) {
    startRun();
    return res.status(202).json({ started: true, status: '/status' });
  }

  const outcome = await startRun();
  return res.status(outcome?.ok ? 200 : 500).json(outcome ?? { error: 'run did not start' });
};

app.get('/', (req, res) => {
  res.json({
    service: 'jobbatical-schema-view',
    running,
    endpoints: {
      'POST /review-urls': 'trigger a run and wait for the summary',
      'POST /review-urls?async=1': 'trigger a run and return 202 immediately',
      'GET /status': 'current state and last result',
      'GET /health': 'health check'
    }
  });
});

app.get('/health', (req, res) => res.json({ ok: true, running }));
app.get('/status', (req, res) => res.json({ running, lastRun }));

app.post('/review-urls', handleRun);
app.get('/review-urls', handleRun);

app.use((req, res) => res.status(404).json({ error: 'not found', path: req.path }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  log.error('request failed', err);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, HOST, () => {
  log.info(`listening on http://${HOST}:${PORT}`);
  log.info('trigger: POST /review-urls');
});
