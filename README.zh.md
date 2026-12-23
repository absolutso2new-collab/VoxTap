<div align="center">

<img src="docs/icon.png" width="108" height="108" alt="VoxTap">

# VoxTap

**by w3ritt**

快速、私密、100% 离线的 Windows 语音输入工具 — **按住鼠标侧键（`Mouse 4` / `Mouse 5`）或快捷键说话，松开即可自动带标点输入到任意窗口**。

[English](README.md) · [Русский](README.ru.md) · **简体中文** · [Español](README.es.md)

<br>

<img src="docs/tour.gif" width="880" alt="VoxTap preview">

</div>

---

## 核心功能

- **原生鼠标侧键按键说话 (Push-to-Talk)：** 直接在设置中绑定 `Mouse 4`、`Mouse 5`、`Mouse 3` 或任意快捷键。
- **100% 离线与零遥测：** 基于 Rust + Tauri v2 与本地 `transcribe-cpp` 引擎，无需云端，空闲时 CPU 占用 0%。
- **自动标点与润色：** 内置 Whisper、NVIDIA Parakeet v3、Qwen3-ASR 等模型，自动添加标点，并支持可选 LLM 后处理。

## 安装

前往 [Releases](https://github.com/absolutso2new-collab/VoxTap/releases/latest) 下载 `VoxTap-Setup.exe` 安装运行即可。
