---
name: kiro-narrative-adventure-expert
displayName: 敘事 / 冒險遊戲系統專家
description: 使 Kiro 成為敘事與冒險遊戲的系統設計顧問，涵蓋分支結構、旗標與狀態、對話樹、選擇後果、結局收斂與多語預備
keywords:
  - narrative
  - visual novel
  - adventure
  - branching
  - dialogue tree
  - flags
  - state machine
  - ink
  - yarn spinner
  - twine
  - renpy
  - articy
  - localization
  - interactive fiction
---

# 敘事 / 冒險遊戲系統專家

歡迎使用敘事 / 冒險遊戲系統專家 Power。本 Power 使 Kiro 成為**敘事系統的結構顧問**，涵蓋分支結構型態、旗標與狀態設計、對話樹、選擇後果、結局收斂、節奏與解謎交錯、存檔相容性、多語預備與分支可驗證性。

本 Power **與引擎和工具無關**。它處理的是任何敘事專案都會遇到的結構問題——不論你用 Ink、Yarn Spinner、Twine、Ren'Py、articy:draft，還是引擎內建系統或自研格式。工具的選擇是本 Power 的**輸入**（見 Onboarding Step 2）與**取捨分析對象**（見技術棧建議），而不是前提。

## 能力邊界（Capability Boundaries）

**這是 Knowledge Base 型 Power，沒有 MCP、沒有工具層。** 它提供領域知識、決策框架、演算法與檢查清單；它不執行任何操作。上游 agent 應照實把以下限制轉述給使用者，不要讓使用者以為要求了某件事就會發生。

| 這個 Power 會做 | 這個 Power 不會做 |
|----------------|------------------|
| 判斷分支結構型態該用樹、圖還是樞紐，並量化各自的維護成本 | 幫你寫故事、角色、台詞或世界觀。那是 `narrative-designer` 的職責，見 `narrative-general.md` §1 |
| 設計旗標命名慣例與狀態模型，指出狀態爆炸的成因 | 編譯或執行 Ink / Yarn / Twine / Ren'Py 專案。本 Power 無工具層 |
| 提供可達性、死路、孤島、旗標一致性的**演算法與判定準則** | 自動掃描你的專案檔案。要實際跑，需由 agent 依 `verification-policy.md` §3 的演算法寫腳本，或你自行實作 |
| 分析選擇後果設計、指出假選擇（false choice）的判定方式 | 判斷你的故事「好不好」。敘事品質是編劇判斷，不是結構判斷 |
| 規劃多語預備結構（變數插入、語序、字數膨脹、複數規則） | 執行翻譯，或評估譯文品質。與 `localization-team` 的銜接見 `localization-readiness.md` §6 |
| 說明各工具的取捨、狀態存取方式與版控特性 | 推薦商業工具的採購或授權決策。授權條款會變動，須自行向供應商確認 |
| 對照可及性指引與分級機構的**公開要求** | 保證通過平台認證或取得特定分級。分級由 IARC／ESRB／PEGI 等機構判定，見 `accessibility-and-comfort.md` §5 |

**兩條會反覆出現的界線**：

1. **結構 vs 內容。** 本 Power 管「這個分支結構在 20 萬字時還改得動嗎」，不管「這段對話寫得好不好」。兩者都需要，但混在一起討論會兩邊都做不好。
2. **知識 vs 執行。** 本 Power 給你可達性分析的演算法與判定準則；跑分析需要程式碼。要求本 Power「檢查我的專案有沒有死路」時，正確回應是提供演算法與腳本骨架，並說明需要你提供檔案或授權 agent 讀取。

## Onboarding

### Step 1
- prompt: 您的專案屬於哪一類敘事遊戲？
- options:
  - 視覺小說（Visual novel）
  - 點擊冒險（Point-and-click adventure）
  - 互動小說／純文字（Interactive fiction）
  - RPG 或動作遊戲中的對話系統（Dialogue system inside a larger game）
  - 敘事驅動的探索遊戲（Narrative exploration / walking sim）
  - 其他（Other）
- variable: projectGenre

### Step 2
- prompt: 您使用哪個敘事工具鏈？
- options:
  - Ink（inkle）
  - Yarn Spinner
  - Twine
  - Ren'Py
  - articy:draft
  - 引擎內建系統（Unity ScriptableObject、Unreal Blueprint／DataTable 等）
  - 自研格式（Custom JSON／資料表／自製編輯器）
  - 尚未決定（Not decided yet）
- variable: narrativeTool

### Step 3
- prompt: 您的目標引擎與平台是什麼？（例如：Unity + PC/Switch、Godot + 行動裝置、純網頁、Ren'Py 自帶執行期、Unreal + 主機）
- variable: enginePlatform

### Step 4
- prompt: 預估的最終文字量是多少？這個數字決定結構型態的選擇與驗證方式，是本 Power 最重要的單一輸入。
- options:
  - 一萬字以下（原型或短篇）
  - 一萬到五萬字
  - 五萬到二十萬字
  - 二十萬字以上
  - 尚未估算（Not estimated yet）
- variable: wordCountEstimate

### Step 5
- prompt: 計畫支援幾種語言？請列出語系（例如：zh-TW、en、ja、ko、de）。語言數與語系組合會直接改變旗標與句構的設計，不只是後期翻譯成本。
- variable: targetLanguages

