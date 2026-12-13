import express from 'express';

// We separate "build the app" (app.ts) from "start listening" (index.ts).
// Why: tests (Supertest, Phase 6) can import createApp() and fire requests
// without opening a real network port.
export function createApp() {
  const app = express();

  // Built-in middleware: parses JSON request bodies into req.body.
  // The limit protects against huge payloads (a cheap DoS vector).
  app.use(express.json({ limit: '100kb' }));

  // Health check: used by Render (Phase 7) to know the service is alive.
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  });

  return app;
}
