/**
 * DecisionProcessor — extracts decisions and action items from signals.
 *
 * Status: PLACEHOLDER — LLM calls not yet implemented.
 *
 * Responsibility:
 *   Identifies explicit or implicit decisions that were made or need to be
 *   made.  Surfaces them so leadership has a clear record of what was
 *   decided, by whom, and when.
 *
 * When implemented this processor will:
 *   1. Scan signals for decision language ("we decided", "agreed to",
 *      "going with", "approved", "rejected", etc.).
 *   2. Use the LLM to extract the decision, its rationale, and its owner.
 *   3. Flag decisions that are pending vs. already made.
 *   4. Store decisions in the workspace storage for historical reference.
 */

import type { IProcessor, ProcessorContext } from './base/processor.interface.js';
import type { Signal, EnrichedSignal } from '../shared/types/signal.types.js';
import { createLogger } from '../shared/logger.js';

const log = createLogger('DecisionProcessor');

export class DecisionProcessor implements IProcessor {
  readonly name = 'DecisionProcessor';

  async process(signals: Signal[], context: ProcessorContext): Promise<EnrichedSignal[]> {
    log.info(`Extracting decisions from ${signals.length} signals.`, {
      workspaceId: context.workspace.id,
    });

    if (signals.length === 0) return [];

    // TODO: Implement decision extraction
    //
    // Suggested approach:
    //   Use the LLM with a decision-focused prompt to identify decisions.
    //
    //   Example LLM system prompt:
    //     "You are a decision tracker for an engineering team. Given workplace
    //      signals, extract any decisions that were made or are pending.
    //      For each decision return: title, description, status (made|pending),
    //      owner, and reasoning. Return JSON."
    //
    //   Store confirmed decisions in:
    //     context.storage.set('decisions', decision.id, decision)

    log.warn('DecisionProcessor.process() is not yet implemented — returning empty array.');
    return [];
  }
}