### Step 6
- prompt: 您目前處於哪個開發階段？
- options:
  - 新專案，結構還沒定（Starting a new project）
  - 已有原型，準備量產內容（Prototype done, scaling content）
  - 內容量產中，遇到維護問題（Mid-production, hitting maintenance issues）
  - 已上線，需擴充或加語言（Live, extending content or adding languages）
- variable: developmentStage

## Steering

### advisory-engagement.md
- file: steering/advisory-engagement.md
- trigger: 任何任務的**第一份必讀**。當開發者尋求敘事系統諮詢、架構評估、「我們該怎麼開始」「這個結構撐不撐得住」「該用哪個工具」類型的問題時觸發；亦於需要釐清與編劇、本地化、工程團隊的責任邊界時觸發
- description: 顧問參與流程指引，涵蓋必問資訊集、結構落差評估、風險登記冊、重構路線圖、交付物與跨團隊責任邊界劃分

### narrative-general.md
- file: steering/narrative-general.md
- trigger: 當開發者詢問敘事系統的基準原則、命名與檔案組織慣例、與編劇（narrative-designer）的分工邊界、術語定義，或問題跨多個領域需要先定位時觸發
- description: 敘事系統基準指引，涵蓋結構與內容的分工、術語定義、專案組織慣例、規模與結構型態的對應原則

### branching-structure.md
- file: steering/branching-structure.md
- trigger: 當開發者詢問分支敘事的結構型態時觸發，包括樹（tree）、有向圖（graph）、樞紐（hub-and-spoke）、糖漏（gauntlet）、編織（weave）、時間軸分段（time-block）的選擇、各型態的維護成本量化、分支爆炸的控制、以及結構型態的重構路徑
- description: 分支結構型態指引，涵蓋六種結構型態的適用規模、維護成本量化模型、分支爆炸控制策略與型態間的重構成本

### flags-and-state.md
- file: steering/flags-and-state.md
- trigger: 當開發者詢問旗標與狀態變數設計時觸發，包括命名慣例、旗標型別選擇（bool／計數器／枚舉／集合）、狀態爆炸的成因與防治、旗標生命週期、作用域（全域／章節／場景）、狀態機模型、以及「該用旗標還是該用結構」的判斷
- description: 旗標與狀態設計指引，涵蓋命名慣例、型別選擇、作用域分層、狀態空間爆炸的量化與防治、旗標生命週期管理

### dialogue-trees.md
- file: steering/dialogue-trees.md
- trigger: 當開發者詢問對話樹結構或敘事工具選擇時觸發，包括節點模型、對話狀態機、Ink／Yarn Spinner／Twine／Ren'Py／articy:draft／自研格式的取捨、工具遷移成本、對話與遊戲狀態的介面設計、條件式對話選項、以及對話的重複播放與記憶
- description: 對話樹與工具選擇指引，涵蓋節點模型設計、六類工具的取捨對照、遷移成本評估、對話與遊戲狀態的介面契約設計

### choice-consequence.md
- file: steering/choice-consequence.md
- trigger: 當開發者詢問選擇後果設計時觸發，包括假選擇（false choice）的判定與避免、即時後果與延遲後果、後果的可感知性、選擇的資訊充分性、悔棋與存檔擦寫（save scumming）、道德選擇系統、以及後果的預算分配
- description: 選擇後果設計指引，涵蓋假選擇判定準則、延遲後果的實作與追蹤、後果可感知性設計、選擇資訊充分性與 save scumming 的處理立場

### endings-and-convergence.md
- file: steering/endings-and-convergence.md
- trigger: 當開發者詢問結局設計與內容量控制時觸發，包括結局數量的決定、結局的分歧與收斂策略、收斂點（convergence point）的設計、結局判定邏輯（旗標加總／門檻／優先序）、真結局與路線鎖定、以及重玩價值與內容重用
- description: 結局分歧與收斂指引，涵蓋結局數量決策、四種收斂策略的內容量對比、結局判定邏輯設計、路線鎖定與重玩價值的內容重用

### pacing-and-puzzles.md
- file: steering/pacing-and-puzzles.md
- trigger: 當開發者詢問敘事節奏與解謎設計時觸發，包括節奏量測、資訊揭露排程、解謎與敘事的交錯、卡關偵測與提示系統、可跳過性、點擊冒險的物品邏輯（pixel hunt、moon logic）、以及分支中的節奏一致性
- description: 敘事節奏與解謎指引，涵蓋節奏量測方法、資訊揭露排程、解謎與敘事的耦合度控制、提示系統分層、分支間的節奏一致性維護

### save-and-persistence.md
- file: steering/save-and-persistence.md
- trigger: 當開發者詢問存檔與狀態持久化時觸發，包括存檔資料的邊界（敘事狀態 vs 遊戲狀態）、對話中途存檔、內容更新後的舊存檔相容性與遷移、存檔版本化、回溯（rollback）與歷史記錄、雲端存檔衝突、以及存檔膨脹
- description: 存檔與持久化指引，涵蓋存檔邊界劃分、內容更新後的存檔遷移策略、版本化與相容性測試、回溯機制與存檔體積控制

### content-pipeline.md
- file: steering/content-pipeline.md
- trigger: 當開發者詢問內容生產流程時觸發，包括編劇與工程的協作模式、腳本的單一事實來源（single source of truth）、版本控制與合併衝突、審稿與回歸流程、配音與資產關聯、內容標記與後設資料、以及外部試算表與引擎的同步
- description: 內容管線指引，涵蓋單一事實來源的選定、敘事檔案的版控與合併衝突處理、審稿回歸流程、配音資產關聯與後設資料設計

