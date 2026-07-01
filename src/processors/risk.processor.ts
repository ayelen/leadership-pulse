/**
 * RiskProcessor — identifies risks from enriched signals.
 *
 * Status: PLACEHOLDER — LLM calls not yet implemented.
 *
 * Responsibility:
 *   Scans enriched signals for patterns that indicate organisational or
 *   technical risk: blocked work, team friction, scope creep, missed
 *   deadlines, on-call saturation, etc.
 *
 * When implemented this processor will:
 *   1. Filter EnrichedSignals to those with category 'risk' or high severity.
 *   2. Ask the LLM to confirm and elaborate on each risk.
 *   3. Assign a severity (low / medium / high / critical).
 *   4. Suggest a mitigation or owner in the summary.
 */

import type { IProcessor, ProcessorContext } from './base/processor.interface.js';
import type { Signal, EnrichedSignal } from '../shared/types/signal.types.js';
import { createLogger } from '../shared/logger.js';

const log = createLogger('RiskProcessor');

export class RiskProcessor implements IProcessor {
  readonly name = 'RiskProcessor';

  async process(signals: Signal[], context: ProcessorContext): Promise<EnrichedSignal[]> {
    log.info(`Scanning ${signals.length} signals for risks.`, {
      workspaceId: context.workspace.id,
    });

    if (signals.length === 0) return [];

    // TODO: Implement risk detection
    //
    // Suggested approach:
    //   Pass signals to the LLM with a risk-focused system prompt.
    //   Return only signals that have a confirmed risk category with severity.
    //
    //   Example LLM system prompt:
    //     "You are a risk detection system for engineering leadership. Given
    //      a list of workplace signals, identify which ones represent risks.
    //      For each risk, provide: severity, a brief description, and a
    //      suggested mitigation. Return JSON."

    log.warn('RiskProcessor.process() is not yet implemented — returning empty array.');
    return [];
  }
}
