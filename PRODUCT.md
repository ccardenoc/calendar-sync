# Calendar Sync Product Features

## 1. Bidirectional Calendar Synchronization
- **Three-way sync pattern**: Gmail as central hub with DecisionVault and VaultApps calendars
- **Real-time event propagation**: Changes reflect across all connected calendars
- **Event prefix identification**: "DV " and "VA " prefixes for source calendar tracking

## 2. Outbound Event Sync (Work → Gmail)
- **DecisionVault to Gmail sync**: Copies work events to personal calendar with "DV " prefix
- **VaultApps to Gmail sync**: Copies work events to personal calendar with "VA " prefix
- **Automatic event creation**: New work events appear in Gmail calendar instantly
- **Event metadata preservation**: Time, title, and scheduling details maintained

## 3. Inbound Blocking Events (Gmail → Work)
- **Gmail to DecisionVault blocking**: Creates "-" placeholder events to show busy time
- **Gmail to VaultApps blocking**: Creates "-" placeholder events to show busy time
- **Privacy protection**: Work calendars show busy time without revealing personal event details
- **Automatic time slot reservation**: Prevents double-booking across calendar systems

## 4. Intelligent Event Filtering
- **All-day event exclusion**: Skips all-day events to avoid calendar clutter
- **Dash event ignoring**: Excludes "-" blocking events from sync operations
- **Self-reference prevention**: Avoids syncing already-synced events (DV/VA prefixed)
- **Time-based filtering**: Syncs 7 days ahead from current date

## 5. Automated Cleanup Operations
- **Orphaned event removal**: Deletes Gmail events when source work events are removed
- **Stale blocking event cleanup**: Removes "-" events when corresponding Gmail events no longer exist
- **Sync integrity maintenance**: Ensures calendar data stays consistent across systems
- **Error recovery**: Handles deletion failures gracefully with logging

## 6. Conflict Detection & Logging
- **Scheduling overlap identification**: Detects when events conflict across calendars
- **Silent conflict handling**: Logs conflicts without email notifications
- **Conflict preservation**: Maintains existing events when conflicts occur
- **Debug information**: Comprehensive logging for troubleshooting sync issues

## 7. Google Apps Script Integration
- **CalendarApp API utilization**: Native Google calendar access and manipulation
- **Automated execution**: Runs on scheduled triggers without manual intervention
- **Cloud-based operation**: No local infrastructure required
- **Multi-account support**: Handles multiple Google accounts seamlessly

## 8. Email Management Integration
- **Gmail calendar access**: Direct integration with primary Gmail account
- **Work account synchronization**: Connects to corporate calendar systems
- **Cross-domain compatibility**: Works across different email domains
- **Account isolation**: Maintains separate calendar spaces while enabling sync