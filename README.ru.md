<div align="center">

<img src="docs/icon.png" width="108" height="108" alt="VoxTap">

# VoxTap

**by w3ritt**

Быстрый, приватный и 100% офлайн голосовой ввод текста (Push-to-Talk) для Windows — **зажал боковую кнопку мыши (`Mouse 4` / `Mouse 5`) или клавишу, продиктовал, отпустил — грамотный текст с точками, запятыми и тире сам вставился в любое окно**.

[English](README.md) · **Русский** · [简体中文](README.zh.md) · [Español](README.es.md)

[![License: MIT](https://img.shields.io/badge/лицензия-MIT-2ea44f?style=flat-square)](LICENSE)
[![Telemetry](https://img.shields.io/badge/телеметрия-0%25-111111?style=flat-square)](#возможности)
[![Stack](https://img.shields.io/badge/стек-Rust%20%2B%20Tauri%20v2-38bdf8?style=flat-square)](#установка)

<br>

<img src="docs/tour.gif" width="880" alt="VoxTap preview">

</div>

---

## Возможности

- **Нативный бинд на боковую кнопку мыши:** назначай **`Mouse 4`**, **`Mouse 5`**, **`Mouse 3`** или любую клавишу прямо в настройках — зажал, сказал, отпустил, текст вставился в чат, Telegram, браузер, игру или IDE.
- **100% офлайн и 0% нагрузки в простое:** локальный движок `transcribe-cpp` (GGUF/ggml) — без облака, без подписок и с нулевой телеметрией.
- **Автопунктуация:** модели **Parakeet TDT v3**, **Whisper Medium / Large Turbo**, **Qwen3-ASR** автоматически ставят точки, запятые и заглавные буквы; есть опциональная ИИ-постобработка для тире и чистки слов-паразитов.
- **Экономия ОЗУ:** автоматическая выгрузка модели из памяти при простое.
- **Удобство из коробки:** компактный оверлей с волной голоса, история расшифровок, свой словарь терминов и автозапуск с Windows.

## Установка

1. Скачай **`VoxTap-Setup.exe`** (или Portable ZIP) из раздела [Releases](https://github.com/absolutso2new-collab/VoxTap/releases/latest).
2. Установи и запусти **VoxTap**.
3. Скачай модель прямо в приложении (для русского + английского лучше всего **Parakeet TDT 0.6B v3** или **Whisper Medium / Large v3 Turbo**).
4. В **Настройки → Горячая клавиша** нажми на поле и кликни **боковой кнопкой мыши (`Mouse 4` / `Mouse 5`)**.

## Сборка из исходников

```bash
bun install
bun run tauri build
```

## Лицензия

MIT © w3ritt
