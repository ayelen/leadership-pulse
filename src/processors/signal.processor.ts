/**
 * SignalProcessor — extracts and normalises signals from raw collector output.
 *
 * Status: PLACEHOLDER — LLM calls not yet implemented.
 *
 * Responsibility:
 *   This is the first processor in the pipeline.  It takes raw signals and
 *   uses the LLM to extract the core substance: what happened, who was
 *   involved, and whether it is worth surfacing to leadership.
 *
 * When implemented this processor will:
 *   1. Batch signals by source to build efficient prompts.
 *   2. Ask the LLM to classify each signal with a category, severity, and tags.
 *   3. Generate a 1–2 sentence summary for each signal.
 *   4. Return EnrichedSignal objects for downstream processors.
 */

import type { IProcessor, ProcessorContext } from './base/processor.interface.js';
import type { Signal, EnrichedSignal } from '../shared/types/signal.types.js';
import { createLogger } from '../shared/logger.js';

const log = createLogger('SignalProcessor');

export class SignalProcessor implements IProcessor {
  readonly name = 'SignalProcessor';

  async process(signals: Signal[], context: ProcessorContext): Promise<EnrichedSignal[]> {
    log.info(`Processing ${signals.length} raw signals.`, {
      workspaceId: context.workspace.id,
    });

    if (signals.length === 0) return [];

    // TODO: Implement signal extraction
    //
    // Suggested prompt strategy:
    //   Build a prompt per batch of signals (e.g., 20 at a time) that asks
    //   the LLM to return a JSON array of enriched signal descriptors.
    //
    //   System prompt:
    //     "You are a leadership intelligence assistant. Analyse each signal
    //      and return a JSON array with fields: id, category, severity, tags,
    //      summary, surfaceInDigest."
    //
    //   Then merge the LLM output back onto the original Signal objects to
    //   produce EnrichedSignal[].

    log.warn('SignalProcessor.process() is not yet implemented — returning empty array.');
    return [];
  }
}