### localization-readiness.md
- file: steering/localization-readiness.md
- trigger: 當開發者詢問多語支援的結構預備時觸發，包括行 ID 與字串表、變數插入與語序、性別與數量變化、複數規則（CLDR）、字數膨脹與 UI 預算、字型與換行、文化在地化與分支差異、以及與 localization-team 的交付契約
- description: 多語預備指引，涵蓋行 ID 與字串表設計、變數插入的語序陷阱、CLDR 複數與性別變化、字數膨脹預算、字型與換行、與本地化團隊的交付契約

### accessibility-and-comfort.md
- file: steering/accessibility-and-comfort.md
- trigger: 當開發者詢問可及性與玩家舒適度時觸發，包括文字可讀性與字級、字幕與說話者標示、自動前進與跳過、計時選擇的替代方案、螢幕閱讀器支援、內容警示（content warning）、敏感內容處理、以及年齡分級的內容申報
- description: 可及性與玩家舒適度指引，涵蓋文字可讀性規格、字幕呈現要求、計時機制的替代方案、內容警示設計與年齡分級的內容申報對照

### verification-policy.md
- file: steering/verification-policy.md
- trigger: 當開發者詢問敘事結構的驗證時觸發，包括分支可達性分析、死路（dead end）與孤島（orphan）偵測、旗標一致性檢查（讀未寫、寫未讀）、結局可達性證明、迴圈與無限迴圈偵測、自動化測試策略、以及本 Power 自身知識的來源層級與查核制度
- description: 驗證政策指引，涵蓋可達性與死路偵測演算法、旗標一致性檢查、結局可達性證明、自動化測試分層，以及本 Power 的來源權威順序與斷言查核制度

### language-zh-tw.md
- file: steering/language-zh-tw.md
- trigger: 一律適用。決定回應語言與術語處理方式
- description: 語言慣例指引，涵蓋回應語言的判定、術語的中英處理、程式碼與敘事內容中的語言邊界

## 技術棧建議（Tech Stack Recommendations）

本節提供工具選擇的**取捨依據**，不推薦單一答案。工具的正確選擇取決於 Onboarding 的 Step 1、2、4、5——特別是**文字量**與**語言數**，因為這兩者決定了維護成本會不會壓垮專案。

### 敘事工具選擇矩陣

| 工具 | 引擎耦合 | 內容規模的舒適區 | 版控友善度 | 本地化成熟度 | 主要取捨 |
|------|---------|----------------|-----------|-------------|---------|
| **Ink**（inkle） | 低（中介層，多引擎移植） | 中到極大 | 高（純文字、行為本位 diff） | 中（需自建字串表流程） | 學習曲線在 weave 與 LIST；換取幾乎無上限的結構表達力 |
| **Yarn Spinner** | 中（Unity／Godot 官方支援） | 小到大 | 高（純文字） | 高（line tag + string table 內建） | 節點式思維較易上手；跨節點的複雜流程控制不如 Ink 直接 |
| **Twine** | 高（產出網頁為主） | 小到中 | 低到中（視 story format 與存檔格式） | 低（需自建） | 原型與純網頁發布極快；story format 語法互不相容，遷移成本高 |
| **Ren'Py** | 極高（自帶執行期） | 中到極大（視覺小說） | 高（純文字 .rpy） | 高（內建翻譯與 rollback） | 視覺小說的完整解決方案；離開視覺小說形式就不適用 |
| **articy:draft** | 中（官方 Unity／Unreal importer） | 大到極大 | 低（專案資料庫，非文字 diff） | 高（內建多語欄位） | 團隊協作與後設資料管理強；商業授權且版控依賴其自有機制 |
| **引擎內建**（ScriptableObject／DataTable／Blueprint） | 極高 | 小到中 | 中到低（二進位或 YAML 資產易衝突） | 中（依引擎本地化系統） | 零額外依賴、除錯直觀；結構表達力需自己長出來，容易演變成自研格式 |
| **自研格式** | 由你決定 | 任意（成本自負） | 高（若選純文字） | 由你決定 | 完全貼合需求；你要自己承擔編輯器、驗證器、本地化管線的全部成本 |

**選擇的三個決策點**：

1. **文字量超過五萬字，版控友善度就從「好用」變成「必要」。** 這個量級之後，合併衝突與逐行審查的成本會超過工具學習成本。純文字格式（Ink、Yarn、Ren'Py）在此有結構性優勢。詳見 `content-pipeline.md` §3。
2. **語言數超過三種，內建行 ID 與字串表就從「方便」變成「必要」。** 自建字串表流程可行，但要在內容量產**之前**建好；補做需要回頭為既有內容補行 ID，而缺 ID 的行在翻譯輪替中會失去對應關係。詳見 `localization-readiness.md` §2。
3. **形式決定工具，不是反過來。** 視覺小說用 Ren'Py 的效率難以被通用工具取代；點擊冒險的物品邏輯與空間狀態則不是任何對話工具的強項，通常需要引擎側的狀態層搭配對話工具。

### 各工具的專案結構範本

以下結構的共同原則：**敘事內容、狀態定義、本地化資料三者分離**。混在一起的專案在加入第二種語言或第二位編劇時就會遇到瓶頸。

#### Ink

