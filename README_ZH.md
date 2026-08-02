# 敘事 / 冒險遊戲系統專家

[English](README.md) | [繁體中文](README_ZH.md) | [简体中文](README_CN.md) | [日本語](README_JP.md) | [한국어](README_KR.md)

> 語言可用性說明：README 提供 5 種語言。Steering（領域知識）以繁體中文撰寫，並刻意保留英文技術術語——`knot`、`divert`、`weave`、`gather`、`line tag`、`string table`、`#line:` 這類工具詞彙一律保留原文，因為你需要用這些字串去查 Ink、Yarn Spinner、Twine、Ren'Py 的官方文件。不論 steering 用什麼語言，本 Power 都會以你使用的語言回應。若遇到語言障礙，歡迎開 issue。

把你的 IDE 變成敘事系統顧問。本 Power 處理分支敘事的**結構面**：在你的目標字數下哪種分支型態還撐得住、旗標怎麼設計才能讓狀態空間仍可驗證、後果實際上落在哪裡、結局如何收斂、內容更新時什麼會弄壞玩家存檔，以及在第二種語言成為可能之前必須先到位的東西。

它**與引擎和工具無關**。Ink、Yarn Spinner、Twine、Ren'Py、articy:draft、引擎內建系統與自研格式，都是分析的輸入與取捨比較的對象，而不是前提。

> 關鍵概念：**節點（node）**——敘事流程的一個單位（Twine 的 passage、Ink 的 knot、Yarn 的 node、Ren'Py 的 label）。**旗標（flag）**——記錄敘事狀態的變數。**收斂點（convergence point）**——分支重新匯合處（Ink 的 gather）。**死路（dead end）**——非結局卻無法離開的節點，是缺陷。**孤島（orphan）**——從任何進入點都到不了的內容，是缺陷。**行 ID（line ID）**——可翻譯文字的穩定 key，與文字內容解耦。**假選擇（false choice）**——選項之間在狀態與內容上毫無差異的選擇。**結局維度（ending dimension）**——結局判定表讀取的旗標，其數量決定結局可達性能不能被證明。

## 這個 Power 是什麼

它是**結構顧問**，不是內容產生器。當你要求一個分支時，它會先告訴你在目標規模下這個分支的維護與驗證成本，再給你一個仍然可行的形狀。

這個區別會改變每一個回答：

| | 內容產生器 | 本 Power（顧問） |
|---|---|---|
| 目標 | 更多文字、更多分支、更快 | 字數成長十倍後結構仍改得動 |
| 被要求做分支時 | 直接寫出分支 | 先問總量與型態，因為兩者決定這個分支該不該存在 |
| 被問到數字時 | 給一個看起來合理的值 | 說明這個數字由什麼決定，以及各選項的內容成本 |
| 成功標準 | 內容變多了 | 團隊知道自己承擔了什麼維護成本，且結果可驗證 |
| 交付物 | 劇本、對話、節點 | 落差評估、風險登記冊、重構路線圖、驗證規格 |

貫穿全部內容的兩條界線：

- **結構與內容。** 本 Power 判斷結構能不能維護與驗證。故事好不好、選擇有不有趣，是編劇的判斷。兩者都重要，混在一起會兩邊都做不好。
- **知識與執行。** 它給你可達性演算法與判定準則。實際執行需要程式碼。

## 它不會做什麼

沒有 MCP server，也沒有工具層。本 Power 提供知識、決策框架、演算法與檢查清單；它不執行任何操作。若你要把它接進 multi-agent 架構，請照實把這些限制轉述給使用者，不要讓對方以為要求了就會發生。

- 不會幫你寫故事、角色或台詞。那是編劇的工作，且本 Power 不對內容品質負責。
- 不會編譯或執行 Ink、Yarn、Twine、Ren'Py 專案。
- 不會掃描你的檔案。要求它「檢查我的專案有沒有死路」時，正確答案是演算法加腳本骨架，並說明它需要檔案或 agent 讀取權限。它不應描述自己沒有產出的結果。
- 不會判斷你的故事好不好。
- 不會執行翻譯，也不評估譯文品質。
- 不會提供商業工具的授權建議。條款會變動，請自行向供應商確認。
- 不保證通過平台認證或取得特定分級。分級由 IARC、ESRB、PEGI 等機構判定。

它也不提供法律意見。可及性法規（例如 European Accessibility Act）的日期是可查證的，但特定遊戲是否落入適用範圍取決於產品型態與各國轉換立法，那需要當地法律意見。

## 領域知識

14 份 steering。Kiro 只載入與當前任務相符的檔案而非全部，因此每份檔案職責單一。

