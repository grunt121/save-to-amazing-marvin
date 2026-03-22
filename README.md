# Save to Amazing Marvin — Browser Extension

A Firefox (and Safari) browser extension that saves the current web page to your [Amazing Marvin](https://amazingmarvin.com) Inbox with one click.

## What it does

Click the toolbar icon on any page and hit **Save to Inbox**. The extension creates a new task in your Amazing Marvin Inbox with:

- **Title:** `Page Title - DD/MM/YYYY - HH:MM`
- **Note:** The full URL of the page

## Installation

### Firefox

Install from the [Firefox Add-ons store](https://addons.mozilla.org/en-GB/firefox/addon/save-to-amazing-marvin/).

### Safari

Coming soon via the Mac App Store.

### Load temporarily (development)

1. Open `about:debugging` in Firefox
2. Click **This Firefox** → **Load Temporary Add-on**
3. Select `manifest.json` from the `extension/` folder

## Setup

1. Click the extension icon in the toolbar
2. Click **Settings** and paste your Amazing Marvin API key
3. Find your key in Amazing Marvin under **Settings → Integrations → API → Your personal API token**

## Project structure

```
extension/
├── manifest.json   — Extension manifest (Manifest V3)
├── popup.html/js   — Toolbar popup UI and logic
├── options.html/js — Settings page for API key
└── icons/          — Extension icons
```

## Development

No build tools required — plain HTML, CSS, and JavaScript. Load the `extension/` folder directly as a temporary add-on in Firefox to test changes.

## Privacy

This extension does not collect any data. Your API key is stored locally in your browser using the `storage` API. The only outbound request made is to `https://serv.amazingmarvin.com/api/addTask` when you click Save.

## License

MIT
