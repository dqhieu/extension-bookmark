# Xpress Chrome Extension

Xpress is a one-click shortcut: hit the icon, and a new tab opens directly to [X.com](https://x.com).

## Structure

```
extension-x/
├── background.js        # Opens X.com when the action is clicked
├── icons/               # Provided logo (logo-black.png) + resized PNG variants
├── manifest.json        # Extension manifest (Manifest V3)
└── README.md
```

## Load it

1. Visit `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and choose the `extension-x` folder.
4. Pin “Xpress” so it always sits in your toolbar.

## Customize

- Change `X_URL` in `background.js` if you want to point at a specific profile or hashtag.
- Swap in different icon PNGs (keep 16/48/128 sizes) and update `manifest.json` if needed.
