/**
 * WeeklyAgendaJob — orchestrates the weekly leadership meeting agenda pipeline.
 *
 * Status: PLACEHOLDER — pipeline execution not yet implemented.
 *
 * Schedule: Every Monday at 06:00 workspace-local time (configurable).
 *
 * Pipeline (v2 implementation guide):
 *   1. Load all DailyDigests from the past 7 days from workspace storage.
 *   2. Run LeadershipTopicProcessor over all signals from the week.
 *   3. Ask the LLM to compose a structured meeting agenda.
 *   4. Persist the WeeklyAgenda to workspace storage.
 *   5. (Future) Deliver via Slack or create a Google Doc.
 *
 * Why separate from DailyDigestJob:
 *   The weekly agenda requires a broader synthesis window (7 days) and
 *   different LLM prompting strategy.  Keeping it separate allows independent
 *   scheduling, tuning, and failure handling.
 *
 * When implementing, add the following import:
 *   import { LeadershipTopicProcessor } from '../processors/leadership-topic.processor.js';
 */

import type { IJob, JobRunResult } from './base/job.interface.js';
import type { WorkspaceConfig } from '../shared/types/workspace.types.js';
import { LLMFactory } from '../llm/llm.factory.js';
import { StorageFactory } from '../storage/storage.factory.js';
import { createLogger } from '../shared/logger.js';

const log = createLogger('WeeklyAgendaJob');

export class WeeklyAgendaJob implements IJob {
  readonly name = 'WeeklyAgendaJob';

  async run(workspace: WorkspaceConfig): Promise<JobRunResult> {
    const start = Date.now();
    log.info('Starting WeeklyAgendaJob.', { workspaceId: workspace.id });

    const llm = LLMFactory.fromWorkspace(workspace);
    const storage = StorageFactory.forWorkspace(workspace);

    // ── 1. Load signals from the past 7 days ────────────────────────────────
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const weekOf = sevenDaysAgo.toISOString().slice(0, 10); // YYYY-MM-DD (Monday)

    // TODO: Load DailyDigests and extract all EnrichedSignals from storage
    // const digests = await storage.list<DailyDigest>('digests', {
    //   where: { workspaceId: workspace.id },
    //   orderBy: 'date',
    // });
    // const weekSignals = digests.flatMap(d => [...d.risks, ...d.blockers, ...d.decisions]);

    // ── 2. Run LeadershipTopicProcessor ─────────────────────────────────────
    // TODO: Generate leadership topics from the week's signals
    // const processor = new LeadershipTopicProcessor();
    // const topics = await processor.process(weekSignals, { workspace, llm, storage });

    // ── 3. Generate agenda narrative ─────────────────────────────────────────
    // TODO: Use llm.prompt() with topics to produce the narrative

    // ── 4. Persist ──────────────────────────────────────────────────────────
    // TODO: Build a WeeklyAgenda object and call storage.set('agendas', weekOf, agenda)

    log.warn('WeeklyAgendaJob pipeline is not yet implemented.');

    void llm;
    void storage;
    void weekOf;

    const durationMs = Date.now() - start;
    return {
      success: true,
      message: 'WeeklyAgendaJob completed (stub — no data processed yet).',
      durationMs,
    };
  }
}
