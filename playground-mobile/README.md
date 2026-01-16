# Web Playground – Design System

This project is a **minimal React Native (Expo) example** that consumes the Design System and demonstrates:

- Usage of the `Text` component  
- Integration with `ThemeProvider`  
- Light / Dark mode support  
- Usage of spacing and color tokens  

It serves as a proof of concept of how the Design System can be used in a web application.

---

## Requirements

- Node.js 18+ (recommended)  
- Yarn  
- Expo CLI  
- One of the following:
  - iOS Simulator (Mac)
  - Android Studio Emulator
  - Expo Go app on a physical device

---

## Running the project

From this folder, run:

```bash
yarn install
yarn expo start
```

## Design System dependency

This project consumes the local Design System package via:

```bash
"design-system-challenge": "file:../design-system"
```

The Design System repository already includes the built dist/ folder, so no linking is required.

If you make changes to the Design System source, rebuild it with:

```bash
cd ../design-system
yarn build
```

Then restart this project.

## Screenshots

### Light mode

![alt text](image-1.png)

### Dark mode
![alt text](image.png)
