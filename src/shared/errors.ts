/**
 * Custom error hierarchy.
 *
 * Why custom errors:
 *   - Allows callers to `catch (e) { if (e instanceof CollectorError) ... }`
 *     without relying on string matching of error messages.
 *   - Carries structured context (workspaceId, source, etc.) alongside the
 *     human-readable message so structured loggers can index on it.
 *   - Provides a consistent `toJSON()` for serialisation to storage / logs.
 */

import type { IntegrationSource } from './types/common.types.js';

// ─────────────────────────────────────────────────────────────────────────────
// Base
// ─────────────────────────────────────────────────────────────────────────────

export abstract class LeadershipPulseError extends Error {
  /**
   * Machine-readable error code.
   * Declared as `string` (not a literal) so subclasses can freely narrow it.
   */
  abstract readonly code: string;

  constructor(
    message: string,
    public readonly context: Record<string, unknown> = {},
  ) {
    super(message);
    this.name = this.constructor.name;
    // Ensure prototype chain is correct for instanceof checks in transpiled JS.
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      context: this.context,
    };
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Configuration errors
// ─────────────────────────────────────────────────────────────────────────────

export class ConfigurationError extends LeadershipPulseError {
  override readonly code: string = 'CONFIGURATION_ERROR';
}

export class MissingEnvVarError extends LeadershipPulseError {
  override readonly code: string = 'MISSING_ENV_VAR';

  constructor(variableName: string) {
    super(`Required environment variable "${variableName}" is not set.`, { variableName });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Workspace errors
// ─────────────────────────────────────────────────────────────────────────────

export class WorkspaceNotFoundError extends LeadershipPulseError {
  override readonly code: string = 'WORKSPACE_NOT_FOUND';

  constructor(workspaceId: string) {
    super(`Workspace "${workspaceId}" is not registered.`, { workspaceId });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Collector errors
// ─────────────────────────────────────────────────────────────────────────────

export class CollectorError extends LeadershipPulseError {
  override readonly code: string = 'COLLECTOR_ERROR';

  constructor(source: IntegrationSource, message: string, context: Record<string, unknown> = {}) {
    super(message, { source, ...context });
  }
}

export class CollectorAuthError extends LeadershipPulseError {
  override readonly code: string = 'COLLECTOR_AUTH_ERROR';

  constructor(source: IntegrationSource, detail?: string) {
    super(`Authentication failed for "${source}".${detail ? ` ${detail}` : ''}`, { source });
  }
}

export class CollectorRateLimitError extends LeadershipPulseError {
  override readonly code: string = 'COLLECTOR_RATE_LIMIT';

  constructor(
    public readonly source: IntegrationSource,
    public readonly retryAfterSeconds: number,
  ) {
    super(`Rate limited by "${source}". Retry after ${retryAfterSeconds}s.`, {
      source,
      retryAfterSeconds,
    });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// LLM errors
// ─────────────────────────────────────────────────────────────────────────────

export class LLMError extends LeadershipPulseError {
  override readonly code: string = 'LLM_ERROR';
}

export class LLMProviderError extends LeadershipPulseError {
  override readonly code: string = 'LLM_PROVIDER_ERROR';
}

// ─────────────────────────────────────────────────────────────────────────────
// Storage errors
// ─────────────────────────────────────────────────────────────────────────────

export class StorageError extends LeadershipPulseError {
  override readonly code: string = 'STORAGE_ERROR';
}

export class StorageNotFoundError extends LeadershipPulseError {
  override readonly code: string = 'STORAGE_NOT_FOUND';

  constructor(key: string) {
    super(`Storage key "${key}" not found.`, { key });
  }
}
