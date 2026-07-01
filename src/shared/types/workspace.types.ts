/**
 * Workspace types — defines the shape of a multi-tenant workspace.
 *
 * Why per-workspace config objects:
 *   Each organisation has its own credentials, enabled integrations, LLM
 *   preferences and storage paths.  Encoding this as a typed object (rather
 *   than a flat env file) gives us compile-time safety and makes it trivial
 *   to iterate over workspaces at runtime.
 */

import type { IntegrationSource, LLMProvider } from './common.types.js';

// ─────────────────────────────────────────────────────────────────────────────
// Integration credential blocks
// ─────────────────────────────────────────────────────────────────────────────

export interface SlackCredentials {
  botToken: string;
  signingSecret: string;
  /** Channel IDs to monitor. */
  channelIds: string[];
}

export interface JiraCredentials {
  baseUrl: string;
  email: string;
  apiToken: string;
  /** Jira project keys to collect from (e.g. ["ENG", "PLAT"]). */
  projectKeys: string[];
}

export interface GitHubCredentials {
  token: string;
  org: string;
  /** Repository names within the org. */
  repos: string[];
}

export interface GoogleCredentials {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  /** Path to the stored OAuth token file (relative to workspace storage root). */
  tokenPath: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Integration config — credentials + per-integration settings
// ─────────────────────────────────────────────────────────────────────────────

export interface IntegrationConfig {
  slack?: SlackCredentials;
  jira?: JiraCredentials;
  github?: GitHubCredentials;
  /** Single Google credentials object shared between Calendar and Drive. */
  google?: GoogleCredentials;
}

// ─────────────────────────────────────────────────────────────────────────────
// LLM config — per-workspace provider override
// ─────────────────────────────────────────────────────────────────────────────

export interface WorkspaceLLMConfig {
  /** Which provider to use for this workspace (overrides global default). */
  provider: LLMProvider;
  /** Model identifier specific to the provider. */
  model: string;
  /** Max tokens for generation calls. */
  maxTokens?: number;
  /** Temperature (0–1). Defaults to 0.3 for deterministic summaries. */
  temperature?: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Storage config — per-workspace storage paths
// ─────────────────────────────────────────────────────────────────────────────

export interface WorkspaceStorageConfig {
  /** Root directory for this workspace's data (relative to global STORAGE_ROOT). */
  rootPath: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Top-level workspace config
// ─────────────────────────────────────────────────────────────────────────────

export interface WorkspaceConfig {
  /** Stable machine-readable ID (e.g. "quizlet", "scv"). */
  id: string;

  /** Human-readable display name. */
  displayName: string;

  /** Which integrations are active for this workspace. */
  enabledIntegrations: IntegrationSource[];

  /** Integration-specific credentials. */
  integrations: IntegrationConfig;

  /** LLM configuration for this workspace. */
  llm: WorkspaceLLMConfig;

  /** Storage configuration for this workspace. */
  storage: WorkspaceStorageConfig;
}
