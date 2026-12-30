# Timi

A generic, big-screen event clock and display for any 24-hour event. Designed to be readable from 20+ meters on venue projectors (`1366×768` to `4K`), completely themeable via Zod-validated JSON files, and offline-capable once loaded.

---

## Features

- **Accurate 24-Hour Clock (`new Date()`)**:
  - Zero-padded `HH:MM:SS` aligned to exact second boundaries with automatic re-sync on `visibilitychange`, `focus`, and `pageshow`.
  - Defaults to `UTC` with any valid IANA timezone override in `/settings`.
- **Two Dedicated Routes**:
  - `/display` (and `/`): Fullscreen projector view with Screen Wake Lock, 3-second idle cursor hiding, zero scrollbars, and `clamp()`/`vw` scaling from `1366×768` to `3840×2160`.
  - `/settings`: Operator console with live 16:9 mini-preview, display toggles, event countdown controls, announcement queue, QR code block, Panic button, and Theme Studio.
- **Cross-Tab Live Sync (`SyncAdapter`)**:
  - Uses `BroadcastChannel` behind a clean `SyncAdapter` interface (`src/sync/SyncAdapter.ts`) so WebSocket or Supabase Realtime can be plugged in later. `/display` continues ticking from `new Date()` even if sync drops.
- **Optional Single-Event 24h Countdown (No Phases)**:
  - Absolute `eventStart` / `eventEnd` timestamps persisted in `localStorage` with `+10 min` / `-10 min` buttons.
  - Multi-tier escalation: `< 1h` (gold accent + slow pulse), `< 10m` (warning + faster pulse), `< 1m` (urgent red + `tnt-shake`), final 10s (oversized per-second fuse countdown), and zero (`"Event Complete! <Event Name>"` takeover).
- **Announcements & Queue**:
  - FIFO ticker queue rendered as an `"Announcement"` toast with configurable duration.
  - Full-screen game title-screen takeover mode.
- **Offline QR Code Block & Audio**:
  - Generates link or Wi-Fi QR codes locally via SVG (`qrcode`), with zero external requests.
  - Procedural Web Audio API chimes/alerts (`levelup.ogg`, `click.ogg`, `hiss.ogg`, `boom.ogg`) with first-load `"Enable sound"` unlock and graceful fallback.

---

## Setup & Development

### Prerequisites
- Node.js `>= 20` and `npm`

### Commands
```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:5173)
npm run dev

# Run unit tests (Vitest)
npm test

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

### Vercel Deployment
The repository includes `vercel.json` with SPA rewrites so `/display` and `/settings` resolve directly on Vercel:
- Framework Preset: **Vite**
- Build Command: `npm run build`
- Output Directory: `dist`

---

## Keyboard Shortcuts (`/settings`)

| Key | Action |
| --- | --- |
| `F` | Toggle fullscreen |
| `A` | Focus the announcement input |
| `M` | Mute / unmute sound effects |
| `S` | Toggle seconds on the clock |

*(Shortcuts are ignored while typing inside text inputs, textareas, or selects.)*

---

## Creating a New Theme

Every visual decision in the app is driven by a JSON theme validated with **Zod** (`src/theme/themeSchema.ts`) and mapped onto `:root` CSS variables (`src/theme/themeLoader.ts`).

You can create a theme in two ways:
1. **In the UI (`/settings` ? Theme Studio)**: Duplicate the built-in preset (`"Blocky"`), edit colors/fonts/styles/scenery/logos live, check the **WCAG Contrast** ratio (`>= 4.5:1` recommended), extract a palette from an uploaded logo, and click **Export JSON**.
2. **By authoring a `.json` file** and importing it in Theme Studio (or adding it to `public/themes/` and `src/theme/themeCatalog.ts`).

### Theme JSON Reference

```json
{
  "id": "my-event-2027",
  "name": "My Event Theme",
  "colors": {
    "bg": "#101D02",
    "panel": "#4B545E",
    "panelDark": "#272D37",
    "primary": "#ADF604",
    "primaryDark": "#1D4802",
    "accent": "#FADC46",
    "sky": "#88B8E0",
    "dirt": "#7A4214",
    "stone": "#585860",
    "warning": "#D97820",
    "urgent": "#D62828",
    "text": "#F6FFF0",
    "textShadow": "#081D02"
  },
  "fonts": {
    "display": "Press Start 2P",
    "body": "VT323"
  },
  "clockStyle": "hotbar",
  "progressStyle": "xp-bar",
  "background": {
    "type": "parallax-pixel",
    "variants": ["day", "dusk", "night"],
    "scenery": [
      "floating-island",
      "grass-hills",
      "oak-trees",
      "blocky-clouds",
      "cave-ores",
      "torches",
      "square-sun-moon",
      "stars"
    ]
  },
  "effects": {
    "pixelated": true,
    "textShadow": "3px 3px 0",
    "urgencyAnimation": "tnt-shake",
    "colonAnimation": "blink"
  },
  "brand": {
    "eventLogo": "/assets/timi-logo.svg",
    "tagline": "",
    "organizers": []
  },
  "sounds": {
    "hourChime": "levelup.ogg",
    "announcement": "click.ogg",
    "final10": "hiss.ogg",
    "end": "boom.ogg"
  }
}
```

### Supported Options
- `clockStyle`: `"digital"` | `"flip"` | `"minimal"` | `"hotbar"`
- `progressStyle`: `"bar"` | `"xp-bar"`
- `background.type`: `"parallax-pixel"` | `"voxel-world"` | `"gradient"` | `"grid"` | `"solid"`
- `background.variants`: any non-empty subset of `["day", "dusk", "night"]`
- `background.scenery`: `"floating-island"`, `"grass-hills"`, `"oak-trees"`, `"blocky-clouds"`, `"cave-ores"`, `"torches"`, `"square-sun-moon"`, `"stars"`, `"wind-turbines"`, `"solar-panels"`, `"crane"`, `"bridge"`, `"particles"`
- `effects.urgencyAnimation`: `"none"` | `"pulse"` | `"shake"` | `"bounce"` | `"tnt-shake"`
- `effects.colonAnimation`: `"blink"` | `"pulse"` | `"solid"`
- `brand.organizers[].shape`: `"round"` | `"circle"` | `"square"` | `"rounded"`
- `sounds.*`: Built-in synthesized identifiers (`"levelup.ogg"`, `"click.ogg"`, `"hiss.ogg"`, `"boom.ogg"`, `"none"`) or `{ "enabled": true, "notes": [...] }`.
- **Offline Fonts**: `Press Start 2P`, `Silkscreen`, `VT323`, `Space Grotesk`, and `JetBrains Mono` are bundled locally. Other Google Font names load dynamically when online.
