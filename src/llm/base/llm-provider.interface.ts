/**
 * ILLMProvider — provider-agnostic contract for all LLM interactions.
 *
 * Why this abstraction matters:
 *   The rest of the application (processors, jobs) never imports Anthropic or
 *   OpenAI SDKs directly.  They call `provider.complete()` and get back a
 *   string.  Swapping providers — or routing different workspaces to different
 *   providers — requires only a config change, no code changes in callers.
 */

import type { LLMProvider } from '../../shared/types/common.types.js';

// ─────────────────────────────────────────────────────────────────────────────
// Request / response shapes
// ─────────────────────────────────────────────────────────────────────────────

/** A single message in a conversation. */
export interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

/** Options for a completion call. */
export interface LLMCompletionOptions {
  /** Maximum tokens to generate. */
  maxTokens?: number;
  /** Sampling temperature (0–1). Lower = more deterministic. */
  temperature?: number;
  /** Stop sequences — generation halts when one is encountered. */
  stopSequences?: string[];
}

/** The result of a completion call. */
export interface LLMCompletionResult {
  /** The generated text. */
  text: string;
  /** Input tokens consumed (for cost tracking). */
  inputTokens?: number;
  /** Output tokens generated (for cost tracking). */
  outputTokens?: number;
  /** The model identifier that produced this result. */
  model: string;
  /** The provider that produced this result. */
  provider: LLMProvider;
}

// ─────────────────────────────────────────────────────────────────────────────
// Provider contract
// ─────────────────────────────────────────────────────────────────────────────

export interface ILLMProvider {
  /** Which provider this instance wraps. */
  readonly provider: LLMProvider;

  /** The model identifier in use (e.g. "claude-3-5-sonnet-20241022"). */
  readonly model: string;

  /**
   * Send a conversation to the LLM and return the generated text.
   *
   * @param messages - Ordered conversation history (system + user turns).
   * @param options  - Optional generation parameters.
   */
  complete(messages: LLMMessage[], options?: LLMCompletionOptions): Promise<LLMCompletionResult>;

  /**
   * Convenience method for single-turn prompts.
   * Wraps the prompt in a user message and calls complete().
   */
  prompt(
    userPrompt: string,
    systemPrompt?: string,
    options?: LLMCompletionOptions,
  ): Promise<LLMCompletionResult>;
}
