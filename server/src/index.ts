import { env } from './config/env.js'; // first import, so config is validated before anything else runs
import { createApp } from './app.js';

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.log(`API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
});

// Graceful shutdown: on SIGTERM (sent by Render/Docker on redeploy) or Ctrl+C,
// stop accepting new connections and let in-flight requests finish before exiting.
// Phase 2 will also close the MongoDB connection here.
function shutdown(signal: string) {
  console.log(`${signal} received, shutting down...`);
  server.close(() => process.exit(0));
  // Safety net: force exit if connections don't drain in 10s. unref() so this
  // timer alone doesn't keep the event loop alive.
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
