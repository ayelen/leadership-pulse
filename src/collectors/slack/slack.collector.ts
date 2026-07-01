/**
 * SlackCollector — collects messages and threads from Slack channels.
 *
 * Status: PLACEHOLDER — API calls not yet implemented.
 *
 * When implemented this collector will:
 *   - Use the Slack Web API (@slack/web-api) authenticated with a Bot Token.
 *   - Fetch messages from configured channel IDs within the given date range.
 *   - Capture thread replies, reactions, and mentions.
 *   - Normalise each message/thread into a Signal with source = 'slack'.
 *
 * Required workspace credentials: SlackCredentials (botToken, signingSecret, channelIds)
 */

import type { ICollector, CollectOptions } from '../base/collector.interface.js';
import type { Signal } from '../../shared/types/signal.types.js';
import type { WorkspaceConfig } from '../../shared/types/workspace.types.js';
import { CollectorAuthError } from '../../shared/errors.js';
import { createLogger } from '../../shared/logger.js';

const log = createLogger('SlackCollector');

export class SlackCollector implements ICollector {
  readonly source = 'slack' as const;

  async collect(workspace: WorkspaceConfig, _options?: CollectOptions): Promise<Signal[]> {
    const creds = workspace.integrations.slack;
    if (!creds) {
      log.warn('Slack credentials not configured — skipping.', { workspaceId: workspace.id });
      return [];
    }

    log.info('Collecting Slack signals…', {
      workspaceId: workspace.id,
      channels: creds.channelIds,
    });

    // TODO: Implement Slack Web API integration
    //
    // Suggested implementation steps:
    //   1. const client = new WebClient(creds.botToken);
    //   2. For each channelId in creds.channelIds:
    //      a. client.conversations.history({ channel, oldest, latest, limit })
    //      b. For threads: client.conversations.replies({ channel, ts })
    //   3. Map each message to a Signal with:
    //      - source: 'slack'
    //      - title: first 80 chars of text
    //      - content: full message text + thread replies
    //      - url: permalink via client.chat.getPermalink
    //      - author: { id: user, name: (resolved via users.info) }
    //      - metadata: { channel, ts, reactionCount, replyCount }

    return [];
  }

  async validateCredentials(workspace: WorkspaceConfig): Promise<boolean> {
    const creds = workspace.integrations.slack;
    if (!creds) {
      throw new CollectorAuthError('slack', 'No Slack credentials in workspace config.');
    }

    // TODO: Call client.auth.test() and verify the response
    log.info('Slack credential validation not yet implemented — returning true.');
    return true;
  }
}
