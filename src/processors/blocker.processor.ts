/**
 * BlockerProcessor — detects blockers that are impeding team progress.
 *
 * Status: PLACEHOLDER — LLM calls not yet implemented.
 *
 * Responsibility:
 *   A blocker is anything preventing a team or individual from moving forward:
 *   a dependency on another team, a missing decision, an infra outage,
 *   a review bottleneck, etc.  This processor surfaces them so a leader
 *   can intervene quickly.
 *
 * When implemented this processor will:
 *   1. Scan signals from Jira (blocked issues), Slack ("waiting on", "stuck"),
 *      and GitHub (stale PRs, review bottlenecks).
 *   2. Use the LLM to confirm and describe each blocker.
 *   3. Identify the blocked party and the blocking party.
 *   4. Estimate how long the blocker has been present.
 */

import type { IProcessor, ProcessorContext } from './base/processor.interface.js';
import type { Signal, EnrichedSignal } from '../shared/types/signal.types.js';
import { createLogger } from '../shared/logger.js';

const log = createLogger('BlockerProcessor');

export class BlockerProcessor implements IProcessor {
  readonly name = 'BlockerProcessor';

  async process(signals: Signal[], context: ProcessorContext): Promise<EnrichedSignal[]> {
    log.info(`Detecting blockers in ${signals.length} signals.`, {
      workspaceId: context.workspace.id,
    });

    if (signals.length === 0) return [];

    // TODO: Implement blocker detection
    //
    // Suggested approach:
    //   Combine heuristic filters (Jira "Blocked" label, Slack keywords) with
    //   LLM confirmation to reduce false positives.
    //
    //   Example LLM system prompt:
    //     "You are a blocker detection system. Given workplace signals, identify
    //      items that are blocking team progress. For each blocker return:
    //      title, description, blockedParty, blockingParty, estimatedAge,
    //      suggestedAction. Return JSON."

    log.warn('BlockerProcessor.process() is not yet implemented — returning empty array.');
    return [];
  }
}
