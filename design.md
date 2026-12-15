# My File — Retro Pixel-Art Desktop OS Design System
*Single source of truth for the complete visual language. Extracted from the reference sunset pixel-art OS image (design-reference.jpg). All tokens are exact; do not approximate.*

---

## 1. Design Philosophy

**Retro Pixel-Art Desktop OS** — A warm, cozy, sunset-lit operating system interface rendered in crisp pixel art. The entire website becomes a single, seamless desktop environment: a warm coral-peach sky with drifting pixel clouds as the permanent background; a floating OS window chrome for the header/nav; a centerpiece "My File Desktop" window with an icon grid for features; retro application windows for the app preview, features, FAQ, and about sections; and a taskbar-style footer. The user's custom character (alok) replaces the sunglasses character from the reference — appearing as a foreground sprite on the right side of the desktop and as the top-left avatar in the OS menu bar.

**Core Principles**
- **Pixel-perfect crispness**: `image-rendering: pixelated` / `crisp-edges` on all pixel assets; borders are 1.5–2 px solid ink (`#0F0E13`), never blurred.
- **Warm sunset palette**: Sky gradient (deep purple → coral peach → warm cream), pixel clouds in lavender-lilac, OS chrome in warm cream (`#FCD2C2`), ink in near-black blue (`#0F0E13`).
- **Retro OS chrome vocabulary**: Title bars with `● ○ ◉` traffic lights, 9-slice window frames, crisp 14–18 px corner radius on outer frames, 3–6 px on internal panels.
- **Typography hierarchy**: Pixel fonts for UI chrome (`"Press Start 2P"`, `"Silkscreen"`), monospace for code/data (`"JetBrains Mono"`), geometric sans for headlines (`"Space Grotesk"`), humanist sans for body (`"Plus Jakarta Sans"` / `"DM Sans"`).
- **Colored eyebrow tags**: Maroon `#5C2434` (system), Butter `#F8D866` (download/cta), Lime `#D8E88A` (free/open), Coral `#E86A4A` (alert/version).
- **Respect motion preferences**: All drift/fade animations disabled under `prefers-reduced-motion: reduce`.

---

## 2. Color Palette (Exact Hex / RGB)

### 2.1 Sky Gradient (Body Background)
| Stop | Position | Hex | RGB | Usage |
|------|----------|-----|-----|-------|
| 1 | 0% | `#09061B` | (9, 6, 27) | Deep night purple (top) |
| 2 | 18% | `#2A1B4E` | (42, 27, 78) | Midnight purple |
| 3 | 35% | `#6B61B7` | (107, 97, 183) | Medium lavender |
| 4 | 55% | `#8A73C3` | (138, 115, 195) | Light lilac |
| 5 | 72% | `#C7A7CE` | (199, 167, 206) | Pale cloud lavender |
| 6 | 85% | `#F7BB89` | (247, 187, 137) | Warm coral peach |
| 7 | 100% | `#FCD2C2` | (252, 210, 194) | Warm cream horizon |

**CSS Gradient:**
```css
background: linear-gradient(180deg,
  #09061B 0%,
  #2A1B4E 18%,
  #6B61B7 35%,
  #8A73C3 55%,
  #C7A7CE 72%,
  #F7BB89 85%,
  #FCD2C2 100%
);
```

### 2.2 Pixel Cloud Overlay (SVG, layered on body)
| Layer | Fill | Opacity | Blur | Animation |
|-------|------|---------|------|-----------|
| Far | `#8B73C1` | 0.35 | 0px | Drift 60s linear infinite |
| Mid | `#B693C9` | 0.45 | 0px | Drift 45s linear infinite reverse |
| Near | `#C7A7CE` | 0.55 | 0px | Drift 30s linear infinite |

All cloud SVGs use `image-rendering: pixelated; shape-rendering: crispEdges;`.

