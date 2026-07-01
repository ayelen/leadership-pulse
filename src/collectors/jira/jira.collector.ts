/**
 * JiraCollector — collects issues, epics, and sprint data from Jira.
 *
 * Status: PLACEHOLDER — API calls not yet implemented.
 *
 * When implemented this collector will:
 *   - Use the Jira REST API v3 authenticated with email + API token (Basic Auth).
 *   - Search issues via JQL filtered to configured project keys and date range.
 *   - Capture issue status transitions, comments, and assignee changes.
 *   - Normalise each issue into a Signal with source = 'jira'.
 *
 * Required workspace credentials: JiraCredentials (baseUrl, email, apiToken, projectKeys)
 */

import type { ICollector, CollectOptions } from '../base/collector.interface.js';
import type { Signal } from '../../shared/types/signal.types.js';
import type { WorkspaceConfig } from '../../shared/types/workspace.types.js';
import { CollectorAuthError } from '../../shared/errors.js';
import { createLogger } from '../../shared/logger.js';

const log = createLogger('JiraCollector');

export class JiraCollector implements ICollector {
  readonly source = 'jira' as const;

  async collect(workspace: WorkspaceConfig, _options?: CollectOptions): Promise<Signal[]> {
    const creds = workspace.integrations.jira;
    if (!creds) {
      log.warn('Jira credentials not configured — skipping.', { workspaceId: workspace.id });
      return [];
    }

    log.info('Collecting Jira signals…', {
      workspaceId: workspace.id,
      projects: creds.projectKeys,
    });

    // TODO: Implement Jira REST API v3 integration
    //
    // Suggested implementation steps:
    //   1. Build Basic Auth header: btoa(`${email}:${apiToken}`)
    //   2. POST /rest/api/3/search with JQL:
    //      `project in (${keys.join(',')}) AND updated >= "${from}" ORDER BY updated DESC`
    //   3. Map each issue to a Signal with:
    //      - source: 'jira'
    //      - title: issue.fields.summary
    //      - content: description + latest comment text
    //      - url: `${baseUrl}/browse/${issue.key}`
    //      - author: assignee or reporter
    //      - metadata: { key, status, priority, storyPoints, sprintName }

    return [];
  }

  async validateCredentials(workspace: WorkspaceConfig): Promise<boolean> {
    const creds = workspace.integrations.jira;
    if (!creds) {
      throw new CollectorAuthError('jira', 'No Jira credentials in workspace config.');
    }

    // TODO: GET /rest/api/3/myself to verify credentials
    log.info('Jira credential validation not yet implemented — returning true.');
    return true;
  }
}
