/**
 * GoogleCalendarCollector — collects calendar events and meeting metadata.
 *
 * Status: PLACEHOLDER — API calls not yet implemented.
 *
 * When implemented this collector will:
 *   - Use the Google Calendar API v3 authenticated via OAuth 2.0.
 *   - Fetch events from the primary calendar within the date range.
 *   - Capture attendees, recurring patterns, meeting titles, and descriptions.
 *   - Normalise each event into a Signal with source = 'google_calendar'.
 *
 * Required workspace credentials: GoogleCredentials (clientId, clientSecret,
 *   redirectUri, tokenPath) — shared with Google Drive.
 *
 * OAuth scopes needed:
 *   - https://www.googleapis.com/auth/calendar.readonly
 */

import type { ICollector, CollectOptions } from '../base/collector.interface.js';
import type { Signal } from '../../shared/types/signal.types.js';
import type { WorkspaceConfig } from '../../shared/types/workspace.types.js';
import { CollectorAuthError } from '../../shared/errors.js';
import { createLogger } from '../../shared/logger.js';

const log = createLogger('GoogleCalendarCollector');

export class GoogleCalendarCollector implements ICollector {
  readonly source = 'google_calendar' as const;

  async collect(workspace: WorkspaceConfig, _options?: CollectOptions): Promise<Signal[]> {
    const creds = workspace.integrations.google;
    if (!creds) {
      log.warn('Google credentials not configured — skipping.', { workspaceId: workspace.id });
      return [];
    }

    log.info('Collecting Google Calendar signals…', { workspaceId: workspace.id });

    // TODO: Implement Google Calendar API v3 integration
    //
    // Suggested implementation steps:
    //   1. Load stored OAuth tokens from creds.tokenPath (relative to workspace storage root).
    //   2. Create an OAuth2 client with googleapis:
    //      const auth = new google.auth.OAuth2(clientId, clientSecret, redirectUri);
    //      auth.setCredentials(storedTokens);
    //   3. const calendar = google.calendar({ version: 'v3', auth });
    //   4. calendar.events.list({
    //        calendarId: 'primary',
    //        timeMin: options?.dateRange?.from,
    //        timeMax: options?.dateRange?.to,
    //        singleEvents: true,
    //        orderBy: 'startTime',
    //     })
    //   5. Map each event to a Signal with:
    //      - source: 'google_calendar'
    //      - title: event.summary
    //      - content: event.description ?? ''
    //      - url: event.htmlLink
    //      - author: { id: event.organizer.email, name: event.organizer.displayName }
    //      - metadata: { attendees, duration, isRecurring, conferenceData }

    return [];
  }

  async validateCredentials(workspace: WorkspaceConfig): Promise<boolean> {
    const creds = workspace.integrations.google;
    if (!creds) {
      throw new CollectorAuthError('google_calendar', 'No Google credentials in workspace config.');
    }

    // TODO: Attempt a minimal API call (e.g. list calendars) to verify token validity.
    log.info('Google Calendar credential validation not yet implemented — returning true.');
    return true;
  }
}