| 檔案 | 涵蓋 |
|---|---|
| [advisory-engagement.md](steering/advisory-engagement.md) | **先讀這份。** 必問資訊、落差評估、風險登記冊、重構路線圖、責任邊界 |
| [narrative-general.md](steering/narrative-general.md) | 與編劇的分工、跨工具術語、規模與型態的對應、命名慣例、六條基準原則 |
| [branching-structure.md](steering/branching-structure.md) | 七種結構型態及其內容量與驗證路徑數公式、規模推估、分支爆炸控制、重構成本 |
| [flags-and-state.md](steering/flags-and-state.md) | 命名、型別選擇、作用域分層、旗標登記表、狀態爆炸、生命週期、各工具機制 |
| [dialogue-trees.md](steering/dialogue-trees.md) | 節點模型、對話狀態機、六類工具對照、Twine story format 選擇、遷移成本、與遊戲狀態的介面契約 |
| [choice-consequence.md](steering/choice-consequence.md) | 假選擇偵測、五種後果載體、可感知性、資訊充分性、save scumming、延遲後果 |
| [endings-and-convergence.md](steering/endings-and-convergence.md) | 結局數量決策、四種收斂策略的內容成本對比、集中判定表、被遮蔽與吞噬的結局 |
| [pacing-and-puzzles.md](steering/pacing-and-puzzles.md) | 可量測的節奏指標、資訊揭露排程、解謎耦合、提示分層、分支間節奏落差、可跳過性 |
| [save-and-persistence.md](steering/save-and-persistence.md) | 存檔邊界、14 列「哪些變更會壞存檔」對照表、遷移策略、Ink callstack 風險、存檔體積 |
| [content-pipeline.md](steering/content-pipeline.md) | 單一事實來源、並行撰寫邊界、合併衝突、旗標變更流程、配音資產關聯、審稿分層 |
| [localization-readiness.md](steering/localization-readiness.md) | 行 ID 與字串表、可插入句型清單、ICU plural 與 select、字數膨脹預算、交付契約 |
| [accessibility-and-comfort.md](steering/accessibility-and-comfort.md) | 可驗證的文字與字幕規格、計時選擇替代方案、內容警示、年齡分級申報 |
| [verification-policy.md](steering/verification-policy.md) | 可達性、死路、孤島、旗標一致性、結局可達性證明、測試分層，以及本 Power 自身的會過期斷言清單 |
| [language-zh-tw.md](steering/language-zh-tw.md) | 回應語言與術語處理 |

其中三份的存在理由是敘事專案總在那裡壞掉，而且壞得無聲：`save-and-persistence.md`、`content-pipeline.md`、`accessibility-and-comfort.md`。

## 架構

```
開發者（自然語言）
    -> AI 層（意圖理解、規劃、回應）
        -> Steering（領域知識；本 Power）
            -> Templates（交付物格式、機器可讀規則）

kiro-narrative-adventure-expert（知識層）
├── POWER.md        入口文件：onboarding、steering 索引、工具矩陣、參考資料
├── steering/       14 份領域知識
├── templates/      20 份 JSON 範本：設定檔、規則、稽核、顧問交付物、本地化、流程
├── hooks/          Steering-First 引導 hook，含新舊兩種 schema
└── tests/          文件一致性檢查與可執行的參考演算法
```

沒有 `src/`，也沒有 `mcp.json`，因為沒有東西需要執行。

## 安裝

開啟 Kiro，點左側面板的 Powers 圖示，點「+」，選「Add Custom Power」，選擇本專案根目錄。

驗證方式：問一個敘事結構問題，確認回應說出它讀了哪份 steering，並引用其中一句具體內容。**答不出具體內容就是沒真的讀到。**

### 選用：安裝引導 hook

這個 hook 會在每次回應前提醒 AI 啟用 Power 並載入對應的 steering。

```bash
mkdir -p .kiro/hooks
cp hooks/narrative-expert-guidance.json .kiro/hooks/
```

提供兩種形式，prompt 完全逐字相同。`narrative-expert-guidance.json` 用的是 `version` 加 `hooks` 陣列的形式，也就是 `.kiro/hooks/*.json` 文件記載的格式；`pre-narrative-tool.kiro.hook` 用的是 `when`／`then` 形式，即同族 Kiro Power 所採用者。裝你的 Kiro 版本接受的那一個即可——有測試確保兩者同步，因此沒有哪一個比較新。

> **Hook 在 subagent 不生效。** 若你在會透過 subagent 委派的 multi-agent pipeline 下執行，hook 不會觸發。此時 Steering-First 行為只能依賴 `POWER.md` 的 Core Behaviors 自律，無法用工具強制。

## 使用方式

用自然語言描述你的狀況。**知道字數就給字數**——這一個數字會改變大部分答案。

```
我們的視覺小說目標約 20 萬字，該用樹狀還是圖狀？
我們想做七個結局，這會多多少內容量？
已經寫了 15 萬字，現在要加日文和韓文，代價有多大？
分支已經亂到沒人敢改了，該從哪裡開始？
加這個旗標會弄壞既有玩家存檔嗎？
怎麼證明每個結局都真的拿得到？
這個選擇算不算真的選擇？
```

## 示範：評估一個分支敘事

範例是量產中期的視覺小說，但同樣的順序也適用於點擊冒險、RPG 對話系統或網頁互動小說。字數與語言數會改變答案，步驟不會。

