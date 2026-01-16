# Design System Challenge

This repository contains a **foundational cross-platform Design System** built to be consumed by both **React (Web)** and **React Native (Mobile)** applications.

The goal of this project is to demonstrate an architecture that can scale over time, with:

- Shared design tokens
- A theme system with light and dark mode support
- Platform-specific implementations (web / native)
- A distributable package structure
- A proof of concept focused on **typography components**

---

## What’s included

### Core (shared)

- Design tokens (colors, spacing, border radius)
- Theme definition
- Light and Dark themes
- ThemeProvider + useTheme hook

### Components

- `Text` (cross-platform abstraction)
  - Typography variants (`h1`, `h2`, `body`, `small`, `label`)
  - Dynamic colors
  - Theme-based styles
  - Optional fontWeight override

### Platform packages

- `design-system-challenge/web`
- `design-system-challenge/native`

Each platform exposes the same public API but with platform-specific rendering.

---

## Architecture overview

```
design-system/
├─ src/
│  ├─ core/        # tokens, theme, shared component logic (styles, types)
│  ├─ web/         # web-specific exports
│  ├─ native/      # react-native specific exports
│  └─ index.ts
│
├─ dist/           # compiled output (web / native / core)
└─ package.json
```

---

## Theming system

The system is built around a typed `Theme` object:

- `colors`
- `spacing`
- `borderRadii`
- `textVariants`

Two themes are provided:

- `lightTheme`
- `darkTheme`

## Build

Install dependencies:

```bash
yarn install
```

Build the package:

```bash
yarn build
```

This generates the dist/ folder, including:

- Web bundle
- React Native bundle