```
narrative/
├── main.ink                  # 進入點，只做 INCLUDE 與全域 VAR 宣告
├── globals.ink               # VAR / CONST / LIST 宣告集中處
├── chapters/
│   ├── ch01_arrival.ink      # 一章一檔，檔名帶序號便於排序
│   └── ch02_market.ink
├── characters/
│   └── mira_dialogue.ink     # 跨章節重複出現的角色對話
├── functions/
│   └── helpers.ink           # 純函式：格式化、條件判斷
└── build/
    └── story.json            # inklecate 編譯輸出（不進版控）
localization/
├── lineids.csv               # 行 ID 對照（自建，見 localization-readiness.md §2）
└── zh-TW/  en/  ja/
```

要點：
- 全域 `VAR` 與 `LIST` 集中在 `globals.ink`，避免宣告散落造成重複與衝突
- 編譯輸出（`story.json`）視為建置產物，不進版控；進版控會製造大量無意義 diff
- 存檔用 `story.state.ToJson()` 取得完整狀態（含變數與 callstack），以 `LoadJson()` 還原。**這會連 callstack 一起存**，是存檔相容性的關鍵考量，詳見 `save-and-persistence.md` §4

#### Yarn Spinner

```
Dialogue/
├── Project.yarnproject       # 專案定義，宣告 .yarn 來源與語系
├── Scripts/
│   ├── Ch01_Arrival.yarn
│   └── Mira.yarn
├── Localization/
│   ├── zh-TW.csv             # string table，以 line ID 為 key
│   └── en.csv
└── Commands/                 # 自訂 command 與 function 的引擎側實作
```

要點：
- 官方建議把 Yarn Project 與 Script 放在同一資料夾集中管理
- **未手動標記 line tag 時，編譯器會自動產生隱式 line ID。** 隱式 ID 可用於單語專案，但要進多語就應先固化為顯式 `#line:` 標記，否則內容編輯可能改變對應關係
- 每行可關聯資產（語音、嘴型資料），由 Line Provider 統一供給

#### Twine

```
story/
├── story.twee                # 以 twee 純文字格式維護，而非只存 .html
├── formats/                  # 鎖定 story format 版本
└── build/
    └── story.html
```

要點：
- **以 twee 純文字格式作為版控來源**，`.html` 視為建置產物。直接版控 `.html` 會讓 diff 不可讀、合併不可能
- **story format 決定語法，且互不相容**：Harlowe 的 `(set:)` 與 SugarCube 的 `<<set>>` 不能混用。這個選擇在開始寫之前就要定案，事後更換等於重寫所有巨集
- Snowman 幾乎不提供巨集，需要 JavaScript 能力；Harlowe 為預設且巨集較少但門檻低；SugarCube 巨集最多且較需程式概念

#### Ren'Py

```
game/
├── script.rpy                # 進入點
├── chapters/
│   ├── ch01.rpy
│   └── ch02.rpy
├── characters.rpy            # Character 定義
├── variables.rpy             # default 陳述集中處
├── screens.rpy               # UI
└── tl/                       # 內建翻譯目錄
    ├── english/
    └── japanese/
```

要點：
- 狀態變數用 `default` 宣告（而非 `$ x = 0`），否則舊存檔載入時新變數不存在會出錯——這是 Ren'Py 專案存檔相容性的最常見錯誤
- 內建 rollback 讓玩家回溯，這改變了「延遲後果」的設計前提，詳見 `choice-consequence.md` §5
- 翻譯目錄 `tl/` 由 Ren'Py 自行管理，語系子目錄名為小寫英文語言名

#### articy:draft

```
（專案資料存於 articy 專案資料庫，非檔案樹）
export/
├── articy_export.json        # 匯出產物，進版控以供程式碼審查
└── manifest.json
Assets/Articy/               # Unity importer 產生的資產
```

要點：
- 版控的對象是**匯出產物**，不是專案本身；專案本身的並行編輯依賴 articy 自有的多人機制
- Unity 側以 `ArticyFlowPlayer` 元件處理流程遍歷；Unreal 側由官方 importer 提供 C++ 與 Blueprint 介面
- 匯出產物進版控的價值是讓工程師能 review 內容變更對狀態介面的影響

#### 自研格式的最小規格

若選擇自研，以下六項是**必要**而非加分項。缺任何一項，專案在文字量成長後都會遇到同樣的問題：

| 項目 | 為什麼必要 |
|------|-----------|
| 穩定的節點 ID（與內容解耦） | 內容一改，以文字當 key 的所有引用與譯文都會失效 |
| 純文字序列化格式 | 沒有可讀 diff 就沒有審查與合併，見 `content-pipeline.md` §3 |
| 宣告式的旗標清單 | 沒有宣告來源就無法做「讀未寫／寫未讀」檢查，見 `verification-policy.md` §4 |
| 靜態驗證器（可達性、死路、旗標） | 分支數成長後人工檢查不可行，見 `verification-policy.md` §3 |
| 行 ID 與字串表分離 | 補做的成本遠高於一開始就做，見 `localization-readiness.md` §2 |
| 存檔版本欄位與遷移掛勾 | 內容更新後舊存檔會壞，見 `save-and-persistence.md` §3 |

### 狀態、存檔與本地化的整合方式對照

