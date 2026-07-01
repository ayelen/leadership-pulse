/**
 * Environment variable loader & validator.
 *
 * Why Zod for env validation:
 *   Crashes fast at startup with a clear message if a required variable is
 *   missing or malformed — far better than a cryptic runtime error deep in
 *   business logic.  The parsed `env` object is fully typed so callers never
 *   deal with `string | undefined`.
 */

import 'dotenv/config';
import { z } from 'zod';

// ─────────────────────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────────────────────

const envSchema = z.object({
  // Application
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),

  // LLM
  LLM_PROVIDER: z.enum(['anthropic', 'openai']).default('anthropic'),
  ANTHROPIC_API_KEY: z.string().optional(),
  ANTHROPIC_MODEL: z.string().default('claude-3-5-sonnet-20241022'),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().default('gpt-4o'),

  // Storage
  STORAGE_ROOT: z.string().default('./data'),

  // Workspaces
  ENABLED_WORKSPACES: z
    .string()
    .default('quizlet')
    .transform((val: string) => val.split(',').map((s: string) => s.trim())),
});

// ─────────────────────────────────────────────────────────────────────────────
// Parse & export
// ─────────────────────────────────────────────────────────────────────────────

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:\n');
  console.error(parsed.error.format());
  process.exit(1);
}

/**
 * Validated, typed environment configuration.
 *
 * Import this instead of accessing `process.env` directly anywhere in the app.
 *
 * @example
 * import { env } from '../config/env.js';
 * console.log(env.LLM_PROVIDER); // 'anthropic'
 */
export const env = parsed.data;

export type Env = typeof env;
