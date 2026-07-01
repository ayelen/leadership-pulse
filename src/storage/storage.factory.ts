/**
 * StorageFactory — creates IStorage instances scoped to a workspace.
 *
 * Why a factory:
 *   Callers ask for storage by workspace and get back an IStorage without
 *   knowing the underlying implementation.  When a database adapter is added,
 *   only this factory changes.
 *
 * Scoping:
 *   Each workspace gets its own storage root directory:
 *     {STORAGE_ROOT}/{workspaceId}/
 *   This enforces data isolation between workspaces at the filesystem level.
 */

import path from 'node:path';
import type { IStorage } from './base/storage.interface.js';
import type { WorkspaceConfig } from '../shared/types/workspace.types.js';
import { FileStorage } from './file/file.storage.js';
import { env } from '../config/env.js';
import { createLogger } from '../shared/logger.js';

const log = createLogger('StorageFactory');

export class StorageFactory {
  /**
   * Creates a storage instance for the given workspace.
   *
   * The storage root is resolved as:
   *   {STORAGE_ROOT}/{workspace.storage.rootPath}
   *
   * @param workspace - The workspace config.
   * @returns An IStorage implementation scoped to this workspace.
   */
  static forWorkspace(workspace: WorkspaceConfig): IStorage {
    const storageRoot = path.resolve(env.STORAGE_ROOT, workspace.storage.rootPath);

    log.debug('Creating file storage for workspace.', {
      workspaceId: workspace.id,
      storageRoot,
    });

    return new FileStorage(storageRoot);
  }
}
