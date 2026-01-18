# Notion Learning Tracker

A Chrome extension that saves any webpage to your Notion "learning" database with one click.

## Features

- One-click save from any webpage
- Auto-extracts page title (cleans YouTube, Medium suffixes)
- Captures URL, date, and sets status to "In progress"

## Installation

### From Chrome Web Store
*(Coming soon)*

### Manual Installation
1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked" and select this folder

## Setup

1. Go to [notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Create a new integration named "Learning Tracker"
3. Copy the Internal Integration Token
4. Open your "learning" database in Notion
5. Click "..." → "Add connections" → select your integration
6. Copy the database ID from the URL (32-character string)
7. Click the extension icon → "Configure API settings"
8. Enter your API key and database ID

## Database Requirements

Your Notion database should have these properties:
- **Name** (title) - Page title
- **Link** (url) - Page URL
- **Date** (date) - Date added
- **Status** (status) - With option "In progress"

## Privacy

This extension stores your API credentials locally in your browser. Data is only sent to Notion's API (api.notion.com) when you click save. See [Privacy Policy](PRIVACY_POLICY.md).

## License

MIT
