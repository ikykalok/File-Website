---
version: alpha
name: My File — Notype Editorial
description: A warm, typewriter-inspired editorial design system with theatrical typography, earthy paper neutrals, Fjord Green accents, and a handcrafted retro-digital feel.
colors:
  primary: "#034f46"
  secondary: "#162f2b"
  tertiary: "#7c7c74"
  neutral: "#efeadf"
  surface: "#ffffff"
  on-surface: "#2a2825"
  background: "#efeadf"
  text: "#2a2825"
  error: "#a94442"
typography:
  headline-display:
    fontFamily: "Courier Prime"
    fontSize: "80px"
    fontWeight: 700
    lineHeight: "96px"
    letterSpacing: "0px"
  headline-lg:
    fontFamily: "Special Elite"
    fontSize: "53px"
    fontWeight: 400
    lineHeight: "80px"
    letterSpacing: "-0.02em"
  headline-md:
    fontFamily: "Special Elite"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: "44px"
    letterSpacing: "-0.02em"
  headline-sm:
    fontFamily: "Courier Prime"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: "32px"
    letterSpacing: "0px"
  body-lg:
    fontFamily: "Courier Prime"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "28px"
    letterSpacing: "0px"
  body-md:
    fontFamily: "Courier Prime"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: "23.25px"
    letterSpacing: "0px"
  body-sm:
    fontFamily: "Courier Prime"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0px"
  label-lg:
    fontFamily: "Courier Prime"
    fontSize: "14.5px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Courier Prime"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "18px"
    letterSpacing: "0px"
  label-sm:
    fontFamily: "Courier Prime"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0px"
rounded:
  none: "0px"
  sm: "4px"
  md: "8px"
  lg: "20px"
  xl: "48px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "14px"
  md: "22px"
  lg: "40px"
  xl: "120px"
---

# My File — Notype Editorial Design System

## Colors
- **Primary (`#034f46`)**: Fjord Green for signature accents, hero wordmark, links, top GitHub star bar, and active highlights.
- **Secondary (`#162f2b`)**: Lacquer Green for deeper tonal contrast and hover states.
- **Tertiary (`#7c7c74`)**: Attitude Grey for hairline strokes, blueprint drafting lines, and secondary metadata.
- **Neutral / Background (`#efeadf`)**: Ivory Mist unified warm paper canvas with subtle 2–3% fine paper grain.
- **Surface (`#ffffff`)**: Pure White for pinned paper cards, inputs, and reading sheets.
- **On-surface / Text (`#2a2825`)**: Charcoal for primary copy, dark pill buttons, and UI controls.
- **Error (`#a94442`)**: Restrained vintage crimson for error/validation states only.

## Typography
- **Courier Prime** (`400`, `700`, italic `400`): Body copy, buttons, navigation, labels, and hero wordmark framing.
- **Special Elite** (`400`): Stamped typewriter display headlines (`headline-lg`, `headline-md`).

## Shapes & Elevation
- Pill buttons & tags: `rounded-full` (`9999px`)
- Cards & floating navbar: `rounded-[20px]` (`20px`) with `1px solid rgba(124, 124, 116, 0.28)` hairline border
- Inputs: `rounded-[8px]` (`8px`)
- Underlined tertiary links: `rounded-none` (`0px`)
- Zero heavy drop shadows, zero glassmorphism, zero neon/glossy gradients.
