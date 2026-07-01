/**
 * EXAMPLE workspace configuration — safe to commit, contains no real data.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * HOW TO CREATE YOUR OWN WORKSPACE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * 1. Copy this folder:
 *      cp -r workspaces/example workspaces/<your-org-name>
 *
 * 2. Rename the id and displayName below to match your organisation.
 *
 * 3. Pick the integrations you need in `enabledIntegrations` and fill in the
 *    corresponding environment variables in your `.env` file (see .env.example).
 *
 * 4. The workspaces/ directory is gitignored — your folder name and credentials
 *    will NEVER be committed.  Only this example folder is tracked.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * SECRETS
 * ─────────────────────────────────────────────────────────────────────────────
 * Never hardcode tokens or passwords here.
 * Always read them from environment variables (process.env['...']).
 */

import { registerWorkspace } from '../../src/config/config.loader.js';

registerWorkspace({
  // Unique identifier for this workspace (lowercase, no spaces).
  id: 'example',

  // Human-readable name shown in logs and digest emails.
  displayName: 'Example Org',

  // List only the integrations you actually use.
  // Supported values: 'slack' | 'jira' | 'github' | 'google_calendar' | 'google_drive'
  enabledIntegrations: ['slack', 'jira', 'github', 'google_calendar'],

  integrations: {
    // ── Slack ────────────────────────────────────────────────────────────────
    slack: {
      botToken: process.env['EXAMPLE_SLACK_BOT_TOKEN'] ?? '',
      signingSecret: process.env['EXAMPLE_SLACK_SIGNING_SECRET'] ?? '',
      // Comma-separated channel IDs in the env var, e.g. "C01234,C05678"
      channelIds: (process.env['EXAMPLE_SLACK_CHANNEL_IDS'] ?? '').split(',').filter(Boolean),
    },

    // ── Jira ─────────────────────────────────────────────────────────────────
    jira: {
      baseUrl: process.env['EXAMPLE_JIRA_BASE_URL'] ?? 'https://your-org.atlassian.net',
      email: process.env['EXAMPLE_JIRA_EMAIL'] ?? '',
      apiToken: process.env['EXAMPLE_JIRA_API_TOKEN'] ?? '',
      // Comma-separated Jira project keys, e.g. "ENG,PLATFORM"
      projectKeys: (process.env['EXAMPLE_JIRA_PROJECT_KEYS'] ?? 'ENG').split(',').filter(Boolean),
    },

    // ── GitHub ───────────────────────────────────────────────────────────────
    github: {
      token: process.env['EXAMPLE_GITHUB_TOKEN'] ?? '',
      org: process.env['EXAMPLE_GITHUB_ORG'] ?? 'your-github-org',
      // Comma-separated repo names (without the org prefix), e.g. "backend,frontend"
      repos: (process.env['EXAMPLE_GITHUB_REPOS'] ?? '').split(',').filter(Boolean),
    },

    // ── Google (Calendar & Drive) ────────────────────────────────────────────
    google: {
      clientId: process.env['GOOGLE_CLIENT_ID'] ?? '',
      clientSecret: process.env['GOOGLE_CLIENT_SECRET'] ?? '',
      redirectUri: process.env['GOOGLE_REDIRECT_URI'] ?? 'http://localhost:3000/oauth/google/callback',
      // Path to the OAuth token file generated after the first login flow.
      tokenPath: 'google-token.json',
    },
  },

  // ── LLM provider ───────────────────────────────────────────────────────────
  llm: {
    // 'anthropic' or 'openai'
    provider: 'anthropic',
    model: process.env['ANTHROPIC_MODEL'] ?? 'claude-3-5-sonnet-20241022',
    maxTokens: 4096,
    // Lower = more deterministic; higher = more creative (0.0 – 1.0)
    temperature: 0.3,
  },

  // ── Storage ────────────────────────────────────────────────────────────────
  storage: {
    // All signals and processed data are stored under {STORAGE_ROOT}/<rootPath>/
    rootPath: 'example',
  },
});