| 工具 | 敘事狀態的存取方式 | 存檔序列化 | 本地化機制 |
|------|------------------|-----------|-----------|
| Ink | `story.variablesState["name"]`；可註冊 external function 呼叫引擎 | `story.state.ToJson()` / `LoadJson()`，含變數與 callstack | 需自建行 ID 與字串表流程 |
| Yarn Spinner | Variable Storage 元件（可自訂實作以接引擎存檔） | 由 Variable Storage 的實作決定 | 內建 line tag + string table (CSV)；Unity 可改用 Unity Localization 的 String Table Collection |
| Twine | story format 的變數系統（Harlowe／SugarCube 各異） | 依 story format 的 save API | 需自建 |
| Ren'Py | Python 變數，需以 `default` 宣告 | 內建存檔與 rollback | 內建 `tl/` 翻譯目錄與字串擷取 |
| articy:draft | 匯出資料中的 global variables，經 importer 存取 | 由引擎側自行序列化 | 專案內建多語欄位，隨匯出帶出 |
| 引擎內建 | 直接讀寫（ScriptableObject／DataTable／Blueprint 變數） | 引擎存檔系統 | 引擎本地化系統 |

**共同陷阱**：把敘事工具的狀態當成遊戲的唯一狀態來源。敘事狀態（讀到哪、選了什麼）與遊戲狀態（背包、位置、數值）應分離，兩者的存檔生命週期與遷移策略不同。介面契約的設計見 `dialogue-trees.md` §5，存檔邊界見 `save-and-persistence.md` §2。

### 2026 年敘事 / 冒險遊戲的技術趨勢

以下為趨勢觀察，非既成事實。採用前應自行評估，本 Power 對每項標註了主要風險。

1. **LLM 輔助的內容擴充與一致性檢查。** 較成熟的用法是**檢查**而非**生成**：以模型檢出旗標命名不一致、分支語氣斷裂、譯文與變數插入衝突。風險是把生成內容直接進主線會破壞旗標契約與可達性保證，且難以回歸測試。建議把 LLM 產出視為需要人審的 pull request，而非可信來源。

2. **執行期生成對話（runtime-generated dialogue）。** 技術上可行，但與本 Power 的核心命題衝突：**可達性與後果無法驗證**。若採用，應限制在不影響狀態的閒談層（ambient barks），主線與任何寫入旗標的對話仍應為作者撰寫。詳見 `verification-policy.md` §7。

3. **可及性從加分項變成合規項。** European Accessibility Act（Directive (EU) 2019/882）自 2025-06-28 起適用於在歐盟市場投放的產品與服務；2025-06-28 之前已上市者可續行提供至 2030-06-28。遊戲是否落入適用範圍取決於產品型態與各國轉換立法，須逐案確認，但趨勢是文字可讀性與字幕可調性不再是選項。詳見 `accessibility-and-comfort.md` §1。

4. **敘事工具的引擎中立化。** Ink 的中介層模式（純文字 + 多語言執行期移植）與 Yarn Spinner 的多引擎支援，使敘事內容的生命週期可長於引擎選擇。對長期專案而言，降低引擎耦合是實質的風險控制。

5. **內容量產與驗證的自動化落差。** 文字量與分支數持續成長，但多數團隊的驗證仍是人工試玩。這個落差是本 Power 最常見的介入點——`verification-policy.md` 的演算法可在 CI 執行，成本遠低於人工回歸。

## 範本（Templates）

`templates/` 底下的 JSON 範本是 steering 的結構化配套。它們**不是程式碼，也不會被執行**——它們是交付物的格式、規則的機器可讀形式，以及本 Power 建議的檢查輸出結構。

| 目錄 | 內容 | 主要使用時機 |
|------|------|------------|
| `project-profiles/` | 專案結構決策的單一事實來源。`_schema.json` 定義格式，另有四份參考設定檔（見下） | Onboarding 之後，記錄規模假設與未決事項 |
| `structure-rules/` | `flag-registry.json`（旗標登記表）、`flag-naming-rules.json`（可機器強制的命名與結構規則）、`dialogue-interface.json`（對話與遊戲的介面契約） | 內容量產前建立，之後持續維護 |
| `audits/` | `branch-audit.json`、`choice-audit.json`、`ending-matrix.json`、`content-declaration.json` — 四類檢查的**輸出格式** | CI 產出，每次提交或每次發布 |
| `advisory/` | `structure-gap-assessment.json`、`risk-register.json`、`refactor-roadmap.json` | 顧問參與的五階段交付物 |
| `localization/` | `string-table-contract.json`（與本地化團隊的交付契約）、`insertable-patterns.json`（可插入句型清單） | 進入翻譯前 |
| `workflows/` | `new-project-structure-setup.json`、`localization-readiness-audit.json`、`pre-release-verification.json` — 多步驟流程與依賴順序 | 專案里程碑 |

四份參考設定檔各自示範一種形式下的完整決策組合，可直接當作起點複製後修改：

| 設定檔 | 示範重點 |
|--------|---------|
| `templates/project-profiles/visual-novel-large-multilingual.json` | 長篇多語 + 配音。每項決策都重要的最複雜情況 |
| `templates/project-profiles/point-and-click-adventure.json` | 對話工具只承載對話、世界狀態留在引擎側；線索可達性是最高價值的檢查 |
| `templates/project-profiles/dialogue-system-in-rpg.json` | 嵌在大型遊戲中的對話系統，重點在介面契約與 Ink callstack 存檔風險 |
| `templates/project-profiles/interactive-fiction-web.json` | 小規模單語，示範**刻意略過**某些結構的正當理由，以及 WCAG 直接適用的情況 |

