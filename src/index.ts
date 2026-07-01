/**
 * Leadership Pulse — Application Entry Point
 *
 * Startup sequence:
 *   1. Validate environment variables (env.ts runs as a side-effect on import).
 *   2. Load and register all enabled workspace configurations.
 *   3. Run all jobs for all registered workspaces.
 *      (In production this will be replaced by a cron scheduler.)
 *
 * To run:
 *   pnpm dev          → tsx watch (hot-reload)
 *   pnpm start        → node dist/index.js (compiled)
 */

import './config/env.js'; // Validate env vars — crashes fast if misconfigured
import { loadWorkspaces, getAllWorkspaces } from './config/config.loader.js';
import { DailyDigestJob } from './jobs/daily-digest.job.js';
import { WeeklyAgendaJob } from './jobs/weekly-agenda.job.js';
import { rootLogger } from './shared/logger.js';

const log = rootLogger.child('Bootstrap');

async function main(): Promise<void> {
  log.info('Leadership Pulse starting up…');

  // ── 1. Load workspace configs ────────────────────────────────────────────
  await loadWorkspaces();

  const workspaces = getAllWorkspaces();
  if (workspaces.length === 0) {
    log.warn('No workspaces registered. Set ENABLED_WORKSPACES and ensure config files exist.');
    return;
  }

  log.info(`${workspaces.length} workspace(s) registered.`, {
    ids: workspaces.map((w) => w.id),
  });

  // ── 2. Instantiate jobs ──────────────────────────────────────────────────
  const jobs = [new DailyDigestJob(), new WeeklyAgendaJob()];

  // ── 3. Run all jobs for all workspaces ───────────────────────────────────
  // In production: replace this loop with a cron scheduler (e.g., node-cron).
  //
  // Example with node-cron:
  //   cron.schedule('0 7 * * *', () => runJob(new DailyDigestJob(), workspaces));
  //   cron.schedule('0 6 * * 1', () => runJob(new WeeklyAgendaJob(), workspaces));

  for (const workspace of workspaces) {
    for (const job of jobs) {
      log.info(`Running job "${job.name}" for workspace "${workspace.id}".`);
      try {
        const result = await job.run(workspace);
        log.info(`Job "${job.name}" finished.`, {
          workspaceId: workspace.id,
          success: result.success,
          durationMs: result.durationMs,
          message: result.message,
        });
      } catch (err) {
        log.error(`Job "${job.name}" failed for workspace "${workspace.id}".`, { err });
      }
    }
  }

  log.info('All jobs completed.');
}

main().catch((err: unknown) => {
  rootLogger.error('Fatal error during startup.', { err });
  process.exit(1);
});
