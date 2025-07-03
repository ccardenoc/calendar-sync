# Calendar Sync

A Google Apps Script project for bidirectional calendar synchronization between Gmail and work calendars.

## Overview

This project synchronizes events between three calendars:
- **Gmail Calendar** (ccardenoc@gmail.com) - Central hub
- **DecisionVault Calendar** (ccardeno@decisionvault.com)
- **VaultApps Calendar** (charly@vaultapps.com)

## How It Works

### Outbound Sync (Work → Gmail)
- Copies events from DecisionVault and VaultApps calendars to Gmail
- Events are prefixed with "DV " or "VA " to identify their source
- Prevents duplicate events by checking existing titles and times

### Inbound Sync (Gmail → Work)
- Creates blocking events (titled "-") in work calendars for busy times
- Prevents double-booking by showing availability conflicts
- Automatically cleans up orphaned blocking events

## Features

- **Conflict Detection**: Identifies scheduling conflicts and sends email alerts
- **Automatic Cleanup**: Removes outdated synced events when source events change
- **Email Notifications**: Reports sync operations, conflicts, and cleanup actions
- **Smart Filtering**: Ignores all-day events and events titled "-"
- **7-Day Sync Window**: Syncs events up to 7 days in advance

## Files

- `main.js` - Outbound sync (work calendars → Gmail)
- `DV.js` - Inbound sync (Gmail → DecisionVault)
- `VA.js` - Inbound sync (Gmail → VaultApps)

## Setup

1. Create a new Google Apps Script project
2. Copy the three JavaScript files into the project
3. Set up time-driven triggers to run the sync functions automatically
4. Grant necessary calendar permissions when prompted

## Usage

The scripts are designed to run automatically via Google Apps Script triggers. Manual execution is also possible for testing.