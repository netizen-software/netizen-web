# Netizen Web

Netizen Web is a minimal web browser for Linux built with TypeScript and Electron.

<img width="572" alt="Screenshot From 2026-12-08 05-52-48" src="https://github.com/user-attachments/assets/6f23cd01-6773-4ff7-a357-3a8115a38f85" />

## Features

- Navigate to URLs or search queries from the address bar.
- Move backward and forward through page history.
- Use a dark material interface with Electron-style controls.

## Requirements

- **Arch Linux:** `base-devel`, `git`, `nodejs`, `npm`, `fuse2`.
- **Ubuntu:** `build-essential`, `git`, `nodejs`, `npm`, `libfuse2`.
- **Fedora:** `gcc-c++`, `make`, `git`, `nodejs`, `npm`, `fuse`, `fuse-libs`.

## Building

```sh
npm install && npm run build
```

## Running

```sh
./build/Netizen-Web-0.1.0.AppImage
```