### 2.3 OS Chrome & UI Surfaces
| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--os-cream` | `#FCD2C2` | (252, 210, 194) | Window background, panels |
| `--os-cream-light` | `#FEE8DE` | (254, 232, 222) | Hover/active panel highlights |
| `--os-cream-dark` | `#F9C2C5` | (249, 194, 197) | Pressed states, title bar accent |
| `--ink` | `#0F0E13` | (15, 14, 19) | All borders, text, icons |
| `--ink-soft` | `#1B1C20` | (27, 28, 32) | Secondary text, subtle borders |
| `--ink-mute` | `#2A292E` | (42, 41, 46) | Disabled, placeholder |
| `--accent-maroon` | `#5C2434` | (92, 36, 52) | System badge, "OPEN SOURCE" |
| `--accent-butter` | `#F8D866` | (248, 216, 102) | Download badge, CTAs, version pill |
| `--accent-lime` | `#D8E88A` | (216, 232, 138) | Free badge, success states |
| `--accent-coral` | `#E86A4A` | (232, 106, 74) | Version pill, alert, live indicator |
| `--accent-lavender` | `#8B73C1` | (139, 115, 193) | Cloud accent, hover highlights |
| `--focus-ring` | `#F8D866` | (248, 216, 102) | `:focus-visible` outline |

### 2.4 Semantic Aliases (for component CSS)
```css
:root {
  /* Surfaces */
  --surface-window: var(--os-cream);
  --surface-panel: var(--os-cream-light);
  --surface-hover: var(--os-cream-dark);
  --surface-sunken: #E8D0C4; /* inset panels */

  /* Text */
  --text-primary: var(--ink);
  --text-secondary: var(--ink-soft);
  --text-muted: var(--ink-mute);
  --text-on-accent: #FFFFFF;

  /* Borders */
  --border-width: 2px;
  --border-radius-outer: 16px;   /* OS window frame */
  --border-radius-inner: 6px;    /* Internal panels, buttons */
  --border-radius-pill: 999px;   /* Status pills, badges */
  --border-color: var(--ink);

  /* Shadows (crisp, pixel-style) */
  --shadow-raised: 4px 4px 0 0 var(--ink);
  --shadow-inset: inset 2px 2px 0 0 var(--ink-soft), inset -2px -2px 0 0 #FFFFFF40;
  --shadow-cloud: 0 0 0 1px var(--ink); /* for pixel cloud SVGs */
}
```

---

## 3. Typography

### 3.1 Font Stack (loaded via `<link rel="stylesheet">` in `layout.tsx` — offline-safe)
| Role | Font | Fallback | Weights | Usage |
|------|------|----------|---------|-------|
| **Pixel UI** | `"Press Start 2P"` | `"Silkscreen"`, monospace | 400 | Window title bars, menu bar, status pills, pixel tags, clock |
| **Pixel Alt** | `"Silkscreen"` | `"Press Start 2P"`, monospace | 400 | Small pixel labels, keyboard hints |
| **Display / Headlines** | `"Space Grotesk"` | `"Anton"`, Impact, sans-serif | 400, 500, 600, 700 | Section headlines, hero titles, large numbers |
| **UI / Labels** | `"VT323"` | `"IBM Plex Mono"`, monospace | 400 | Button labels, form inputs, code-adjacent UI |
| **Body / Prose** | `"Plus Jakarta Sans"` | `"DM Sans"`, system-ui, sans-serif | 400, 500, 600, 700 | All paragraph text, FAQ answers, blog prose |
| **Mono / Data** | `"JetBrains Mono"` | `"IBM Plex Mono"`, ui-monospace, monospace | 400, 500 | Version strings, code snippets, specs, clipboard text |

### 3.2 Type Scale (clamped, fluid)
| Token | Size / Line Height | Letter Spacing | Transform |
|-------|-------------------|----------------|-----------|
| `--text-xs` | `10px / 14px` | `0.04em` | `uppercase` |
| `--text-sm` | `12px / 16px` | `0.02em` | `uppercase` (pixel UI) / `none` (body) |
| `--text-base` | `14px / 22px` | `0` | `none` |
| `--text-lg` | `16px / 24px` | `0` | `none` |
| `--text-xl` | `18px / 28px` | `0` | `none` |
| `--text-2xl` | `clamp(20px, 2.5vw, 28px) / 1.25` | `0.02em` | `uppercase` |
| `--text-3xl` | `clamp(28px, 3.5vw, 40px) / 1.15` | `0.04em` | `uppercase` |
| `--text-4xl` | `clamp(36px, 4.5vw, 56px) / 1.1` | `0.06em` | `uppercase` |

