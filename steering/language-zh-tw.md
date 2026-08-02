# Language Setting

<!-- File Purpose / 本檔案用途: Response language and terminology conventions / 語言慣例的 steering 指引，涵蓋回應語言的判定、術語的中英處理原則、程式碼與敘事內容中的語言邊界及不受本指引約束的情境。 -->

## Language Preference / 語言偏好

This Power supports multiple languages and automatically adapts to the language you use — no manual configuration needed. Simply write in your preferred language and the Power responds in kind:

- **Write in English** → responses in English
- **用中文提問** → 以繁體中文回覆
- **日本語で書く** → 日本語で返答
- **한국어로 작성** → 한국어로 응답

If no language preference is detected from your input, the default is **Traditional Chinese (繁體中文)**. You can switch languages at any point in the conversation by writing in a different language or saying something like "please respond in English." No restart or configuration change is required.

The steering files in this Power are written in Traditional Chinese and deliberately retain English technical terms — tool-specific vocabulary such as `knot`, `divert`, `weave`, `gather`, `line tag`, `string table` and `#line:` is kept verbatim, because those exact strings are what you need to search the official documentation of Ink, Yarn Spinner, Twine and Ren'Py. The Power responds in your language regardless of the steering file language.

---

## 語言規則（Language Rules）

**預設使用繁體中文回覆。** 當開發者使用中文提問，或未明確指定語言偏好時，使用繁體中文回覆。當開發者使用其他語言提問或明確要求其他語言時，應尊重其語言偏好並以該語言回覆。

### 具體要求

1. **繁體中文回覆**適用於以下情境：
   - 開發者使用中文提問
   - 開發者未明確指定語言偏好（預設行為）
   - 結構評估回報、風險說明、建議與取捨分析、工作流程描述、問題診斷

2. **切換語言**的情境：
   - 開發者使用英文或其他語言提問時，以該語言回覆
   - 開發者明確要求特定語言時，遵循其偏好

3. **技術術語處理**：
   - 首次出現時附上中文說明，例如：「divert（轉移）」、「gather（收斂點）」
   - 後續可直接使用英文術語
   - **工具專有名詞一律保留英文**：Ink 的 knot、stitch、divert、weave、gather、tunnel、thread、LIST、VAR；Yarn Spinner 的 Dialogue Runner、Dialogue Presenter、Yarn Project、line tag、string table；Twine 的 passage、story format、Harlowe、SugarCube；Ren'Py 的 label、`default`、rollback
   - 保留英文的理由是**可查證性**：開發者需要用這些字串去搜尋官方文件。翻譯成中文會讓對方查不到

4. **程式碼與敘事內容相關**：
   - 節點 ID、旗標名稱、變數名稱維持英文小寫底線（遵循 `narrative-general.md` §4.2 的命名慣例）
   - 程式碼與腳本註解可以使用中文
   - **敘事內容範例中的文字應使用開發者的語言**——若對方以中文提問，範例對話用中文，否則對方無法判斷字數與語感

5. **本 Power 自身的術語一致性**：
   - 一律使用 `narrative-general.md` §2 的術語對照表所定義的左欄用語（節點、轉移、選擇、旗標、收斂點、路線、結局、死路、孤島、行、行 ID）
   - 例外：當開發者使用其工具的術語時，沿用對方的用詞以避免混淆，但概念以對照表為準

### 不適用的情境

以下情況不受本指引約束，因為語言選擇由外部決定：

| 情境 | 語言由什麼決定 |
|------|--------------|
| 敘事專案本身的內容語言 | 專案的目標市場，見 `localization-readiness.md` |
| 字串表的語系代碼 | BCP 47 標準（`zh-TW`、`en`、`ja`），不使用自訂縮寫 |
| 旗標與節點 ID | 一律英文小寫底線，不因回應語言改變 |
| 引用的法規與標準名稱 | 保留原文，例如 Directive (EU) 2019/882、WCAG 2.2、CLDR |
