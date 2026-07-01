/**
 * OpenAIProvider — wraps the OpenAI Chat Completions API.
 *
 * Status: PLACEHOLDER — SDK calls not yet implemented.
 *
 * When implemented this provider will:
 *   - Use the openai package (v4+).
 *   - Map LLMMessage[] directly to OpenAI's messages array (roles match 1:1).
 *   - Handle streaming and non-streaming responses.
 *   - Extract token usage from the response for cost tracking.
 *
 * Install the SDK when implementing:
 *   pnpm add openai
 */

import type {
  ILLMProvider,
  LLMMessage,
  LLMCompletionOptions,
  LLMCompletionResult,
} from '../base/llm-provider.interface.js';
import { LLMProviderError } from '../../shared/errors.js';
import { createLogger } from '../../shared/logger.js';

const log = createLogger('OpenAIProvider');

export interface OpenAIProviderConfig {
  apiKey: string;
  model: string;
  maxTokens?: number;
  temperature?: number;
}

export class OpenAIProvider implements ILLMProvider {
  readonly provider = 'openai' as const;
  readonly model: string;

  constructor(private readonly config: OpenAIProviderConfig) {
    this.model = config.model;
  }

  async complete(
    messages: LLMMessage[],
    _options?: LLMCompletionOptions,
  ): Promise<LLMCompletionResult> {
    log.debug('Sending request to OpenAI.', {
      model: this.model,
      messageCount: messages.length,
    });

    // TODO: Implement OpenAI Chat Completions API call
    //
    //   import OpenAI from 'openai';
    //   const client = new OpenAI({ apiKey: this.config.apiKey });
    //
    //   const response = await client.chat.completions.create({
    //     model: this.model,
    //     max_tokens: _options?.maxTokens ?? this.config.maxTokens ?? 4096,
    //     temperature: _options?.temperature ?? this.config.temperature ?? 0.3,
    //     messages: messages.map(m => ({ role: m.role, content: m.content })),
    //     stop: _options?.stopSequences,
    //   });
    //
    //   const choice = response.choices[0];
    //   return {
    //     text: choice?.message?.content ?? '',
    //     inputTokens: response.usage?.prompt_tokens,
    //     outputTokens: response.usage?.completion_tokens,
    //     model: response.model,
    //     provider: 'openai',
    //   };

    void this.config; // referenced in TODO above — suppress lint until implemented
    throw new LLMProviderError('OpenAIProvider.complete() is not yet implemented.');
  }

  async prompt(
    userPrompt: string,
    systemPrompt?: string,
    options?: LLMCompletionOptions,
  ): Promise<LLMCompletionResult> {
    const messages: LLMMessage[] = [];
    if (systemPrompt) messages.push({ role: 'system', content: systemPrompt });
    messages.push({ role: 'user', content: userPrompt });
    return this.complete(messages, options);
  }
}
