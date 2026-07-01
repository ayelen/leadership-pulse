/**
 * Signal types — the canonical data model for everything collected from
 * external tools before it is processed by the LLM layer.
 *
 * Why a normalized Signal model:
 *   Collectors produce raw, tool-specific data.  Processors and LLM prompts
 *   work with a uniform Signal shape so they don't need to know which tool
 *   produced the data.  This decoupling lets us add new integrations without
 *   changing processors or prompts.
 */

import type { ID, ISOTimestamp, IntegrationSource } from './common.types.js';

// ─────────────────────────────────────────────────────────────────────────────
// Raw signal — output of every collector
// ─────────────────────────────────────────────────────────────────────────────

/** Severity classification applied during processing. */
export type SignalSeverity = 'low' | 'medium' | 'high' | 'critical';

/** High-level category assigned by a processor. */
export type SignalCategory =
  | 'risk'
  | 'blocker'
  | 'decision'
  | 'achievement'
  | 'alignment'
  | 'leadership_topic'
  | 'general';

/**
 * A Signal is the atomic unit flowing through the system.
 * Collectors produce them; processors enrich them; jobs consume them.
 */
export interface Signal {
  /** Stable unique ID (UUID). */
  id: ID;

  /** Which workspace this signal belongs to. */
  workspaceId: string;

  /** Which integration produced this signal. */
  source: IntegrationSource;

  /** Human-readable title. */
  title: string;

  /** Full raw text content (message body, PR description, doc excerpt, etc.). */
  content: string;

  /** When the original event occurred in the source tool. */
  occurredAt: ISOTimestamp;

  /** When the collector captured it. */
  collectedAt: ISOTimestamp;

  /** URL back to the original item (Slack message permalink, Jira issue, etc.). */
  url?: string;

  /** Author / actor in the source tool. */
  author?: SignalAuthor;

  /** Optional metadata bag — source-specific fields that don't fit above. */
  metadata: Record<string, unknown>;
}

export interface SignalAuthor {
  id: string;
  name: string;
  email?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Enriched signal — output of processors
// ─────────────────────────────────────────────────────────────────────────────

/** A Signal after it has been classified and enriched by the processor layer. */
export interface EnrichedSignal extends Signal {
  category: SignalCategory;
  severity: SignalSeverity;
  /** Tags extracted by the LLM or heuristics. */
  tags: string[];
  /** Short summary produced by the processor. */
  summary: string;
  /** Whether this signal should surface in the daily digest. */
  surfaceInDigest: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// Digest & Agenda — LLM-generated outputs
// ─────────────────────────────────────────────────────────────────────────────

export interface DailyDigest {
  id: ID;
  workspaceId: string;
  date: string; // YYYY-MM-DD
  generatedAt: ISOTimestamp;
  summary: string;
  risks: EnrichedSignal[];
  blockers: EnrichedSignal[];
  decisions: EnrichedSignal[];
  achievements: EnrichedSignal[];
  /** Raw LLM narrative. */
  narrative: string;
}

export interface WeeklyAgenda {
  id: ID;
  workspaceId: string;
  weekOf: string; // YYYY-MM-DD (Monday)
  generatedAt: ISOTimestamp;
  topics: AgendaTopic[];
  /** Raw LLM narrative. */
  narrative: string;
}

export interface AgendaTopic {
  title: string;
  description: string;
  priority: 'p0' | 'p1' | 'p2';
  relatedSignalIds: ID[];
  suggestedOwner?: string;
}