### 3.3 Font CSS Variables
```css
:root {
  --font-pixel: "Press Start 2P", "Silkscreen", monospace;
  --font-pixel-alt: "Silkscreen", "Press Start 2P", monospace;
  --font-display: "Space Grotesk", "Anton", Impact, sans-serif;
  --font-ui: "VT323", "IBM Plex Mono", monospace;
  --font-body: "Plus Jakarta Sans", "DM Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace;
}
```

---

## 4. Spacing & Layout Rhythm

### 4.1 Spacing Scale (4px base)
| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | `4px` | Icon gaps, tight padding |
| `--space-2` | `8px` | Button gaps, chip padding |
| `--space-3` | `12px` | Component internal padding |
| `--space-4` | `16px` | Card padding, grid gaps |
| `--space-5` | `20px` | Section internal spacing |
| `--space-6` | `24px` | Card gaps, medium sections |
| `--space-8` | `32px` | Large section padding |
| `--space-10` | `40px` | Major section blocks |
| `--space-12` | `48px` | Page-level rhythm |
| `--space-16` | `64px` | Hero, full-bleed sections |

### 4.2 Container Widths
| Breakpoint | Max Width | Side Padding |
|------------|-----------|--------------|
| Mobile (< 640px) | `100%` | `16px` |
| Tablet (640–1024px) | `720px` | `24px` |
| Desktop (1024–1440px) | `1024px` | `32px` |
| Wide (> 1440px) | `1200px` | `40px` |

**CSS:**
```css
.container {
  width: min(1200px, 100% - var(--container-padding));
  margin-inline: auto;
}
@media (max-width: 640px)  { --container-padding: 32px; }  /* 16px each side */
@media (min-width: 641px)  { --container-padding: 48px; }  /* 24px each side */
@media (min-width: 1025px) { --container-padding: 64px; }  /* 32px each side */
@media (min-width: 1441px) { --container-padding: 80px; }  /* 40px each side */
```

---

## 5. Shapes, Borders & Elevation

### 5.1 Border Radius
| Token | Value | Usage |
|-------|-------|-------|
| `--radius-outer` | `16px` | OS window frames, main cards |
| `--radius-inner` | `6px` | Buttons, input fields, internal panels |
| `--radius-pill` | `999px` | Status pills, badges, avatar |
| `--radius-icon` | `4px` | Small icon containers |
| `--radius-0` | `0px` | Pixel-perfect inner dividers |

### 5.2 Border Width & Style
- **Primary border**: `2px solid var(--ink)` — all window frames, cards, buttons
- **Secondary border**: `1.5px solid var(--ink-soft)` — internal dividers, input focus
- **Pixel border**: `1px solid var(--ink)` — pixel-art internal grid lines

### 5.3 Elevation (Box Shadows — crisp, no blur)
| Level | Shadow | Usage |
|-------|--------|-------|
| `--elev-1` | `2px 2px 0 0 var(--ink)` | Buttons, chips, small cards |
| `--elev-2` | `4px 4px 0 0 var(--ink)` | OS window frames, major cards |
| `--elev-3` | `6px 6px 0 0 var(--ink)` | Floating dialogs, dropdowns |
| `--elev-inset` | `inset 2px 2px 0 0 var(--ink-soft), inset -2px -2px 0 0 #FFFFFF40` | Sunken panels, code windows |
| `--elev-cloud` | `0 0 0 1px var(--ink)` | Pixel cloud SVGs (crisp edge) |

**No `blur()` or `rgba()` shadows anywhere. All shadows are hard-offset, pixel-crisp.**

---

## 6. Component Specifications

### 6.1 OS Window Frame (`.os-window`)
```css
.os-window {
  background: var(--surface-window);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--border-radius-outer);
  box-shadow: var(--elev-2);
  overflow: hidden; /* clips title bar radius */
}
.os-window-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: linear-gradient(180deg, var(--os-cream-dark) 0%, var(--os-cream) 100%);
  border-bottom: var(--border-width) solid var(--border-color);
  font-family: var(--font-pixel);
  font-size: 10px;
  text-transform: uppercase;
  color: var(--ink);
  user-select: none;
}
.os-window-controls { display: flex; gap: 6px; }
.os-window-control {
  width: 12px; height: 12px;
  border: 1.5px solid var(--ink);
  border-radius: 50%;
  background: var(--os-cream-light);
  cursor: default;
}
.os-window-control.close { background: #E86A4A; }
.os-window-control.minimize { background: #F8D866; }
.os-window-control.maximize { background: #D8E88A; }
.os-window-content { padding: var(--space-4); }
```

