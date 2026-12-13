# Bowser Game Viewport Tester

A lightweight Chrome extension for testing browser-based games and responsive interfaces at desktop, mobile and tablet resolutions, with calibrated real-world display sizing.

Built for game developers who want to see how their games actually look and feel on different devices, without constantly switching hardware or manually configuring Chrome DevTools.

<table>
  <tr>
    <td width="50%">
      <img src="screenshots/Screenshot%202026-12-12%20at%2009.42.34.png" width="100%">
    </td>
    <td width="50%">
      <img src="screenshots/Screenshot%202026-12-12%20at%2009.42.39.png" width="100%">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="screenshots/Screenshot%202026-12-12%20at%2009.42.44.png" width="100%">
    </td>
    <td width="50%">
      <img src="screenshots/Screenshot%202026-12-12%20at%2009.42.51.png" width="100%">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="screenshots/Screenshot%202026-12-12%20at%2009.42.57.png" width="100%">
    </td>
    <td width="50%">
      <img src="screenshots/Screenshot%202026-12-12%20at%2009.43.03.png" width="100%">
    </td>
  </tr>
</table>

## Why Bowser?

Traditional responsive design tools often scale previews to fit the available browser space. While useful for checking layouts, this makes it difficult to judge the real-world size of interface elements.

Bowser takes a different approach:

- Test games at fixed viewport resolutions.
- Preview mobile and tablet screens at their actual physical size.
- Assess button sizes, text readability, menus and HUD layouts.
- Switch between devices and orientations instantly.
- Preserve aspect ratios without stretching or automatic fit-to-window scaling.

If a viewport is larger than the available browser space, Bowser allows scrolling rather than shrinking the preview.

## Features

- Desktop, mobile and tablet device presets.
- Portrait and landscape orientation switching.
- Custom viewport dimensions.
- Native monitor pixel sizing.
- Calibrated physical display sizing.
- Bank card-based monitor calibration.
- Best-effort automatic monitor detection.
- Individual monitor calibration profiles.
- Support for macOS scaled display resolutions.
- Fullscreen preview.
- Persistent settings.
- Interactive game previews.
- No external dependencies, accounts or backend services.

## Installation

Bowser is currently distributed as an unpacked Chrome extension.

### 1. Download or clone the repository

```bash
git clone https://github.com/oliashford/bowser-game-viewport-tester.git
```

Alternatively, download the repository as a ZIP file and extract it to a permanent location.

### 2. Install the extension

