/**
 * FileStorage — IStorage implementation backed by the local filesystem.
 *
 * Why file-based storage first:
 *   Zero infrastructure.  No database to provision, no connection strings to
 *   manage.  Perfect for a single-machine deployment or local development.
 *   When the system needs to scale, replace this with a DB adapter — the
 *   rest of the codebase is unaffected.
 *
 * Storage layout:
 *   {storageRoot}/{workspaceId}/{namespace}/{id}.json
 *
 * Each document is stored as a pretty-printed JSON file.  This makes the
 * storage human-readable and easy to inspect / version-control if needed.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import type { IStorage, StorageQuery } from '../base/storage.interface.js';
import { createLogger } from '../../shared/logger.js';

const log = createLogger('FileStorage');

export class FileStorage implements IStorage {
  private readonly root: string;

  constructor(storageRoot: string) {
    this.root = storageRoot;
  }

  // ─── Helpers ─────────────────────────────────────────────────────────────

  private filePath(namespace: string, id: string): string {
    return path.join(this.root, namespace, `${id}.json`);
  }

  private async ensureDir(namespace: string): Promise<void> {
    await fs.mkdir(path.join(this.root, namespace), { recursive: true });
  }

  // ─── IStorage implementation ─────────────────────────────────────────────

  async set<T>(namespace: string, id: string, value: T): Promise<void> {
    await this.ensureDir(namespace);
    const filePath = this.filePath(namespace, id);
    await fs.writeFile(filePath, JSON.stringify(value, null, 2), 'utf-8');
    log.debug('Stored document.', { namespace, id });
  }

  async get<T>(namespace: string, id: string): Promise<T | undefined> {
    const filePath = this.filePath(namespace, id);
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(raw) as T;
    } catch (err) {
      // File not found — return undefined instead of throwing.
      if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
        return undefined;
      }
      throw err;
    }
  }

  async delete(namespace: string, id: string): Promise<void> {
    const filePath = this.filePath(namespace, id);
    try {
      await fs.unlink(filePath);
      log.debug('Deleted document.', { namespace, id });
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw err;
      }
    }
  }

  async has(namespace: string, id: string): Promise<boolean> {
    try {
      await fs.access(this.filePath(namespace, id));
      return true;
    } catch {
      return false;
    }
  }

  async list<T>(namespace: string, query?: StorageQuery): Promise<T[]> {
    const dir = path.join(this.root, namespace);
    let files: string[];
    try {
      const entries = await fs.readdir(dir);
      files = entries.filter((f) => f.endsWith('.json'));
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
        return [];
      }
      throw err;
    }

    const docs: T[] = [];
    for (const file of files) {
      const raw = await fs.readFile(path.join(dir, file), 'utf-8');
      docs.push(JSON.parse(raw) as T);
    }

    let result = docs;

    // Apply where filter (shallow equality check)
    if (query?.where) {
      const conditions = query.where;
      result = result.filter((doc) => {
        const record = doc as Record<string, unknown>;
        return Object.entries(conditions).every(([k, v]) => record[k] === v);
      });
    }

    // Apply ordering
    if (query?.orderBy) {
      const field = query.orderBy;
      const direction = query.order ?? 'asc';
      result = result.sort((a, b) => {
        const aVal = (a as Record<string, unknown>)[field];
        const bVal = (b as Record<string, unknown>)[field];
        if (aVal === undefined || aVal === null || bVal === undefined || bVal === null) return 0;
        if (aVal < bVal) return direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    // Apply limit
    if (query?.limit !== undefined) {
      result = result.slice(0, query.limit);
    }

    return result;
  }

  async clear(namespace: string): Promise<void> {
    const dir = path.join(this.root, namespace);
    try {
      await fs.rm(dir, { recursive: true, force: true });
      log.warn('Cleared namespace.', { namespace });
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw err;
      }
    }
  }
}