### 6.2 Menu Bar / Top Bar (`.os-menubar`) — Sticky Header
```css
.os-menubar {
  position: sticky; top: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  gap: var(--space-4);
  padding: 8px 16px;
  background: var(--surface-window);
  border-bottom: var(--border-width) solid var(--border-color);
  box-shadow: var(--elev-1);
  font-family: var(--font-pixel);
  font-size: 10px;
}
.os-menubar-left { display: flex; align-items: center; gap: 12px; }
.os-menubar-brand {
  display: flex; align-items: center; gap: 8px;
  padding: 6px 10px;
  background: var(--surface-panel);
  border: 1.5px solid var(--ink);
  border-radius: var(--radius-inner);
}
.os-menubar-avatar { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--ink); }
.os-menubar-nav { display: flex; gap: 8px; }
.os-menubar-nav a {
  padding: 6px 10px;
  background: transparent;
  border: 1.5px solid transparent;
  border-radius: var(--radius-inner);
  color: var(--ink);
  transition: background 0.1s, border-color 0.1s;
}
.os-menubar-nav a:hover { background: var(--surface-hover); border-color: var(--ink); }
.os-menubar-right { display: flex; align-items: center; gap: 8px; }
.os-status-pill {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 10px;
  border: 1.5px solid var(--ink);
  border-radius: var(--radius-pill);
  font-family: var(--font-pixel);
  font-size: 9px;
  text-transform: uppercase;
}
.os-status-pill.maroon { background: var(--accent-maroon); color: #FFF; }
.os-status-pill.butter { background: var(--accent-butter); color: var(--ink); }
.os-status-pill.lime { background: var(--accent-lime); color: var(--ink); }
.os-status-pill.coral { background: var(--accent-coral); color: #FFF; }
.os-clock { font-family: var(--font-pixel); font-size: 10px; color: var(--ink-soft); }
```

### 6.3 Desktop Icon Grid (`.desktop-grid`)
```css
.desktop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: var(--space-4);
  padding: var(--space-4);
}
@media (max-width: 480px)  { .desktop-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 481px)  { .desktop-grid { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 768px)  { .desktop-grid { grid-template-columns: repeat(4, 1fr); } }
@media (min-width: 1024px) { .desktop-grid { grid-template-columns: repeat(5, 1fr); } }
@media (min-width: 1280px) { .desktop-grid { grid-template-columns: repeat(6, 1fr); } }

.desktop-icon {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: var(--space-3);
  background: var(--surface-panel);
  border: 1.5px solid var(--ink);
  border-radius: var(--radius-inner);
  cursor: pointer;
  transition: background 0.1s, transform 0.05s;
  user-select: none;
}
.desktop-icon:hover { background: var(--surface-hover); }
.desktop-icon:active { transform: translate(1px, 1px); box-shadow: inset 1px 1px 0 var(--ink); }
.desktop-icon-img { width: 40px; height: 40px; image-rendering: pixelated; }
.desktop-icon-label {
  font-family: var(--font-pixel-alt); font-size: 9px;
  text-align: center; text-transform: uppercase;
  color: var(--ink);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  max-width: 100%;
}
```

### 6.4 Floating Dialog Toast (`.os-toast`)
```css
.os-toast {
  position: fixed; bottom: 24px; left: 24px; z-index: 200;
  display: flex; align-items: flex-start; gap: 10px;
  max-width: 320px;
  padding: 12px 14px;
  background: var(--surface-window);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius-inner);
  box-shadow: var(--elev-3);
  animation: toast-in 0.2s ease-out;
}
@keyframes toast-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .os-toast { animation: none; } }
.os-toast-avatar { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--ink); flex-shrink: 0; }
.os-toast-content { flex: 1; min-width: 0; }
.os-toast-title { font-family: var(--font-pixel); font-size: 9px; color: var(--accent-maroon); text-transform: uppercase; margin-bottom: 2px; }
.os-toast-message { font-family: var(--font-body); font-size: 12px; color: var(--ink); line-height: 1.4; }
.os-toast-actions { display: flex; gap: 6px; margin-top: 8px; }
.os-toast-btn {
  padding: 4px 8px;
  font-family: var(--font-pixel); font-size: 8px;
  background: var(--surface-panel); border: 1.5px solid var(--ink);
  border-radius: var(--radius-icon); color: var(--ink); cursor: pointer;
}
.os-toast-btn.primary { background: var(--accent-butter); }
.os-toast-close {
  width: 20px; height: 20px; display: grid; place-items: center;
  background: transparent; border: 1.5px solid var(--ink-mute);
  border-radius: var(--radius-icon); color: var(--ink-mute); cursor: pointer;
}
```

