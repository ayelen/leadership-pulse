/**
 * LLMFactory — creates ILLMProvider instances from workspace configuration.
 *
 * Why a factory:
 *   Callers (processors, jobs) ask for "the LLM provider for workspace X" and
 *   get back an ILLMProvider without needing to know which class implements it.
 *   The factory reads the workspace config + global env to decide which
 *   provider and model to instantiate.
 *
 * Usage:
 *   const llm = LLMFactory.fromWorkspace(workspace);
 *   const result = await llm.prompt('Summarise these signals…');
 */

import type { ILLMProvider } from './base/llm-provider.interface.js';
import type { WorkspaceConfig } from '../shared/types/workspace.types.js';
import { AnthropicProvider } from './anthropic/anthropic.provider.js';
import { OpenAIProvider } from './openai/openai.provider.js';
import { ConfigurationError } from '../shared/errors.js';
import { env } from '../config/env.js';
import { createLogger } from '../shared/logger.js';

const log = createLogger('LLMFactory');

export class LLMFactory {
  /**
   * Creates an LLM provider for the given workspace.
   *
   * Resolution order:
   *   1. workspace.llm.provider (per-workspace override)
   *   2. LLM_PROVIDER env var (global default)
   */
  static fromWorkspace(workspace: WorkspaceConfig): ILLMProvider {
    const providerName = workspace.llm.provider ?? env.LLM_PROVIDER;
    const model = workspace.llm.model;
    const maxTokens = workspace.llm.maxTokens;
    const temperature = workspace.llm.temperature;

    log.debug('Creating LLM provider.', {
      workspaceId: workspace.id,
      provider: providerName,
      model,
    });

    switch (providerName) {
      case 'anthropic': {
        const apiKey = env.ANTHROPIC_API_KEY;
        if (!apiKey) {
          throw new ConfigurationError(
            'ANTHROPIC_API_KEY is required when using the Anthropic provider.',
          );
        }
        return new AnthropicProvider({
          apiKey,
          model,
          ...(maxTokens !== undefined && { maxTokens }),
          ...(temperature !== undefined && { temperature }),
        });
      }

      case 'openai': {
        const apiKey = env.OPENAI_API_KEY;
        if (!apiKey) {
          throw new ConfigurationError(
            'OPENAI_API_KEY is required when using the OpenAI provider.',
          );
        }
        return new OpenAIProvider({
          apiKey,
          model,
          ...(maxTokens !== undefined && { maxTokens }),
          ...(temperature !== undefined && { temperature }),
        });
      }

      default: {
        throw new ConfigurationError(`Unknown LLM provider: "${providerName}".`);
      }
    }
  }
}
