# Stage Timer

A professional, production-ready countdown timer web app for live events -- conferences, church services, classrooms, competitions, and performances. Designed to display a large, highly visible timer on stage screens or projectors with a separate operator control interface.

**[Live Demo](https://stage-timer-app-3cuezej7.devinapps.com)**

---

## Screenshots

### Control Panel

The operator dashboard with timer display, controls, presets, custom time input, and keyboard shortcut reference.

![Control Panel](docs/control-panel.png)

### Stage View

A clean, fullscreen display intended for projection screens. No controls visible -- just the timer and an optional progress bar.

![Stage View](docs/stage-view.png)

### Settings Panel

Customize warning threshold, timer colors, progress bar style, sound alerts, font scale, and upload a stage logo.

![Settings Panel](docs/settings-panel.png)

### Warning State

When the timer falls below the warning threshold (default: 2 minutes), the display turns yellow.

![Warning State](docs/warning-state.png)

### Overtime

After the timer reaches zero it automatically counts up in `+MM:SS` format with a red pulsing display.

![Overtime State](docs/overtime-state.png)

---

## Features

### Large Stage Display
- Fullscreen timer with massive bold monospace typography
- Format: `MM:SS` under 1 hour, `HH:MM:SS` at 1 hour or above
- Clean, minimal UI with no visible controls in stage mode
- Smooth second transitions using `requestAnimationFrame`
- Optional horizontal or circular progress bar

### Color-Based Time Warnings
- **Green** -- normal time remaining
- **Yellow** -- customizable warning threshold (default: 2 minutes)
- **Red** -- time expired with flashing/pulse animation
- All colors are user-configurable in Settings

### Overtime Mode
- Automatically counts up past zero (`+00:15` format)
- Background turns red with pulsing animation
- Continues until manually paused or reset

### Operator Control Panel
- **Start / Pause / Reset** buttons
- **+1 min / -1 min** quick adjust
- **Preset buttons**: 5, 10, 15, 30, 60 minutes
- **Custom time input**: accepts `MM:SS` or `HH:MM:SS`
- **Keyboard shortcuts**:

| Key | Action |
|-----|--------|
| `Space` | Start / Pause |
| `R` | Reset |
| `F` | Toggle Fullscreen |
| `Up Arrow` | Add 1 minute |
| `Down Arrow` | Subtract 1 minute |
| `Escape` | Close settings / exit stage mode |

### Dual-Screen Support
- **Control View** -- operator dashboard (default)
- **Stage View** -- clean fullscreen display
- Open stage view in a new window via the "Open Stage View" button
- Both views sync in real-time via `BroadcastChannel`

### Audio Alerts
- Optional sound toggle in Settings
- Alert plays at the warning threshold
- Alert plays when timer expires
- Subtle professional tones generated via the Web Audio API

### Customization
- Timer colors (normal / warning / expired)
- Warning threshold (minutes + seconds)
- Progress bar visibility and style (horizontal or circular)
- Font scale slider (0.5x -- 2.0x)
- Upload a logo to display on the stage view
- Dark mode by default

### Session Persistence
- Timer state (duration, remaining, running) persists across page refreshes via `localStorage`
- Settings persist independently
- Restored automatically on reload

### PWA / Offline Support
- Service worker caches assets for offline use
- Installable as a standalone app on desktop and mobile
- Network-first strategy for navigation ensures updates are picked up on deploy

---

## Quick Start

```bash
# Clone the repo
git clone https://github.com/sancusa/code-using-devin.git
cd code-using-devin/stage-timer

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The Control Panel loads by default.

### Open the Stage View

Click **"Open Stage View"** in the top-right corner to open the clean display in a new window, or navigate directly to:

```
http://localhost:5173/?mode=stage
```

### Build for Production

```bash
npm run build
```

The output is in the `dist/` directory, ready for static hosting.

---

## Usage Examples

### Conference Talk (15 minutes)

1. Click the **15 min** preset button.
2. Press **Start** (or hit `Space`).
3. Open **Stage View** in a new window and drag it to the projector screen.
4. The speaker sees a green countdown. At 2 minutes remaining the display turns yellow. At zero it turns red and begins counting overtime.

### Church Service Segment (custom duration)

1. Type `07:30` in the **Custom Time** input and click **Set**.
2. Open **Settings** and change the warning threshold to **1 min 0 sec**.
3. Press **Start**. The timer counts down with a 1-minute warning.

### Quick Breaks (5 minutes, multiple rounds)

1. Click the **5 min** preset.
2. Press **Start**. When the break is over and the timer goes into overtime, press **Reset** to go back to 5:00.
3. Press **Start** again for the next break.

### Adjusting on the Fly

- Press `Up Arrow` to add 1 minute during a countdown.
- Press `Down Arrow` to subtract 1 minute.
- These work while the timer is running or paused.

### Two-Screen Setup (Operator + Audience)

1. Open the app in your browser (Control View).
2. Click **"Open Stage View"** -- a new window opens.
3. Move the new window to the external display / projector.
4. All timer actions in the Control View are instantly reflected in the Stage View via `BroadcastChannel`.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React](https://react.dev) | UI framework (functional components + hooks) |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first styling |
| [Vite](https://vite.dev) | Build tool and dev server |
| Web Audio API | Sound alerts |
| BroadcastChannel API | Cross-tab sync |
| localStorage | State and settings persistence |
| Service Worker | PWA offline support |

---

## Project Structure

```
stage-timer/
  public/
    favicon.svg          # App icon
    manifest.json        # PWA manifest
    sw.js                # Service worker
  src/
    components/
      ControlPanel.jsx   # Operator dashboard
      ProgressBar.jsx    # Horizontal + circular progress bars
      SettingsPanel.jsx  # Settings modal
      StageDisplay.jsx   # Fullscreen stage view wrapper
      TimerDisplay.jsx   # Core timer display component
    hooks/
      useKeyboardShortcuts.js
      useSettings.js
      useTimer.js        # Core timer logic (requestAnimationFrame)
    utils/
      audio.js           # Web Audio API alert sounds
      broadcast.js       # BroadcastChannel wrapper
      formatTime.js      # Time formatting + parsing
      storage.js         # localStorage persistence
    App.jsx              # Root component
    index.css            # Tailwind + custom animations
    main.jsx             # Entry point + SW registration
  index.html
  vite.config.js
  package.json
```

---

## License

MIT
