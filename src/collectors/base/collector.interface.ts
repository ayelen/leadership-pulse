/**
 * ICollector — the contract every data collector must fulfil.
 *
 * Why a shared interface:
 *   Processors, jobs, and the scheduler only know about ICollector.  They
 *   call `collect()` and receive Signal objects — they never import Slack,
 *   Jira, or Google SDKs directly.  Adding a new integration = new class
 *   that implements this interface; zero other changes needed.
 */

import type { DateRange, IntegrationSource } from '../../shared/types/common.types.js';
import type { Signal } from '../../shared/types/signal.types.js';
import type { WorkspaceConfig } from '../../shared/types/workspace.types.js';

export interface CollectOptions {
  /** Restrict collection to a specific time window. */
  dateRange?: DateRange;
  /** Maximum number of signals to return (for rate-limit safety). */
  limit?: number;
}

/**
 * Base contract for all integration collectors.
 *
 * @typeParam TSignal - The specific signal sub-type this collector produces.
 *                     Defaults to the base Signal for type-safe usage.
 */
export interface ICollector<TSignal extends Signal = Signal> {
  /** Which integration this collector handles. */
  readonly source: IntegrationSource;

  /**
   * Collect signals from the integration for the given workspace.
   *
   * @param workspace - The workspace config (credentials, settings).
   * @param options   - Optional collection constraints.
   * @returns An array of raw signals ready for processing.
   */
  collect(workspace: WorkspaceConfig, options?: CollectOptions): Promise<TSignal[]>;

  /**
   * Verify that the integration credentials in the workspace config are valid.
   * Should perform a lightweight API call (e.g. "auth.test") and not fetch data.
   *
   * @returns true if credentials are valid, throws CollectorAuthError otherwise.
   */
  validateCredentials(workspace: WorkspaceConfig): Promise<boolean>;
}