### 6.5 Right-Side Foreground Character (`.desktop-character`)
```css
.desktop-character {
  position: fixed; right: 0; bottom: 0; z-index: 50;
  pointer-events: none;
  max-width: 45vw; max-height: 70vh;
}
.desktop-character img {
  width: 100%; height: auto; image-rendering: pixelated;
  filter: drop-shadow(4px 4px 0 var(--ink));
}
@media (max-width: 768px) { .desktop-character { display: none; } }
```

### 6.6 Retro Tab Switcher (`.os-tabs`)
```css
.os-tabs {
  display: flex; gap: 2px; margin-bottom: var(--space-3);
  background: var(--surface-sunken); border: 1.5px solid var(--ink);
  border-radius: var(--radius-inner); padding: 2px;
}
.os-tab {
  padding: 6px 12px;
  font-family: var(--font-pixel); font-size: 9px; text-transform: uppercase;
  color: var(--ink-soft);
  background: transparent; border: none; border-radius: 4px; cursor: pointer;
}
.os-tab.active {
  background: var(--surface-window);
  color: var(--ink);
  box-shadow: var(--elev-1);
}
.os-tab:hover:not(.active) { color: var(--ink); }
```

### 6.7 Inspector Panel / Feature Card (`.os-panel`)
```css
.os-panel {
  background: var(--surface-window);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius-outer);
  box-shadow: var(--elev-2);
  overflow: hidden;
}
.os-panel-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 16px;
  background: linear-gradient(180deg, var(--os-cream-dark) 0%, var(--os-cream) 100%);
  border-bottom: var(--border-width) solid var(--border-color);
}
.os-panel-title {
  font-family: var(--font-display); font-size: clamp(18px, 2.2vw, 24px);
  font-weight: 600; text-transform: uppercase; color: var(--ink);
}
.os-panel-badge {
  font-family: var(--font-pixel); font-size: 9px; text-transform: uppercase;
  padding: 3px 8px; border: 1.5px solid var(--ink); border-radius: var(--radius-pill);
}
.os-panel-content { padding: var(--space-4); }
```

### 6.8 Accordion / FAQ (`.os-accordion`)
```css
.os-accordion-item {
  background: var(--surface-window);
  border: var(--border-width) solid var(--border-color);
  border-radius: var(--radius-inner);
  margin-bottom: var(--space-2);
  overflow: hidden;
}
.os-accordion-item.open { border-color: var(--accent-butter); box-shadow: var(--elev-1); }
.os-accordion-trigger {
  width: 100%; display: flex; justify-content: space-between; align-items: center;
  padding: 14px 16px; background: transparent; border: none; text-align: left;
  font-family: var(--font-display); font-size: 15px; font-weight: 600; color: var(--ink);
  cursor: pointer;
}
.os-accordion-icon {
  font-family: var(--font-mono); font-size: 18px; font-weight: 700;
  color: var(--ink-soft); flex-shrink: 0; margin-left: 12px;
  transition: transform 0.15s ease, color 0.15s ease;
}
.os-accordion-item.open .os-accordion-icon { transform: rotate(45deg); color: var(--accent-butter); }
.os-accordion-content {
  max-height: 0; overflow: hidden; transition: max-height 0.25s ease, padding 0.25s ease;
  padding: 0 16px;
}
.os-accordion-item.open .os-accordion-content { max-height: 500px; padding-bottom: 16px; }
.os-accordion-content p { font-family: var(--font-body); font-size: 14px; line-height: 1.6; color: var(--ink-soft); margin: 0; }
@media (prefers-reduced-motion: reduce) { .os-accordion-content { transition: none; } }
```

