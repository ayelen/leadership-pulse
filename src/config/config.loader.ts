/**
 * ConfigLoader — multi-workspace registry.
 *
 * Why a runtime registry instead of static imports:
 *   The set of active workspaces is determined by the ENABLED_WORKSPACES env
 *   var at startup.  A registry pattern lets us load only what is needed,
 *   validate each config on boot, and look up workspaces by ID at runtime
 *   without scattering conditional logic throughout the codebase.
 */

import type { WorkspaceConfig } from '../shared/types/workspace.types.js';
import { WorkspaceNotFoundError } from '../shared/errors.js';
import { createLogger } from '../shared/logger.js';
import { env } from './env.js';

const log = createLogger('ConfigLoader');

// ─────────────────────────────────────────────────────────────────────────────
// Registry
// ─────────────────────────────────────────────────────────────────────────────

const registry = new Map<string, WorkspaceConfig>();

/**
 * Registers a workspace configuration.
 * Called by each workspaces/<name>/config.ts module at startup.
 */
export function registerWorkspace(config: WorkspaceConfig): void {
  if (registry.has(config.id)) {
    log.warn(`Workspace "${config.id}" is already registered — overwriting.`);
  }
  registry.set(config.id, config);
  log.info(`Workspace registered.`, { id: config.id, name: config.displayName });
}

/**
 * Returns the config for a workspace by ID.
 * Throws WorkspaceNotFoundError if it has not been registered.
 */
export function getWorkspace(workspaceId: string): WorkspaceConfig {
  const config = registry.get(workspaceId);
  if (!config) {
    throw new WorkspaceNotFoundError(workspaceId);
  }
  return config;
}

/** Returns all registered workspace configs. */
export function getAllWorkspaces(): WorkspaceConfig[] {
  return Array.from(registry.values());
}

/** Returns the IDs of all registered workspaces. */
export function getWorkspaceIds(): string[] {
  return Array.from(registry.keys());
}

// ─────────────────────────────────────────────────────────────────────────────
// Bootstrap
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Dynamically imports all enabled workspace configs and registers them.
 *
 * Each workspace module under workspaces/<id>/config.ts must call
 * `registerWorkspace(...)` as a side effect on import.
 *
 * Why dynamic import:
 *   Workspace configs live outside `src/` and are not compiled by tsc.
 *   Dynamic import at runtime allows them to be plain TypeScript files
 *   executed by tsx, or compiled JS files in production.
 */
export async function loadWorkspaces(): Promise<void> {
  const ids = env.ENABLED_WORKSPACES;
  log.info(`Loading ${ids.length} workspace(s)…`, { ids });

  for (const id of ids) {
    const modulePath = `../../workspaces/${id}/config.js`;
    try {
      await import(modulePath);
    } catch (err) {
      log.error(`Failed to load workspace config for "${id}".`, { modulePath, err });
      throw err;
    }
  }

  log.info(`All workspaces loaded.`, { count: registry.size });
}
