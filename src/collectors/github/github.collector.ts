/**
 * GitHubCollector — collects PRs, commits, reviews, and issues from GitHub.
 *
 * Status: PLACEHOLDER — API calls not yet implemented.
 *
 * When implemented this collector will:
 *   - Use the GitHub REST API v3 or GraphQL API authenticated with a Personal
 *     Access Token or GitHub App installation token.
 *   - Fetch pull requests (open, merged, reviewed) within the date range.
 *   - Fetch issue updates, labels, and comments.
 *   - Normalise each item into a Signal with source = 'github'.
 *
 * Required workspace credentials: GitHubCredentials (token, org, repos)
 */

import type { ICollector, CollectOptions } from '../base/collector.interface.js';
import type { Signal } from '../../shared/types/signal.types.js';
import type { WorkspaceConfig } from '../../shared/types/workspace.types.js';
import { CollectorAuthError } from '../../shared/errors.js';
import { createLogger } from '../../shared/logger.js';

const log = createLogger('GitHubCollector');

export class GitHubCollector implements ICollector {
  readonly source = 'github' as const;

  async collect(workspace: WorkspaceConfig, _options?: CollectOptions): Promise<Signal[]> {
    const creds = workspace.integrations.github;
    if (!creds) {
      log.warn('GitHub credentials not configured — skipping.', { workspaceId: workspace.id });
      return [];
    }

    log.info('Collecting GitHub signals…', {
      workspaceId: workspace.id,
      org: creds.org,
      repos: creds.repos,
    });

    // TODO: Implement GitHub REST/GraphQL API integration
    //
    // Suggested implementation steps:
    //   1. Use @octokit/rest or fetch with Bearer token header.
    //   2. For each repo in creds.repos:
    //      a. GET /repos/{org}/{repo}/pulls?state=all&since={from}&per_page=100
    //      b. GET /repos/{org}/{repo}/issues?state=all&since={from}&per_page=100
    //   3. Map each PR to a Signal with:
    //      - source: 'github'
    //      - title: PR title
    //      - content: PR body + review comments
    //      - url: PR html_url
    //      - author: { id: user.login, name: user.login }
    //      - metadata: { repo, number, state, reviewCount, commentCount, labels }

    return [];
  }

  async validateCredentials(workspace: WorkspaceConfig): Promise<boolean> {
    const creds = workspace.integrations.github;
    if (!creds) {
      throw new CollectorAuthError('github', 'No GitHub credentials in workspace config.');
    }

    // TODO: GET /user or /orgs/{org} to verify token
    log.info('GitHub credential validation not yet implemented — returning true.');
    return true;
  }
}