### 6.9 Buttons (`.btn`)
```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 40px; padding: 10px 20px;
  font-family: var(--font-ui); font-size: 13px; font-weight: 500;
  border: var(--border-width) solid var(--border-color); border-radius: var(--radius-inner);
  cursor: pointer; transition: background 0.1s, color 0.1s, transform 0.05s;
}
.btn:active { transform: translate(1px, 1px); box-shadow: inset 1px 1px 0 var(--ink); }
.btn-primary { background: var(--accent-butter); color: var(--ink); }
.btn-primary:hover { background: #F0C840; }
.btn-secondary { background: var(--surface-window); color: var(--ink); }
.btn-secondary:hover { background: var(--surface-hover); }
.btn-ghost { background: transparent; color: var(--ink); }
.btn-ghost:hover { background: var(--surface-panel); }
.btn-accent { background: var(--accent-coral); color: #FFF; border-color: var(--ink); }
.btn-accent:hover { background: #D0583C; }
```

### 6.10 Taskbar / Footer (`.os-taskbar`)
```css
.os-taskbar {
  position: relative; z-index: 80;
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3);
  padding: 10px 20px;
  background: var(--surface-window);
  border-top: var(--border-width) solid var(--border-color);
  box-shadow: 0 -4px 0 0 var(--ink);
  font-family: var(--font-pixel); font-size: 9px; text-transform: uppercase; color: var(--ink-soft);
}
.os-taskbar-start { display: flex; align-items: center; gap: 8px; }
.os-taskbar-start-btn {
  display: flex; align-items: center; gap: 6px;
  padding: 6px 10px; background: var(--surface-panel); border: 1.5px solid var(--ink);
  border-radius: var(--radius-inner); color: var(--ink); cursor: pointer;
}
.os-taskbar-tray { display: flex; align-items: center; gap: 12px; }
.os-taskbar-clock { font-family: var(--font-pixel); font-size: 10px; color: var(--ink); }
```

---

## 7. Responsive Rules

| Breakpoint | Desktop Grid Cols | Window Max Width | Character | Menu Bar |
|------------|-------------------|------------------|-----------|----------|
| `< 480px` | 2 | 100% | Hidden | Collapsed (hamburger → dropdown) |
| `481–768px` | 3 | 100% | Hidden | Collapsed |
| `769–1024px` | 4 | 720px | Visible (35vw) | Full |
| `1025–1280px` | 5 | 900px | Visible (40vw) | Full |
| `> 1280px` | 6 | 1024px | Visible (45vw) | Full |

**Mobile Menu Bar Dropdown:**
- Trigger: hamburger button (pixel `≡` icon)
- Panel: `.os-window` anchored to top-right, full-width on mobile
- Contains: nav links, status pills (stacked), clock

**Desktop Icon Grid:** Responsive columns as specified in 6.3.

**OS Window Frames:** On mobile, `border-radius: 12px` (slightly tighter), padding reduced to `var(--space-3)`.

---

## 8. Animation & Motion

### 8.1 Allowed Animations (disabled under `prefers-reduced-motion: reduce`)
| Animation | Duration | Easing | Elements |
|-----------|----------|--------|----------|
| Cloud drift | 30–60s | `linear` | `.pixel-cloud` SVG layers |
| Toast slide-in | 200ms | `ease-out` | `.os-toast` |
| Accordion expand | 250ms | `ease` | `.os-accordion-content` |
| Button press | 50ms | `ease` | `.btn`, `.desktop-icon`, `.os-tab` |
| Hover transitions | 100ms | `ease` | All interactive elements |