1. Open Google Chrome.
2. Navigate to `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the directory containing `manifest.json`.
6. Pin Bowser to the Chrome toolbar.

Chrome runs the extension directly from this directory, so it should not be deleted or moved after installation.

## Usage

1. Navigate to the game or website you want to test.
2. Click the extension icon in the Chrome toolbar.
3. Bowser opens the current page in a dedicated preview tab.
4. Select a device or desktop resolution from the dropdown.
5. Use **Rotate** to switch between portrait and landscape.
6. Interact with your game as normal.

You can also enter a different URL directly into the preview toolbar.

Local development servers are supported, including URLs such as:

```
http://localhost:5173
http://localhost:3000
http://localhost:8080
```

## Rendering modes

### Native pixels

Designed primarily for desktop testing.

Bowser calculates the appropriate preview size based on the monitor's native hardware resolution and the operating system's logical display resolution.

For example, on a calibrated 4K monitor:

| Viewport | Percentage of monitor width |
|---|---:|
| 1024 × 768 | 26.7% |
| 1920 × 1080 | 50% |
| 2560 × 1440 | 66.7% |
| 3840 × 2160 | 100% |

This compensates for operating system display scaling, including macOS HiDPI configurations.

### Physical size

Available for mobile, tablet and desktop testing. For desktop and custom viewports, select Physical size and enter the target screen diagonal in inches. The preview preserves the selected CSS viewport dimensions and aspect ratio. A 16-inch 1080p screen and a 16-inch 1440p screen therefore occupy the same physical area when their aspect ratios match. Desktop diagonal defaults are illustrative and can be changed.

Bowser uses the device's display specifications and your monitor calibration to reproduce the approximate physical dimensions of the target device.

An iPhone preview should therefore appear approximately the same size as an actual iPhone held against your monitor.

This is particularly useful when evaluating:

- Touch target sizes.
- Font readability.
- Menu density.
- HUD positioning.
- Interface spacing.
- Gameplay visibility.

Physical-size rendering uses uniform scaling without changing the game's internal viewport dimensions or aspect ratio.

## Monitor calibration

For accurate physical-size previews, calibrate Bowser for your monitor.

1. Click **Calibrate** in the toolbar.
2. Check that the native monitor resolution is correct.
3. Hold a standard bank card against the calibration rectangle.
4. Adjust the slider until the rectangle matches the physical card.
5. Click **Save calibration**.

A standard bank card measures **85.60 × 53.98 mm**.

Calibration is stored locally against the detected display profile.

### Native monitor resolution

Automatic monitor detection is performed on a best-effort basis. If the detected resolution is incorrect, select the correct native resolution manually.

For example, a 4K monitor using macOS display scaling might report:

| Property | Value |
|---|---:|
| Native hardware resolution | 3840 × 2160 |
| Logical display resolution | 3200 × 1800 |
| Browser device pixel ratio | 2 |
| Correct native preview scale | 83.33% |

Always select the monitor's actual hardware resolution, rather than its scaled operating system resolution.

Recalibration is recommended if you change your monitor, operating system display scaling or browser zoom.

## Supported devices

All dimensions below are logical CSS viewport dimensions rather than hardware display resolutions.

### Desktop

| Preset | Resolution | Aspect ratio |
|---|---|---|
| Classic Desktop | 1024 × 768 | 4:3 |
| Small Laptop | 1280 × 720 | 16:9 |
| Standard Laptop | 1366 × 768 | 16:9 |
| MacBook | 1440 × 900 | 16:10 |
| Full HD (1080p) | 1920 × 1080 | 16:9 |
| WUXGA (1200p) | 1920 × 1200 | 16:10 |
| QHD (1440p) | 2560 × 1440 | 16:9 |
| Ultrawide | 3440 × 1440 | ~21:9 |
| 4K UHD | 3840 × 2160 | 16:9 |

### Mobile

| Device | Portrait | Landscape |
|---|---|---|
| iPhone SE | 375 × 667 | 667 × 375 |
| iPhone 14 | 390 × 844 | 844 × 390 |
| iPhone 16 Pro | 402 × 874 | 874 × 402 |
| iPhone 16 Pro Max | 440 × 956 | 956 × 440 |
| Google Pixel 7 | 412 × 915 | 915 × 412 |
| Google Pixel 10 | 412 × 924 | 924 × 412 |
| Samsung Galaxy S24 | 360 × 780 | 780 × 360 |

### Tablet

| Device | Portrait | Landscape |
|---|---|---|
| iPad Mini | 744 × 1133 | 1133 × 744 |
| iPad Air 11" | 820 × 1180 | 1180 × 820 |
| iPad Pro 13" | 1032 × 1376 | 1376 × 1032 |

Device presets represent typical viewport configurations. Actual viewport dimensions may vary depending on operating system settings, display scaling and browser controls.

### Custom resolutions

Enter your own width and height directly into the toolbar to test arbitrary viewport dimensions.

## Designed for game development

Bowser is particularly suited to testing:

- HTML5 games.
- Three.js games.
- WebGL applications.
- Unity WebGL builds.
- Canvas-based games.
- Responsive game menus.
- In-game HUDs.
- Browser-based multiplayer games.

The aim is to make switching between target screen sizes a natural part of the development workflow.

## Technical architecture

Bowser is intentionally lightweight, using vanilla JavaScript, HTML and CSS.

```
bowser-game-viewport-tester/
├── manifest.json
├── background.js
├── preview.html
├── preview.css
├── preview.js
└── README.md
```

The extension uses:

- Chrome Extension Manifest V3.
- An iframe with fixed viewport dimensions.
- Uniform CSS transforms for physical display sizing.
- Chrome's display API for best-effort monitor detection.
- Chrome local storage for preferences and calibration.

There is no build process, package manager or external runtime dependency.

## Permissions

Bowser requests the following Chrome extension permissions:

| Permission | Purpose |
|---|---|
| `activeTab` | Retrieve the current page URL when launching a preview. |
| `storage` | Store device preferences and monitor calibration locally. |
| `system.display` | Detect connected displays and their available display information. |

## Privacy

Bowser does not include analytics, tracking, advertising or telemetry.

Extension preferences and calibration settings are stored locally in Chrome.

The websites and games loaded within the preview continue to operate according to their own privacy policies and network behaviour.

## Limitations

Bowser is a viewport and physical-size testing tool, not a complete hardware emulator.

It does not emulate:

- Mobile CPU or GPU performance.
- Mobile browser rendering engines such as Safari.
- Device-specific user agents.
- Touchscreen hardware.
- Device pixel ratio overrides.
- Camera notches or dynamic islands.
- Mobile browser safe areas.
- Network conditions.

Games are loaded inside an iframe. Websites that prohibit iframe embedding through security headers may not work.

Physical display sizing is approximate and depends on accurate calibration and device specifications. Native pixel sizing also remains subject to operating system and browser compositing.

Final testing on real target hardware is still recommended.

## Development

To modify Bowser:

1. Open the repository in your preferred editor.
2. Make changes to the source files.
3. Navigate to `chrome://extensions`.
4. Click **Reload** on the extension.
5. Reopen the preview tab.

No compilation or build step is required.

## Version history

### v1.3.0

- Added configurable physical screen diagonals for desktop and custom viewports.
- Retained native-pixel mode and per-display calibration.
- Restored the Pixel 10 preset in the source.

### v1.2.0

- Added Google Pixel 10 support.

### v1.1.0

- Added best-effort monitor detection.
- Added native monitor resolution configuration.
- Improved support for macOS display scaling.
- Added individual monitor calibration profiles.

### v1.0.0

- Initial release.
- Desktop, mobile and tablet presets.
- Portrait and landscape switching.
- Custom viewport dimensions.
- Native pixel and physical-size rendering.
- Bank card calibration.
- Fullscreen preview.

## About

Bowser was created as a practical development tool for Downward Dog Games, initially to support the development and responsive interface testing of Z Squad.

The philosophy is simple: fewer settings, faster testing and more realistic previews.

---

**Built for browser games. Tested in the real world.**