### 階段一——確立規模與結構

```
我們在做視覺小說，已寫約 6 萬字，目標 18 萬字。分支很多，計畫七個結局，
目前繁體中文，之後要加日文和韓文。評估我們的結構，告訴我們什麼會先壞。
```

預期回應會先補問缺少的資訊，然後產出涵蓋十二個維度的落差評估，其中每一項發現都會說明**它會在什麼時候爆發**——量產中期、加第二語言時、上線後首次內容更新時、平台送審時。最後這個欄位才是你做取捨時真正需要的資訊。

### 階段二——把結局決策量化

```
18 萬字預算做七個結局，各種收斂策略分別要多少成本？
```

你應該會得到四種策略的內容量對比，以及玩家單次遊玩實際看到多少的數字。團隊通常在這時修改計畫，而這正是應該在量產前而非量產中問的理由。

### 階段三——讓現況變得可見

```
我們沒有任何自動檢查。該先建什麼，它會找到什麼？
```

答案應該從可達性與死路偵測開始，因為它們便宜，且抓的是會靜默失敗的缺陷類型。要演算法就會給你；`tests/verification-algorithms.test.ts` 裡有可達性、死路分類、孤島偵測、Tarjan 環分析、旗標一致性與結局判定表分析的可執行參考實作。

### 階段四——檢查不可逆的決策

```
哪些決策如果延後，之後改起來會很貴？
```

四項無法便宜補救的是：行 ID、可插入句型清單、UI 字數膨脹預算、性別與數量變化的表達方式。再加上存檔版本欄位——一旦玩家存檔已存在，那個問題無法用熱修復解決。

### 階段五——發布前驗證

```
給我們一個按成本排序的發布前驗證流程。
```

`templates/workflows/pre-release-verification.json` 列出八層，最便宜的在前，並明確區分「阻擋發布」與「僅回報」的發現。

## 範本

20 份 JSON 範本。它們是資料而非程式碼：交付物格式、機器可讀規則，以及各項檢查應產出的報告結構。

| 目錄 | 內容 |
|---|---|
| [project-profiles/](templates/project-profiles/) | 結構決策的單一事實來源。Schema 加四份參考設定檔 |
| [structure-rules/](templates/structure-rules/) | 旗標登記表、可機器檢查的命名規則、對話介面契約 |
| [audits/](templates/audits/) | 分支、選擇、結局矩陣、內容宣告的報告格式 |
| [advisory/](templates/advisory/) | 落差評估、風險登記冊、重構路線圖 |
| [localization/](templates/localization/) | 字串表交付契約、可插入句型清單 |
| [workflows/](templates/workflows/) | 專案建置、多語稽核、發布前驗證 |

值得照抄的設計在 [project-profiles/_schema.json](templates/project-profiles/_schema.json)：每項決策標註 `decided`、`assumed` 或 `undecided`，而 `undecided` **不得填入猜測值**——它要進 `openDecisions` 並附觸發條件。敘事風險是在某個規模門檻爆發而非在某個日期爆發，所以觸發條件比到期日有用。

## 開發

```bash
npm install
npm test          # 文件一致性與參考演算法
npm run typecheck
```

測試檢查的是知識型 repo 真正會出錯的地方：POWER.md 的結構與 frontmatter、steering 索引與實際檔案是否一致、steering 撰寫慣例、hook prompt 同步與路由覆蓋、範本合法性與不變量、含章節號的交叉引用完整性、會過期斷言清單的完整性、README 五語對齊，以及驗證演算法本身。

## 疑難排解

| 問題 | 處理方式 |
|---|---|
| Power 沒讀 steering 就回答 | 要它說出檔名並引用具體一句。答不出來就安裝引導 hook |
| Hook 從來不觸發 | Hook 在 subagent 不生效。在 multi-agent pipeline 下，Steering-First 只能依賴 `POWER.md` |
| 它說要掃描專案 | 沒有工具層。要演算法與腳本骨架，然後自己提供檔案或授予讀取權限 |
| 答案很籠統 | 給它字數與語言數。沒有規模，結構建議無法具體 |
| 某個工具行為的斷言看起來不對 | 相信你的錯誤訊息。請開 issue；`verification-policy.md` §8.3 的斷言清單正是為此而存在 |
| 關於故事品質的建議沒幫助 | 這是設計上的範圍外。本 Power 管結構，內容是編劇的判斷 |
| 改了文件之後測試失敗 | 通常是交叉引用或 steering 索引。跑 `npm test` 看具體斷言 |

## 相關

- [POWER.md](POWER.md) — 入口文件，含完整 steering 索引與參考資料清單
- [CONTRIBUTING.md](CONTRIBUTING.md) — steering、範本與翻譯的撰寫慣例
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

工具、標準與法規斷言的來源查證在 `POWER.md` 的參考資料一節，其中會過期的部分列於 `steering/verification-policy.md` §8.3。

## 授權

MIT。見 [LICENSE](LICENSE)。