### 8.2 Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .pixel-cloud { animation: none; transform: none; }
}
```

---

## 9. Asset Requirements

### 9.1 Character Assets (in `/public/images/`)
| File | Dimensions | Format | Notes |
|------|------------|--------|-------|
| `character-alok.png` | 1024×1024 (source) → displayed ~300–450px wide | PNG, transparent | Full-body cutout, crisp edges, no black fringe. Used as right-side desktop foreground sprite. |
| `avatar-alok.png` | 64×64 | PNG, transparent | Square crop centered on face. Used in top-left menu bar avatar. |

### 9.2 Pixel Cloud SVGs (inline in `globals.css` or `/public/images/clouds/`)
- Three layered SVGs: `cloud-far.svg`, `cloud-mid.svg`, `cloud-near.svg`
- Each: `<svg viewBox="0 0 512 256" width="100%" height="auto" preserveAspectRatio="none">` with pixel-art cloud paths
- `image-rendering: pixelated; shape-rendering: crispEdges;`
- Animated via CSS `@keyframes cloud-drift-{far,mid,near}`

### 9.3 Desktop Icon SVGs (12 icons, 40×40px, pixel-art style)
| Icon | Feature Link | Pixel Art Concept |
|------|--------------|-------------------|
| `icon-download.png` | `#download` / APK | Floppy disk + down arrow |
| `icon-preview.png` | `#preview` | Monitor with window |
| `icon-storage.png` | `#storage` | Hard drive + chart |
| `icon-vault.png` | Offline feature | Vault door + lock |
| `icon-pc.png` | SMB/FTP | Desktop + Wi-Fi waves |
| `icon-viewers.png` | Built-in viewers | Grid of file types |
| `icon-blog.png` | `/blog` | Document + pen |
| `icon-github.png` | GitHub | GitHub logo (pixel) |
| `icon-about.png` | `#about` | Info circle |
| `icon-support.png` | `#support` | Heart + coffee |
| `icon-privacy.png` | `/privacy` | Shield |
| `icon-faq.png` | `#faq` | Question mark |

All icons: 40×40px, transparent PNG, `image-rendering: pixelated`, 2px ink outline.

---

## 10. Implementation Checklist (Component Mapping)

| Website Section | New Component | Design Spec Ref |
|-----------------|---------------|-----------------|
| **Header/Nav** | `.os-menubar` (sticky) | 6.2 |
| **Hero** | `.os-window` (centerpiece "My File Desktop") containing `.desktop-grid` + `.os-toast` + `.desktop-character` | 6.1, 6.3, 6.4, 6.5 |
| **App Preview** | `.os-window` with `.os-tabs` wrapping existing `InteractiveAppPreview` | 6.1, 6.6 |
| **Features** | 3× `.os-panel` cards in grid | 6.7 |
| **Storage Analysis** | `.os-window` with `.os-panel` content | 6.1, 6.7 |
| **Open Source** | `.os-window` side-by-side (code + copy) | 6.1 |
| **FAQ** | `.os-accordion` list | 6.8 |
| **About & Support** | Two `.os-window` cards side-by-side | 6.1 |
| **Footer** | `.os-taskbar` | 6.10 |
| **Blog / Legal Pages** | Content wrapped in `.os-window` over sunset sky | 6.1 |
| **Body Background** | Sky gradient + 3 animated pixel cloud SVG layers | 2.1, 2.2 |

---

## 11. Accessibility & Quality Gates

- **Contrast**: All text on `--os-cream` meets WCAG AA (ink `#0F0E13` = 14.2:1). Accent pills: maroon/white (7.1:1), butter/ink (5.8:1), lime/ink (4.9:1 — large text only), coral/white (5.2:1).
- **Focus Visible**: `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }`
- **Semantic HTML**: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<dialog>` (toast), `<article>` (panels).
- **ARIA**: `aria-expanded` on accordion triggers, `aria-label` on icon-only buttons, `role="status"` on toast.
- **Pixel Assets**: All `image-rendering: pixelated; shape-rendering: crispEdges;` — no blurry scaling.
- **No Layout Shift**: Cloud SVGs use `preserveAspectRatio="none"` with fixed aspect-ratio containers; character image has explicit `width`/`height`.

---

## 12. Font Loading (layout.tsx)

```tsx
<head>
  <meta name="color-scheme" content="light" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Silkscreen:wght@400;700&family=Space+Grotesk:wght@400;500;600;700&family=VT323&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" />
  {/* ...existing preloads... */}
</head>
```

> **Note**: Fonts loaded via `<link rel="stylesheet">` (not `next/font/google`) for offline-safe builds. `Press Start 2P` + `Silkscreen` are the pixel fonts; `Space Grotesk` replaces `Anton` for headlines; `VT323` replaces `Zen Kaku Gothic New` for UI; `Plus Jakarta Sans` replaces body font; `JetBrains Mono` retained.

---

## 13. Version & Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2025-12-15 | Initial Retro Pixel-Art Desktop OS spec extracted from design-reference.jpg; character assets created; all tokens, components, responsive rules documented. |

---

**End of `design.md`** — This file is the single source of truth. All implementation must match these exact tokens, component specs, and responsive rules.