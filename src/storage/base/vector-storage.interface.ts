/**
 * IVectorStorage — contract for embedding-based semantic search.
 *
 * Status: STUBBED — not yet implemented.
 *
 * Why a separate interface:
 *   Vector search has fundamentally different semantics from key-value storage.
 *   Keeping it in a separate interface means callers that only need key-value
 *   storage don't need to depend on vector concerns, and vice versa.
 *
 * Future implementation options:
 *   - Local: sqlite-vec (in-process, zero-infra)
 *   - Managed: Pinecone, Weaviate, Qdrant
 *   - Postgres: pgvector extension
 *
 * The system will use this interface to:
 *   - Store signal embeddings for semantic deduplication.
 *   - Enable "find signals similar to this topic" for agenda generation.
 *   - Build a long-term memory of leadership patterns per workspace.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

/** A floating-point embedding vector. */
export type Embedding = number[];

/** A document stored alongside its embedding. */
export interface VectorDocument<TMetadata = Record<string, unknown>> {
  id: string;
  embedding: Embedding;
  content: string;
  metadata: TMetadata;
}

/** A search result returned by similarity queries. */
export interface VectorSearchResult<TMetadata = Record<string, unknown>> {
  document: VectorDocument<TMetadata>;
  /** Cosine similarity score (0–1). Higher = more similar. */
  score: number;
}

/** Options for similarity search queries. */
export interface VectorSearchOptions {
  /** Maximum number of results to return. Default: 10. */
  topK?: number;
  /** Minimum similarity threshold (0–1). Results below this are excluded. */
  minScore?: number;
  /** Filter results by metadata fields. */
  filter?: Record<string, unknown>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Contract
// ─────────────────────────────────────────────────────────────────────────────

export interface IVectorStorage {
  /**
   * Store a document with its embedding in the given collection.
   * Overwrites existing documents with the same id.
   */
  upsert<TMetadata = Record<string, unknown>>(
    collection: string,
    document: VectorDocument<TMetadata>,
  ): Promise<void>;

  /**
   * Retrieve a document by id.
   */
  getById<TMetadata = Record<string, unknown>>(
    collection: string,
    id: string,
  ): Promise<VectorDocument<TMetadata> | undefined>;

  /**
   * Find the most similar documents to a query embedding.
   */
  search<TMetadata = Record<string, unknown>>(
    collection: string,
    queryEmbedding: Embedding,
    options?: VectorSearchOptions,
  ): Promise<VectorSearchResult<TMetadata>[]>;

  /**
   * Delete a document by id.
   */
  delete(collection: string, id: string): Promise<void>;
}
