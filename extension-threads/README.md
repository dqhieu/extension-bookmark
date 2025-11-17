# ThreadHop Chrome Extension

ThreadHop is a single-click shortcut that opens [Threads.net](https://threads.net) in a new tab whenever you click the extension icon.

## Project structure

```
extension/
├── background.js        # Handles action clicks and opens Threads.net
├── icons/               # ThreadHop artwork @ 16/48/128 px
├── manifest.json        # Chrome extension manifest (v3)
└── README.md            # This file
```

## Load it in Chrome

1. Open `chrome://extensions`.
2. Toggle **Developer mode** (top-right).
3. Click **Load unpacked** and select the `extension` directory in this project.
4. Pin “ThreadHop” to your toolbar for easy access.

## Usage

Click the ThreadHop icon from any tab (except Chrome system pages) and a new tab will immediately open to `https://threads.net`.

## Customization ideas

- Update `THREADS_URL` in `background.js` if you want to redirect somewhere else.
- Provide your own icons via `icons/` and update `manifest.json` accordingly.
