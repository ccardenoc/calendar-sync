# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Google Apps Script project for bidirectional calendar synchronization between three calendars:
- Gmail calendar (ccardenoc@gmail.com) - central hub
- DecisionVault calendar (ccardeno@decisionvault.com) 
- VaultApps calendar (charly@vaultapps.com)

## Core Architecture

The project implements a three-way sync pattern:

1. **Outbound Sync** (`main.js`): Copies events FROM work calendars TO Gmail
   - DecisionVault events → Gmail (prefixed with "DV ")
   - VaultApps events → Gmail (prefixed with "VA ")

2. **Inbound Sync** (`DV.js`, `VA.js`): Creates blocking events in work calendars
   - Gmail events → DecisionVault calendar (as "-" blocking events)
   - Gmail events → VaultApps calendar (as "-" blocking events)

## Key Functions

### main.js
- `syncWorkCalendarsToGmail()`: Main outbound sync function

### DV.js  
- `copyBusyEventsGmailToDecisionVault()`: Creates blocking events in DecisionVault calendar
- Email notification functions for cleanup and conflicts

### VA.js
- `copyBusyEventsGmailToVaultApps()`: Creates blocking events in VaultApps calendar  
- Email notification functions for cleanup and conflicts

## Sync Logic

**Event Filtering:**
- Ignores all-day events
- Ignores events titled "-" 
- Syncs 7 days ahead from current date

**Conflict Detection:**
- Detects scheduling conflicts when multiple non-dash events exist at same time
- Sends email alerts for conflicts requiring manual resolution

**Cleanup Operations:**
- Removes outdated synced events when source events are deleted/moved
- Removes orphaned "-" blocking events when corresponding Gmail events no longer exist

## Development Notes

This is a Google Apps Script project - no package.json or build tools. Code runs in Google's cloud environment with access to:
- `CalendarApp` API for calendar operations
- `MailApp` API for email notifications  
- `Logger` for debugging output
- `Utilities.formatDate()` for date formatting

Email notifications are sent to `ccardenoc@gmail.com` for all sync operations and conflicts.