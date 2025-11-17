# TubeTap Chrome Extension

TubeTap pins a YouTube button to your toolbar—click once, and a fresh tab opens `https://youtube.com`.

## Structure

```
extension-youtube/
├── background.js
├── icons/
├── manifest.json
└── README.md
```

## Load it

1. Navigate to `chrome://extensions`.
2. Enable **Developer mode**.
3. Hit **Load unpacked** and pick the `extension-youtube` folder.
4. Pin “TubeTap” for one-click access.

## Customize

- Update `YOUTUBE_URL` to jump straight to subscriptions, music, or any playlist.
- Replace the icons with your preferred artwork (keep 16/48/128 px variants referenced in `manifest.json`).
