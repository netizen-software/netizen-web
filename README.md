# Netizen Web

## Short summary

Netizen Web is a minimal web browser for Linux built with TypeScript and Electron.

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
