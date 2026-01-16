# Cross-platform Design System Challenge

This repository contains a **foundational Design System** built to support both **React (Web)** and **React Native (Mobile)** applications, along with two minimal playground apps that demonstrate its usage.

The main goal of this project is to showcase **architecture, scalability, and theming capabilities**, with a proof of concept focused on **typography components** and **Dark Mode support**.

---

## What’s inside

```
root/
├─ design-system/        # Design System package (core of the challenge)
├─ playground-web/       # React web example app
├─ playground-mobile/    # React Native (Expo) example app
└─ README.md             # You are here
```

### 1. Design System (`/design-system`)
- Shared design tokens
- Typed theme system
- Light & Dark themes
- ThemeProvider + useTheme hook
- Cross-platform Text component
- Web and Native entry points
- NPM-ready package structure

See `/design-system/README.md` for full technical details.

---

### 2. Web Playground (`/playground-web`)
Minimal React app demonstrating:

- Typography variants
- Token usage
- ThemeProvider integration
- Light / Dark mode switching

See `/playground-web/README.md` to run it.

---

### 3. Mobile Playground (`/playground-mobile`)
Minimal Expo app demonstrating:

- Same Design System package
- Native Text implementation
- Shared theme and tokens
- System-based Dark Mode support

See `/playground-mobile/README.md` to run it.

---

## Quick start

### Design System

```bash
cd design-system
yarn install
yarn build
```

---

### Web

```bash
cd playground-web
yarn install
yarn start
```

---

### Mobile

```bash
cd playground-mobile
yarn install
yarn expo start
```
---

## Features demonstrated

- Cross-platform architecture
- Theme-driven design
- Dark / Light mode
- Strong typing
- Token-based styling
- Shared component logic
- Platform-specific rendering

---

## Architectural focus

This challenge prioritizes:

- Long-term scalability
- Separation of concerns
- Developer experience
- Maintainability
- Clear public APIs

Rather than visual completeness.

---

## 👤 Author

Diego Plaza
