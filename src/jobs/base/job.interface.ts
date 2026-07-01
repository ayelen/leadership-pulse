/**
 * IJob — contract for all scheduled tasks.
 *
 * Why a uniform interface:
 *   A future scheduler (node-cron, BullMQ, etc.) will iterate over a list of
 *   IJob instances and call run() on a schedule.  Each job is self-contained
 *   and receives the workspace config it needs from the scheduler — no global
 *   state required.
 */

import type { WorkspaceConfig } from '../../shared/types/workspace.types.js';

export interface JobRunResult {
  /** Whether the job completed without fatal errors. */
  success: boolean;
  /** Human-readable status message. */
  message: string;
  /** Duration in milliseconds. */
  durationMs: number;
  /** Optional structured output for logging / storage. */
  output?: Record<string, unknown>;
}

export interface IJob {
  /** Stable machine-readable job name. */
  readonly name: string;

  /**
   * Execute the job for the given workspace.
   *
   * @param workspace - The workspace config to run the job for.
   * @returns A result object describing what happened.
   */
  run(workspace: WorkspaceConfig): Promise<JobRunResult>;
}
