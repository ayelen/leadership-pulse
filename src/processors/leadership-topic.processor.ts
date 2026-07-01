/**
 * LeadershipTopicProcessor — generates leadership topics for weekly agendas.
 *
 * Status: PLACEHOLDER — LLM calls not yet implemented.
 *
 * Responsibility:
 *   Synthesises all enriched signals for the week into a set of high-level
 *   leadership topics suitable for a staff meeting agenda: themes that need
 *   a leader's attention, strategic decisions to make, team health concerns,
 *   and celebration-worthy achievements.
 *
 * When implemented this processor will:
 *   1. Aggregate enriched signals across all sources and categories.
 *   2. Ask the LLM to identify recurring themes and patterns.
 *   3. Prioritise topics by impact and urgency (p0 / p1 / p2).
 *   4. Suggest an owner and discussion framing for each topic.
 *   5. Return AgendaTopic objects that the WeeklyAgendaJob can assemble.
 */

import type { IProcessor, ProcessorContext } from './base/processor.interface.js';
import type { Signal, EnrichedSignal } from '../shared/types/signal.types.js';
import { createLogger } from '../shared/logger.js';

const log = createLogger('LeadershipTopicProcessor');

export class LeadershipTopicProcessor implements IProcessor {
  readonly name = 'LeadershipTopicProcessor';

  async process(signals: Signal[], context: ProcessorContext): Promise<EnrichedSignal[]> {
    log.info(`Generating leadership topics from ${signals.length} signals.`, {
      workspaceId: context.workspace.id,
    });

    if (signals.length === 0) return [];

    // TODO: Implement leadership topic generation
    //
    // Suggested approach:
    //   Unlike other processors that work signal-by-signal, this processor
    //   works holistically over all signals for the period.
    //
    //   Example LLM system prompt:
    //     "You are a Chief of Staff preparing a weekly leadership meeting agenda.
    //      Given the following workplace signals from the past week, synthesise
    //      3–7 leadership topics for the agenda. For each topic return:
    //      title, description, priority (p0|p1|p2), suggestedOwner,
    //      relatedSignalIds. Return JSON."
    //
    //   The output is then assembled by WeeklyAgendaJob into a WeeklyAgenda.

    log.warn('LeadershipTopicProcessor.process() is not yet implemented — returning empty array.');
    return [];
  }
}