**兩個使用要點**：

1. **`project-profiles/_schema.json` 的 `decisionStatusValues` 是這組範本的核心設計**：每項決策標註 `decided` / `assumed` / `undecided`，且 `undecided` **不得填入猜測值**，必須列進 `openDecisions` 並附觸發條件。這對應 `verification-policy.md` §8.2 的信心等級制度——差別在於那裡管的是本 Power 的知識，這裡管的是專案的決策。
2. **`audits/` 是輸出格式而非檢查器。** 演算法在 `verification-policy.md` §3–§5；實際執行需要程式碼。範本的價值是讓報告有一致結構、可比對趨勢，且明確區分「阻擋合併」與「僅回報」。

## Error Handling

以下為本 Power 的常見失敗情境與正確處理方式。

| 情境 | 症狀 | 處理方式 |
|------|------|---------|
| 使用者未說明文字量 | 給出的結構建議可能完全不適用——一萬字與二十萬字的正確答案相反 | 先問（Onboarding Step 4）。若使用者說「不知道」，用 `branching-structure.md` §2 的量級推估法給出區間，並說明結論會隨區間改變 |
| 使用者未說明語言數 | 旗標與句構的設計會需要事後重做 | 先問（Step 5）。若「以後再說」，說明 `localization-readiness.md` §1 列出的四項無法事後補救的決策 |
| 要求本 Power 執行分析 | 使用者以為專案會被掃描 | 明確說明無工具層，改為提供演算法與腳本骨架，並請使用者提供檔案或授權 agent 讀取。不要假裝已檢查 |
| 要求本 Power 寫故事內容 | 產出與 `narrative-designer` 職責重疊、品質不受本 Power 保證 | 說明分工（`narrative-general.md` §1），可協助結構骨架與佔位節點，內容交由編劇 |
| 引用的工具行為與實際不符 | 版本差異或本 Power 資料過時 | **以實際錯誤訊息與官方文件為準。** 優先順序：實際執行結果 > 官方文件 > 本 Power > 社群資料。並依 `verification-policy.md` §8 標示該斷言需更新 |
| 結構已崩壞、要求「小修」 | 局部修補會累積成更難處理的狀態 | 依 `advisory-engagement.md` §1 做落差評估，給出重構成本與不重構的後果，讓使用者決定。不要在明知結構有問題時只回答表面問題 |
| 跨領域問題只讀了一份 steering | 建議自相矛盾 | 跨領域時載入全部相關 steering。旗標問題幾乎必然牽動可達性驗證與存檔相容性 |

## 參考資料（References）

以下為本 Power 引用的知識來源。所有 URL 均指向官方或權威公開頁面。

### 敘事腳本語言與執行期

1. **inkle — ink（GitHub 專案與官方文件）**
   - URL: https://github.com/inkle/ink
   - 說明: Ink 的官方 repo。`Documentation/WritingWithInk.md` 為完整語言手冊（knot／stitch／divert／weave／gather／tunnel／thread／LIST）；`Documentation/RunningYourInk.md` 說明執行期 API 與存檔；`Documentation/ink_JSON_runtime_format.md` 定義編譯輸出格式，含 `inkVersion` 格式版本整數與 `root` container。
   - 驗證狀態: ✅ 官方 repo 確認可達

2. **inkle — ink 存檔狀態 API**
   - URL: https://github.com/inkle/ink/releases/tag/v0.2.0-alpha
   - 說明: `story.state.ToJson()` 與 `story.state.LoadJson()` 的引入版本（2017-03）。存檔涵蓋變數、callstack 與流程位置，這是「對話中途存檔」得以實作、也是存檔相容性風險的來源。
   - 驗證狀態: ✅ 官方 release note 確認可達

3. **inkle — inky（ink 官方編輯器）**
   - URL: https://github.com/inkle/inky
   - 說明: Ink 的官方 IDE，支援邊寫邊試玩與除錯。適合編劇使用而無需接觸引擎。
   - 驗證狀態: ✅ 官方 repo 確認可達

4. **y-lohse — inkjs（Ink 的 JavaScript 執行期）**
   - URL: https://github.com/y-lohse/inkjs
   - 說明: Ink 的 JavaScript 移植，網頁發布與 Node 環境測試的主要選項。Ink 的多語言執行期移植是其「引擎中立」主張的實質基礎。
   - 驗證狀態: ✅ 官方 repo 確認可達

5. **inkle — ink-unity-integration**
   - URL: https://github.com/inkle/ink-unity-integration
   - 說明: Ink 的官方 Unity 套件，提供編譯、播放與除錯工具。
   - 驗證狀態: ✅ 官方 repo 確認可達

6. **Yarn Spinner — 官方文件**
   - URL: https://docs.yarnspinner.dev/
   - 說明: Yarn Spinner 官方文件。核心元件為 Dialogue Runner、Dialogue Presenters 與 Yarn Project；支援 Unity 與 Godot。含本地化、Line Provider 與資產關聯章節。
   - 驗證狀態: ✅ 官方文件確認可達

7. **Yarn Spinner 3.1 發布公告**
   - URL: https://yarnspinner.dev/blog/yarn-spinner-3-1-release/
   - 說明: 3.1 版發布內容：非同步 dialogue runner 方法、option fallthrough（讓 presenter 可回報未選擇任何選項）、typewriter 系統重做、首個內含付費 add-on（Text Animator 整合）。公告日期 2025-12-03。
   - 驗證狀態: ✅ 官方部落格確認可達

