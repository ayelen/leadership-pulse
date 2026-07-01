/**
 * Structured logger.
 *
 * Why a thin wrapper instead of console.*:
 *   - Adds timestamp and log level to every message.
 *   - Respects the LOG_LEVEL environment variable so debug logs are silent in
 *     production without any code changes.
 *   - Provides a factory (createLogger) so each module can tag its output with
 *     a context name — making log streams easy to filter.
 *   - Designed to be swapped for a production logger (Pino, Winston) later by
 *     changing only this file.
 */

import type { LogLevel } from './types/common.types.js';

const LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

function currentLevel(): LogLevel {
  const raw = process.env['LOG_LEVEL'] ?? 'info';
  return (raw as LogLevel) in LEVELS ? (raw as LogLevel) : 'info';
}

function shouldLog(level: LogLevel): boolean {
  return LEVELS[level] >= LEVELS[currentLevel()];
}

function format(level: LogLevel, context: string, message: string, meta?: unknown): string {
  const ts = new Date().toISOString();
  const base = `[${ts}] [${level.toUpperCase().padEnd(5)}] [${context}] ${message}`;
  return meta !== undefined ? `${base} ${JSON.stringify(meta)}` : base;
}

export interface Logger {
  debug(message: string, meta?: unknown): void;
  info(message: string, meta?: unknown): void;
  warn(message: string, meta?: unknown): void;
  error(message: string, meta?: unknown): void;
  child(childContext: string): Logger;
}

/**
 * Creates a named logger instance.
 *
 * @example
 * const log = createLogger('SlackCollector');
 * log.info('Connected to workspace', { workspaceId: 'quizlet' });
 */
export function createLogger(context: string): Logger {
  return {
    debug(message: string, meta?: unknown): void {
      if (shouldLog('debug')) console.warn(format('debug', context, message, meta));
    },
    info(message: string, meta?: unknown): void {
      if (shouldLog('info')) console.warn(format('info', context, message, meta));
    },
    warn(message: string, meta?: unknown): void {
      if (shouldLog('warn')) console.warn(format('warn', context, message, meta));
    },
    error(message: string, meta?: unknown): void {
      if (shouldLog('error')) console.error(format('error', context, message, meta));
    },
    child(childContext: string): Logger {
      return createLogger(`${context}:${childContext}`);
    },
  };
}

/** Root application logger. Use createLogger() for module-scoped loggers. */
export const rootLogger = createLogger('App');
