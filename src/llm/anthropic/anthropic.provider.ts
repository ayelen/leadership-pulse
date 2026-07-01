/**
 * AnthropicProvider — wraps the Anthropic Messages API.
 *
 * Status: PLACEHOLDER — SDK calls not yet implemented.
 *
 * When implemented this provider will:
 *   - Use the @anthropic-ai/sdk package.
 *   - Map LLMMessage[] to Anthropic's { role, content } format.
 *   - Handle streaming and non-streaming responses.
 *   - Extract token usage from the response for cost tracking.
 *
 * Install the SDK when implementing:
 *   pnpm add @anthropic-ai/sdk
 */

import type {
  ILLMProvider,
  LLMMessage,
  LLMCompletionOptions,
  LLMCompletionResult,
} from '../base/llm-provider.interface.js';
import { LLMProviderError } from '../../shared/errors.js';
import { createLogger } from '../../shared/logger.js';

const log = createLogger('AnthropicProvider');

export interface AnthropicProviderConfig {
  apiKey: string;
  model: string;
  maxTokens?: number;
  temperature?: number;
}

export class AnthropicProvider implements ILLMProvider {
  readonly provider = 'anthropic' as const;
  readonly model: string;

  constructor(private readonly config: AnthropicProviderConfig) {
    this.model = config.model;
  }

  async complete(
    messages: LLMMessage[],
    _options?: LLMCompletionOptions,
  ): Promise<LLMCompletionResult> {
    log.debug('Sending request to Anthropic.', {
      model: this.model,
      messageCount: messages.length,
    });

    // TODO: Implement Anthropic Messages API call
    //
    //   import Anthropic from '@anthropic-ai/sdk';
    //   const client = new Anthropic({ apiKey: this.config.apiKey });
    //
    //   const systemMessage = messages.find(m => m.role === 'system')?.content;
    //   const turns = messages.filter(m => m.role !== 'system');
    //
    //   const response = await client.messages.create({
    //     model: this.model,
    //     max_tokens: _options?.maxTokens ?? this.config.maxTokens ?? 4096,
    //     temperature: _options?.temperature ?? this.config.temperature ?? 0.3,
    //     system: systemMessage,
    //     messages: turns.map(m => ({ role: m.role, content: m.content })),
    //     stop_sequences: _options?.stopSequences,
    //   });
    //
    //   const text = response.content[0].type === 'text' ? response.content[0].text : '';
    //   return {
    //     text,
    //     inputTokens: response.usage.input_tokens,
    //     outputTokens: response.usage.output_tokens,
    //     model: response.model,
    //     provider: 'anthropic',
    //   };

    void this.config; // referenced in TODO above — suppress lint until implemented
    throw new LLMProviderError('AnthropicProvider.complete() is not yet implemented.');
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
