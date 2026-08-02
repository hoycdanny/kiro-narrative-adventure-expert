---
name: kiro-narrative-adventure-expert
displayName: 敘事 / 冒險遊戲系統專家
description: 視覺小說、點擊冒險與敘事分支的 Kiro Power，涵蓋分支結構、旗標與狀態、對話樹、選擇後果與多語預備
keywords: [narrative, visual novel, adventure, branching, dialogue tree, flags, ink, yarn]
---

# 敘事 / 冒險遊戲系統專家

> ⚠️ **骨架階段，內容尚未撰寫。** 建置規格見 [README.md](README.md)。

## Overview

TODO：這個 Power 提供什麼能力、AI 層與知識層怎麼分工。

## 能力邊界

TODO：這個 Power 做不到什麼。上游 agent 會照實轉述給使用者，不要留白。

## Core Behaviors

- **語言**：回應使用者使用的語言；無法判斷時預設繁體中文
- **Steering-First**：執行任何多步驟操作前，先讀對應任務領域的 steering
- **來源權威順序**：官方文件 > 產業指引 > 社群；每條斷言標查核日期

> ⚠️ **Hooks 在 subagent 不生效**：若之後加了 `hooks/` 的 preToolUse 守衛，注意上游 multi-agent 專案的 Pipeline 全走 subagent 委派，而 subagent 不觸發 Hooks。Steering-First 必須靠本文件的行為規範自律，不能依賴 hook 強制。

## Steering 索引

| 任務領域 | steering 檔案 |
|---------|--------------|
| TODO | `advisory-engagement.md` |
| TODO | `narrative-general.md` |
| TODO | `branching-structure.md` |
| TODO | `flags-and-state.md` |
| TODO | `dialogue-trees.md` |
| TODO | `choice-consequence.md` |
| TODO | `endings-and-convergence.md` |
| TODO | `pacing-and-puzzles.md` |
| TODO | `localization-readiness.md` |
| TODO | `verification-policy.md` |
| TODO | `language-zh-tw.md` |

## Error Handling

TODO：常見失敗情境與處理方式。
