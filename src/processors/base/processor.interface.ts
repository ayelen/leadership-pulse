/**
 * IProcessor — contract for all signal processors.
 *
 * Why a shared interface:
 *   Jobs iterate over a list of processors and call process() on each one.
 *   They don't need to know whether they're running risk detection or decision
 *   extraction — the interface is uniform.  Adding a new processor is a new
 *   file, no changes to jobs.
 */

import type { Signal, EnrichedSignal } from '../../shared/types/signal.types.js';
import type { WorkspaceConfig } from '../../shared/types/workspace.types.js';
import type { ILLMProvider } from '../../llm/base/llm-provider.interface.js';
import type { IStorage } from '../../storage/base/storage.interface.js';

export interface ProcessorContext {
  workspace: WorkspaceConfig;
  llm: ILLMProvider;
  storage: IStorage;
}

export interface IProcessor {
  /** Human-readable name used in logs and audit trails. */
  readonly name: string;

  /**
   * Process a batch of raw signals and return enriched signals.
   *
   * @param signals - Raw signals from collectors.
   * @param context - Runtime dependencies (workspace, LLM, storage).
   * @returns Enriched signals with category, severity, tags, and summary.
   */
  process(signals: Signal[], context: ProcessorContext): Promise<EnrichedSignal[]>;
}
