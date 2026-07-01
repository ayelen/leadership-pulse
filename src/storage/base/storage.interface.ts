/**
 * IStorage — generic document store contract.
 *
 * Why this abstraction:
 *   The first implementation is file-based (cheap, zero-infra).
 *   When the system grows, a database adapter (SQLite → Postgres) can be
 *   swapped in by implementing this interface and changing the factory —
 *   no changes to processors or jobs.
 *
 * Design: a simple key-namespaced document store.  Each document is a JSON-
 * serialisable value stored under a (namespace, id) pair.  The namespace
 * acts like a table/collection.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Query helpers
// ─────────────────────────────────────────────────────────────────────────────

export interface StorageQuery {
  /** Return only documents where the given field equals the given value. */
  where?: Record<string, unknown>;
  /** Maximum number of documents to return. */
  limit?: number;
  /** Field to sort by. */
  orderBy?: string;
  /** Sort direction. Default: 'asc'. */
  order?: 'asc' | 'desc';
}

// ─────────────────────────────────────────────────────────────────────────────
// Contract
// ─────────────────────────────────────────────────────────────────────────────

export interface IStorage {
  /**
   * Store a document. If a document with the same id already exists in the
   * namespace it will be overwritten.
   */
  set<T>(namespace: string, id: string, value: T): Promise<void>;

  /**
   * Retrieve a document by id.
   * Returns `undefined` if not found (does NOT throw).
   */
  get<T>(namespace: string, id: string): Promise<T | undefined>;

  /**
   * Delete a document by id.
   * No-op if the document does not exist.
   */
  delete(namespace: string, id: string): Promise<void>;

  /**
   * Check whether a document exists.
   */
  has(namespace: string, id: string): Promise<boolean>;

  /**
   * List all documents in a namespace, with optional filtering and sorting.
   */
  list<T>(namespace: string, query?: StorageQuery): Promise<T[]>;

  /**
   * Delete all documents in a namespace.
   * Use with care — this is a bulk operation.
   */
  clear(namespace: string): Promise<void>;
}
