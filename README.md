# Extension Bookmark Launchers

This repo bundles tiny extensions—FaceLaunch, ThreadHop, Xpress, and TubeTap—that simply add a browser toolbar action that opens your favorite website in a fresh tab. Each folder is self-contained, so you can load only the shortcut you need or tweak the URL/icons and ship your own flavor.

## What’s inside

| Folder | Extension | Destination |
| --- | --- | --- |
| `extension-facebook/` | FaceLaunch | `https://facebook.com` |
| `extension-threads/` | ThreadHop | `https://threads.net` |
| `extension-x/` | Xpress | `https://x.com` |
| `extension-youtube/` | TubeTap | `https://youtube.com` |

Every folder exposes the same structure:

- `manifest.json` – Manifest V3 definition with the toolbar action.
- `background.js` – Click handler that opens the chosen URL in a new tab.
- `icons/` – 16/48/128 px artwork referenced by the manifest.

## Try an extension

1. Pick the folder for the service you want (for example, `extension-x`).
2. In Chrome, Brave, or any Chromium browser visit `chrome://extensions`.
3. Enable **Developer mode** (top-right).
4. Click **Load unpacked** and choose that folder.
5. Pin the extension so the icon stays visible in your toolbar.
6. Click it once to confirm a new tab opens to the expected site.

## Customize

- Point the shortcut anywhere: change the `*_URL` constant in that folder’s `background.js`.
- Swap console art: drop 16/48/128 px PNGs in `icons/` (and update `manifest.json` if you rename them).
- Duplicate a folder, edit the strings/icons, and you instantly have a launcher for any other destination.

That’s it—no build toolchain, just load, click, and jump straight into the site you care about.
