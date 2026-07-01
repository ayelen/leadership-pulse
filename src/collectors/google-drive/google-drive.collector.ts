/**
 * GoogleDriveCollector — collects document activity and content from Google Drive.
 *
 * Status: PLACEHOLDER — API calls not yet implemented.
 *
 * When implemented this collector will:
 *   - Use the Google Drive API v3 and Google Docs API authenticated via OAuth 2.0.
 *   - Fetch recently modified documents within the date range.
 *   - Extract document titles, comments, and revision activity.
 *   - Normalise each document/comment into a Signal with source = 'google_drive'.
 *
 * Required workspace credentials: GoogleCredentials (clientId, clientSecret,
 *   redirectUri, tokenPath) — shared with Google Calendar.
 *
 * OAuth scopes needed:
 *   - https://www.googleapis.com/auth/drive.readonly
 *   - https://www.googleapis.com/auth/documents.readonly
 */

import type { ICollector, CollectOptions } from '../base/collector.interface.js';
import type { Signal } from '../../shared/types/signal.types.js';
import type { WorkspaceConfig } from '../../shared/types/workspace.types.js';
import { CollectorAuthError } from '../../shared/errors.js';
import { createLogger } from '../../shared/logger.js';

const log = createLogger('GoogleDriveCollector');

export class GoogleDriveCollector implements ICollector {
  readonly source = 'google_drive' as const;

  async collect(workspace: WorkspaceConfig, _options?: CollectOptions): Promise<Signal[]> {
    const creds = workspace.integrations.google;
    if (!creds) {
      log.warn('Google credentials not configured — skipping.', { workspaceId: workspace.id });
      return [];
    }

    log.info('Collecting Google Drive signals…', { workspaceId: workspace.id });

    // TODO: Implement Google Drive API v3 integration
    //
    // Suggested implementation steps:
    //   1. Load stored OAuth tokens from creds.tokenPath.
    //   2. const drive = google.drive({ version: 'v3', auth });
    //   3. drive.files.list({
    //        q: `modifiedTime > "${from}" and mimeType = "application/vnd.google-apps.document"`,
    //        fields: 'files(id, name, webViewLink, modifiedTime, lastModifyingUser)',
    //        orderBy: 'modifiedTime desc',
    //     })
    //   4. For documents of interest, fetch comments:
    //      drive.comments.list({ fileId, fields: 'comments(content,author,createdTime)' })
    //   5. Map each file/comment to a Signal with:
    //      - source: 'google_drive'
    //      - title: file.name
    //      - content: top-level comments or document excerpt
    //      - url: file.webViewLink
    //      - author: { id: lastModifyingUser.emailAddress, name: lastModifyingUser.displayName }
    //      - metadata: { fileId, mimeType, commentCount, revisionCount }

    return [];
  }

  async validateCredentials(workspace: WorkspaceConfig): Promise<boolean> {
    const creds = workspace.integrations.google;
    if (!creds) {
      throw new CollectorAuthError('google_drive', 'No Google credentials in workspace config.');
    }

    // TODO: Attempt a minimal API call (e.g. drive.about.get) to verify token validity.
    log.info('Google Drive credential validation not yet implemented — returning true.');
    return true;
  }
}
