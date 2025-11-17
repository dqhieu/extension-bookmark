# FaceLaunch Chrome Extension

FaceLaunch parks a Facebook button in your Chrome toolbar—tap it and a new tab opens `https://facebook.com` immediately.

## Structure

```
extension-facebook/
├── background.js        # Handles toolbar clicks and opens Facebook
├── icons/               # SVG source + PNG sizes Chrome uses
├── manifest.json        # Manifest V3 definition
└── README.md
```

## Load it

1. Go to `chrome://extensions`.
2. Flip on **Developer mode**.
3. Click **Load unpacked** and select the `extension-facebook` folder.
4. Pin “FaceLaunch” so it stays visible next to the address bar.

## Customize

- Change `FACEBOOK_URL` if you prefer to jump to Messenger, Pages, or a specific group.
- Replace `icons/facebookly.svg` + regenerate the PNGs with `magick ... -resize ...` to drop in your own branding.
