<div align="center">

<img src="docs/icon.png" width="108" height="108" alt="VoxTap">

# VoxTap

**by w3ritt**

Fast, private, 100% offline Push-to-Talk voice typing for Windows — **hold a mouse side button (`Mouse 4` / `Mouse 5`) or hotkey, speak, and clean punctuated text is typed straight into any app**.

**English** · [Русский](README.ru.md) · [简体中文](README.zh.md) · [Español](README.es.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-2ea44f?style=flat-square)](LICENSE)
[![Telemetry](https://img.shields.io/badge/telemetry-zero-111111?style=flat-square)](#features)
[![Stack](https://img.shields.io/badge/stack-Rust%20%2B%20Tauri%20v2-38bdf8?style=flat-square)](#installation)

<br>

<img src="docs/tour.gif" width="880" alt="VoxTap preview">

</div>

---

## Features

- **Native Mouse Side-Button Push-to-Talk:** Bind **`Mouse 4`**, **`Mouse 5`**, **`Mouse 3`**, or any keyboard shortcut directly in Settings — hold to record, release to type into any active window (Telegram, browser, games, IDE).
- **100% Offline & Private:** Speech recognition runs locally on your PC via native `transcribe-cpp` (GGUF/ggml) — zero cloud required, zero telemetry, 0% CPU when idle.
- **Automatic Punctuation & Cleanup:** Built-in Whisper, NVIDIA Parakeet v3, Qwen3-ASR and Cohere models add periods, commas, and capitalization automatically, with optional LLM post-processing for dashes and phrasing polish.
- **Smart Memory Management:** Auto-unloads the model from RAM after idle timeout, so background footprint stays minimal.
- **System-Wide Injection:** Instant clipboard-safe paste into any app, custom vocabulary, transcription history, and floating live waveform overlay.

## Installation

1. Download **`VoxTap-Setup.exe`** (or Portable ZIP) from [Releases](https://github.com/absolutso2new-collab/VoxTap/releases/latest).
2. Run the installer and launch **VoxTap**.
3. Pick a speech model (recommended for RU + EN: **Parakeet TDT 0.6B v3** or **Whisper Medium / Large Turbo**).
4. In **General → Shortcut**, click the binding box and press your **side mouse button (`Mouse 4` / `Mouse 5`)** or any key.

## Build from Source

```bash
bun install
bun run tauri build
```

## License

MIT © w3ritt