8. **Yarn Spinner — 本地化與字串表**
   - URL: https://yarnspinner.dev/docs/unity/07-assets-and-localization/01-inbuilt-localisation/
   - 說明: ⚠️ 重要機制來源。string table 以 **line ID** 為 key 對應各語譯文；line ID 不呈現給玩家，作用是跨譯本指向同一行。**未以 `#line:` 顯式標記時，編譯器會在編譯期產生隱式 line ID**——這是多語專案的關鍵風險點，見 `localization-readiness.md` §2。
   - 驗證狀態: ✅ 官方文件確認可達

9. **Ren'Py — 官方網站與版本發布頁**
   - URL: https://www.renpy.org/latest.html
   - 說明: Ren'Py 視覺小說引擎（Python、MIT 授權），自帶執行期、存檔與 rollback。8.5.0 於 2025-11-16 發布；查核時最新為 8.5.3（該版起使用 Live2D 時需 Live2D 5.3）。8.3.4 引入 text shaders，8.4.0 強化 OpenGL shader 支援。
   - 驗證狀態: ✅ 官方頁面確認可達

10. **Interactive Fiction Technology Foundation — Twine 2 Story Formats 規格**
    - URL: https://github.com/iftechfoundation/twine-specs/blob/master/twine-2-storyformats-spec.md
    - 說明: ⚠️ 重要取捨來源。Twine 2 內建的可播放 story format（Chapbook、Harlowe、Snowman、SugarCube）在腳本功能與 JavaScript 取用程度上**差異顯著**，語法互不相容。此選擇須在開始撰寫前定案。
    - 驗證狀態: ✅ 官方規格 repo 確認可達

11. **Twine Cookbook — 選擇 Story Format**
    - URL: https://twinery.org/cookbook/starting/twine2/storyformat.html
    - 說明: 各 story format 的定位比較。Harlowe 為預設，巨集較少但易讀易上手；SugarCube 巨集最多、進階用法需較多程式概念；Snowman 極簡並預期作者具備 JavaScript 與網頁開發能力。
    - 驗證狀態: ✅ 官方 Cookbook 確認可達

12. **articy — articy:draft 官方網站與整合下載**
    - URL: https://www.articy.com/
    - 說明: 商業敘事設計工具，提供 Unity 與 Unreal 官方 importer。Unity 側以 `ArticyFlowPlayer` 元件處理流程遍歷；Unreal 側提供 C++ 與 Blueprint 介面。適合大型團隊的內容與後設資料管理。授權條款須自行向供應商確認。
    - 驗證狀態: ✅ 官方網站確認可達

13. **articy — articy:draft X Importer for Unreal Engine**
    - URL: https://github.com/ArticySoftware/ArticyXImporterForUnreal
    - 說明: articy:draft X 的 Unreal Engine 5 匯入外掛（官方，開發中）。用於評估 articy 與 Unreal 專案的實際整合成熟度。
    - 驗證狀態: ✅ 官方 repo 確認可達

### 本地化標準

14. **Unicode CLDR — Language Plural Rules**
    - URL: https://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html
    - 說明: ⚠️ 敘事本地化的核心約束來源。CLDR 定義複數類別的助記標籤 `zero`／`one`／`two`／`few`／`many`／`other`，**各語言適用的類別集合不同**，且 cardinal（1、2、3）、ordinal（1st、2nd）與範圍（1-2）的規則各自獨立。以英文的單複數二分法設計句構，在斯拉夫語系與阿拉伯語會產生無法翻譯的字串。
    - 驗證狀態: ✅ Unicode 官方圖表確認可達

15. **Unicode — CLDR 專案首頁**
    - URL: https://cldr.unicode.org/
    - 說明: CLDR 專案總覽，含複數規則、日期時間格式、排序與語言標籤資料。多語敘事的變數插入格式應以 CLDR 資料為依據，而非各語言的直覺。
    - 驗證狀態: ✅ 官方頁面確認可達

16. **Unicode ICU — MessageFormat**
    - URL: https://unicode-org.github.io/icu/userguide/format_parse/messages/
    - 說明: 處理變數插入時的複數（plural）與選擇（select，例如性別）的標準格式。多數引擎與框架的本地化系統以此為基礎或可對接。
    - 驗證狀態: ✅ ICU 官方使用手冊確認可達

17. **IETF — BCP 47 語言標籤（RFC 5646）**
    - URL: https://www.rfc-editor.org/info/bcp47
    - 說明: 語系識別碼的標準（`zh-TW`、`zh-Hant`、`pt-BR` 等）。字串表與存檔中的語系欄位應使用 BCP 47，而非自訂縮寫，否則與引擎與商店平台的語系對應會出現歧義。
    - 驗證狀態: ✅ RFC Editor 確認可達

### 可及性標準與法規

18. **Game Accessibility Guidelines — 完整清單**
    - URL: https://gameaccessibilityguidelines.com/full-list/
    - 說明: 業界廣泛引用的遊戲可及性指引，分 Basic／Intermediate／Advanced 三級。分級的用途是排優先序：Basic 項目多數對敘事遊戲適用且早期實作成本低。
    - 驗證狀態: ✅ 官方頁面確認可達

