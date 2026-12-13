import { z } from 'zod';

// Node 21.7+ can load .env natively; no `dotenv` package needed.
// In production (Render) there is no .env file: real env vars are set in the dashboard,
// so a missing file is fine and we ignore that error.
try {
  process.loadEnvFile();
} catch {
  /* no .env file: rely on real environment variables */
}

// "Fail fast": validate config once at startup instead of discovering a missing
// variable at 2am when the first request hits that code path.
const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
});

const parsed = EnvSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
