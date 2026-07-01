/**
 * Common primitive types shared across all domains.
 *
 * Why a dedicated file: Keeps atomic building blocks separate from
 * domain-specific types so every layer can import without circular deps.
 */

/** ISO 8601 timestamp string — used everywhere for consistency. */
export type ISOTimestamp = string;

/** Unique identifier — string UUID by default. */
export type ID = string;

/** Supported integration sources. */
export type IntegrationSource = 'slack' | 'jira' | 'github' | 'google_calendar' | 'google_drive';

/** Supported LLM providers. */
export type LLMProvider = 'anthropic' | 'openai';

/** Log severity levels. */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

/** Generic result wrapper — avoids throwing for expected failure paths. */
export type Result<T, E = Error> = { success: true; data: T } | { success: false; error: E };

/** Pagination cursor for collection responses. */
export interface PaginationCursor {
  nextCursor?: string;
  hasMore: boolean;
  total?: number;
}

/** Date range for collector queries. */
export interface DateRange {
  from: ISOTimestamp;
  to: ISOTimestamp;
}