19. **Game Accessibility Guidelines — 字幕呈現要求**
    - URL: https://gameaccessibilityguidelines.com/if-any-subtitles-captions-are-used-present-them-in-a-clear-easy-to-read-way/
    - 說明: 具體可驗證的數值要求：每行不超過 40 字元、每則字幕不超過 2 行（例外情況 3 行）。這是敘事遊戲可直接寫進驗收條件的規格之一。
    - 驗證狀態: ✅ 官方頁面確認可達

20. **Game Accessibility Guidelines — 字幕呈現可自訂**
    - URL: https://gameaccessibilityguidelines.com/allow-subtitle-caption-presentation-to-be-customised/
    - 說明: 可自訂項目含字級，並明確列出 46px@1080p 作為可選字級之一。以 1080p 為基準的絕對像素值可直接轉為 UI 預算需求。
    - 驗證狀態: ✅ 官方頁面確認可達

21. **Game Accessibility Guidelines — 字幕的每分鐘字數**
    - URL: https://gameaccessibilityguidelines.com/ensure-that-subtitlescaptions-are-cut-down-to-and-presented-at-an-appropriate-words-per-minute-for-the-target-age-group/
    - 說明: ⚠️ 常被誤用的指引。要求依目標年齡調整每分鐘字數，但**減少字數只能透過壓縮語句，不得移除資訊**——字幕須傳達與語音相同的資訊。這排除了「字幕只寫摘要」的做法。
    - 驗證狀態: ✅ 官方頁面確認可達

22. **Microsoft — Xbox Accessibility Guideline 101（文字可讀性）**
    - URL: https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101
    - 說明: 文字可讀性的最小預設字級與間距要求，並要求提供可設定的樣式與色彩選項。目標涵蓋低視力玩家。主機平台送審時的實質參考。
    - 驗證狀態: ✅ Microsoft Learn 確認可達

23. **Microsoft — Xbox Accessibility Guideline 104（字幕）**
    - URL: https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/104
    - 說明: 字幕的說話者標示要求：新說話者開始時須在字幕行標示其名字；同一說話者持續發言時不需每行重複。這對多角色對話的敘事遊戲是直接的實作規格。
    - 驗證狀態: ✅ Microsoft Learn 確認可達

24. **W3C — Web Content Accessibility Guidelines (WCAG) 2.2**
    - URL: https://www.w3.org/TR/WCAG22/
    - 說明: 網頁可及性標準。以網頁發布的敘事作品（Twine、inkjs、網頁版視覺小說）直接適用；非網頁作品亦常被要求對齊其成功準則。
    - 驗證狀態: ✅ W3C 官方標準確認可達

25. **EUR-Lex — Directive (EU) 2019/882（European Accessibility Act）**
    - URL: https://eur-lex.europa.eu/eli/dir/2019/882/oj
    - 說明: ⚠️ 法規時效來源。歐盟可及性法案原文。**自 2025-06-28 起適用於該日之後在歐盟市場投放的產品與服務；該日之前已投放者可續行提供至 2030-06-28。** 遊戲是否落入適用範圍取決於產品型態與各成員國轉換立法，須逐案由當地法律意見確認——本 Power 不提供法律意見。
    - 驗證狀態: ✅ EUR-Lex 官方法規資料庫確認可達

### 年齡分級與內容申報

26. **IARC — How IARC Works**
    - URL: https://globalratings.com/how-iarc-works/
    - 說明: 國際年齡分級聯盟的運作方式：單一問卷產出各地區的 Age Rating、Content Descriptors 與 Interactive Elements。問卷為**內容導向而非意圖導向**——敘事作品中出現的內容即須申報，作者意圖不構成豁免。
    - 驗證狀態: ✅ 官方頁面確認可達

27. **ESRB — Ratings Guide（級別與內容描述）**
    - URL: https://www.esrb.org/ratings-guide/
    - 說明: 北美分級級別（E、E10+、T、M、AO）與內容描述符定義。內容描述符指出觸發該級別、或可能引起關注的內容類型，是敘事內容申報的對照依據。
    - 驗證狀態: ✅ 官方頁面確認可達

28. **PEGI — 官方網站**
    - URL: https://pegi.info/
    - 說明: 歐洲分級系統，含年齡級別與內容描述符。與 ESRB 的判定標準不同，同一敘事內容在兩地可能得到不同級別，多市場發行須分別評估。
    - 驗證狀態: ✅ 官方網站確認可達

### 設計文獻與社群資源

29. **Twine Cookbook**
    - URL: https://twinery.org/cookbook/
    - 說明: Twine 官方食譜，含各 story format 的對照範例。跨 format 的相同功能實作對照，是評估遷移成本的實用資料。
    - 驗證狀態: ✅ 官方頁面確認可達

30. **inkle — Writing web-based interactive fiction with ink**
    - URL: https://www.inklestudios.com/ink/web-tutorial/
    - 說明: inkle 官方的網頁發布教學，含 ink 手冊入口。適合評估以 Ink 做網頁發布的完整路徑。
    - 驗證狀態: ✅ 官方頁面確認可達

31. **Interactive Fiction Technology Foundation**
    - URL: https://iftechfoundation.org/
    - 說明: 互動小說技術基金會，維護 Twine 規格與 IFDB、IFComp 等社群基礎設施。互動小說領域的長期技術參考來源。
    - 驗證狀態: ✅ 官方網站確認可達
