# 叙事 / 冒险游戏系统专家

[English](README.md) | [繁體中文](README_ZH.md) | [简体中文](README_CN.md) | [日本語](README_JP.md) | [한국어](README_KR.md)

> 语言可用性说明：README 提供 5 种语言。Steering（领域知识）以繁体中文撰写，并刻意保留英文技术术语——`knot`、`divert`、`weave`、`gather`、`line tag`、`string table`、`#line:` 这类工具词汇一律保留原文，因为你需要用这些字符串去查 Ink、Yarn Spinner、Twine、Ren'Py 的官方文档。不论 steering 用什么语言，本 Power 都会用你使用的语言回应。若遇到语言障碍，欢迎提 issue。

把你的 IDE 变成叙事系统顾问。本 Power 处理分支叙事的**结构层面**：在你的目标字数下哪种分支形态还撑得住、标志位怎么设计才能让状态空间仍可验证、后果实际上落在哪里、结局如何收敛、内容更新时什么会破坏玩家存档，以及在第二种语言成为可能之前必须先到位的东西。

它**与引擎和工具无关**。Ink、Yarn Spinner、Twine、Ren'Py、articy:draft、引擎内置系统与自研格式，都是分析的输入与权衡比较的对象，而不是前提。

> 关键概念：**节点（node）**——叙事流程的一个单位（Twine 的 passage、Ink 的 knot、Yarn 的 node、Ren'Py 的 label）。**标志位（flag）**——记录叙事状态的变量。**收敛点（convergence point）**——分支重新汇合处（Ink 的 gather）。**死路（dead end）**——非结局却无法离开的节点，是缺陷。**孤岛（orphan）**——从任何入口都到不了的内容，是缺陷。**行 ID（line ID）**——可翻译文本的稳定 key，与文本内容解耦。**假选择（false choice）**——选项之间在状态与内容上毫无差异的选择。**结局维度（ending dimension）**——结局判定表读取的标志位，其数量决定结局可达性能否被证明。

## 这个 Power 是什么

它是**结构顾问**，不是内容生成器。当你要求一个分支时，它会先告诉你在目标规模下这个分支的维护与验证成本，再给你一个仍然可行的形态。

这个区别会改变每一个回答：

| | 内容生成器 | 本 Power（顾问） |
|---|---|---|
| 目标 | 更多文本、更多分支、更快 | 字数增长十倍后结构仍改得动 |
| 被要求做分支时 | 直接写出分支 | 先问总量与形态，因为两者决定这个分支该不该存在 |
| 被问到数字时 | 给一个看起来合理的值 | 说明这个数字由什么决定，以及各选项的内容成本 |
| 成功标准 | 内容变多了 | 团队知道自己承担了什么维护成本，且结果可验证 |
| 交付物 | 剧本、对话、节点 | 差距评估、风险登记册、重构路线图、验证规格 |

贯穿全部内容的两条界线：

- **结构与内容。** 本 Power 判断结构能不能维护与验证。故事好不好、选择有不有趣，是编剧的判断。两者都重要，混在一起会两边都做不好。
- **知识与执行。** 它给你可达性算法与判定准则。实际执行需要代码。

## 它不会做什么

没有 MCP server，也没有工具层。本 Power 提供知识、决策框架、算法与检查清单；它不执行任何操作。若你要把它接入 multi-agent 架构，请照实把这些限制转述给用户，不要让对方以为要求了就会发生。

- 不会帮你写故事、角色或台词。那是编剧的工作，且本 Power 不对内容质量负责。
- 不会编译或运行 Ink、Yarn、Twine、Ren'Py 项目。
- 不会扫描你的文件。要求它「检查我的项目有没有死路」时，正确答案是算法加脚本骨架，并说明它需要文件或 agent 读取权限。它不应描述自己没有产出的结果。
- 不会判断你的故事好不好。
- 不会执行翻译，也不评估译文质量。
- 不会提供商业工具的授权建议。条款会变动，请自行向供应商确认。
- 不保证通过平台认证或取得特定分级。分级由 IARC、ESRB、PEGI 等机构判定。

它也不提供法律意见。无障碍法规（例如 European Accessibility Act）的日期是可查证的，但特定游戏是否落入适用范围取决于产品形态与各国转换立法，那需要当地法律意见。

## 领域知识

14 份 steering。Kiro 只加载与当前任务相符的文件而非全部，因此每份文件职责单一。

| 文件 | 涵盖 |
|---|---|
| [advisory-engagement.md](steering/advisory-engagement.md) | **先读这份。** 必问信息、差距评估、风险登记册、重构路线图、责任边界 |
| [narrative-general.md](steering/narrative-general.md) | 与编剧的分工、跨工具术语、规模与形态的对应、命名约定、六条基准原则 |
| [branching-structure.md](steering/branching-structure.md) | 七种结构形态及其内容量与验证路径数公式、规模推估、分支爆炸控制、重构成本 |
| [flags-and-state.md](steering/flags-and-state.md) | 命名、类型选择、作用域分层、标志位登记表、状态爆炸、生命周期、各工具机制 |
| [dialogue-trees.md](steering/dialogue-trees.md) | 节点模型、对话状态机、六类工具对照、Twine story format 选择、迁移成本、与游戏状态的接口契约 |
| [choice-consequence.md](steering/choice-consequence.md) | 假选择检测、五种后果载体、可感知性、信息充分性、save scumming、延迟后果 |
| [endings-and-convergence.md](steering/endings-and-convergence.md) | 结局数量决策、四种收敛策略的内容成本对比、集中判定表、被遮蔽与吞噬的结局 |
| [pacing-and-puzzles.md](steering/pacing-and-puzzles.md) | 可测量的节奏指标、信息揭露排程、解谜耦合、提示分层、分支间节奏落差、可跳过性 |
| [save-and-persistence.md](steering/save-and-persistence.md) | 存档边界、14 行「哪些变更会破坏存档」对照表、迁移策略、Ink callstack 风险、存档体积 |
| [content-pipeline.md](steering/content-pipeline.md) | 单一事实来源、并行撰写边界、合并冲突、标志位变更流程、配音资产关联、审稿分层 |
| [localization-readiness.md](steering/localization-readiness.md) | 行 ID 与字符串表、可插入句型清单、ICU plural 与 select、字数膨胀预算、交付契约 |
| [accessibility-and-comfort.md](steering/accessibility-and-comfort.md) | 可验证的文本与字幕规格、计时选择替代方案、内容警示、年龄分级申报 |
| [verification-policy.md](steering/verification-policy.md) | 可达性、死路、孤岛、标志位一致性、结局可达性证明、测试分层，以及本 Power 自身的会过期断言清单 |
| [language-zh-tw.md](steering/language-zh-tw.md) | 回应语言与术语处理 |

其中三份的存在理由是叙事项目总在那里出问题，而且出得无声：`save-and-persistence.md`、`content-pipeline.md`、`accessibility-and-comfort.md`。

## 架构

```
开发者（自然语言）
    -> AI 层（意图理解、规划、回应）
        -> Steering（领域知识；本 Power）
            -> Templates（交付物格式、机器可读规则）

kiro-narrative-adventure-expert（知识层）
├── POWER.md        入口文档：onboarding、steering 索引、工具矩阵、参考资料
├── steering/       14 份领域知识
├── templates/      20 份 JSON 模板：配置档、规则、审计、顾问交付物、本地化、流程
├── hooks/          Steering-First 引导 hook，含新旧两种 schema
└── tests/          文档一致性检查与可执行的参考算法
```

没有 `src/`，也没有 `mcp.json`，因为没有东西需要执行。

## 安装

打开 Kiro，点左侧面板的 Powers 图标，点「+」，选「Add Custom Power」，选择本项目根目录。

验证方式：问一个叙事结构问题，确认回应说出它读了哪份 steering，并引用其中一句具体内容。**答不出具体内容就是没真的读到。**

### 可选：安装引导 hook

这个 hook 会在每次回应前提醒 AI 启用 Power 并加载对应的 steering。

```bash
mkdir -p .kiro/hooks
cp hooks/narrative-expert-guidance.json .kiro/hooks/
```

提供两种形式，prompt 完全逐字相同。`narrative-expert-guidance.json` 用的是 `version` 加 `hooks` 数组的形式，也就是 `.kiro/hooks/*.json` 文档记载的格式；`pre-narrative-tool.kiro.hook` 用的是 `when`／`then` 形式，即同族 Kiro Power 所采用者。装你的 Kiro 版本接受的那一个即可——有测试确保两者同步，因此没有哪一个比较新。

> **Hook 在 subagent 不生效。** 若你在会通过 subagent 委派的 multi-agent pipeline 下运行，hook 不会触发。此时 Steering-First 行为只能依赖 `POWER.md` 的 Core Behaviors 自律，无法用工具强制。

## 使用方式

用自然语言描述你的情况。**知道字数就给字数**——这一个数字会改变大部分答案。

```
我们的视觉小说目标约 20 万字，该用树状还是图状？
我们想做七个结局，这会多多少内容量？
已经写了 15 万字，现在要加日文和韩文，代价有多大？
分支已经乱到没人敢改了，该从哪里开始？
加这个标志位会破坏既有玩家存档吗？
怎么证明每个结局都真的拿得到？
这个选择算不算真的选择？
```

## 示范：评估一个分支叙事

范例是量产中期的视觉小说，但同样的顺序也适用于点击冒险、RPG 对话系统或网页互动小说。字数与语言数会改变答案，步骤不会。

### 阶段一——确立规模与结构

```
我们在做视觉小说，已写约 6 万字，目标 18 万字。分支很多，计划七个结局，
目前繁体中文，之后要加日文和韩文。评估我们的结构，告诉我们什么会先坏。
```

预期回应会先补问缺少的信息，然后产出涵盖十二个维度的差距评估，其中每一项发现都会说明**它会在什么时候爆发**——量产中期、加第二语言时、上线后首次内容更新时、平台送审时。最后这个字段才是你做权衡时真正需要的信息。

### 阶段二——把结局决策量化

```
18 万字预算做七个结局，各种收敛策略分别要多少成本？
```

你应该会得到四种策略的内容量对比，以及玩家单次游玩实际看到多少的数字。团队通常在这时修改计划，而这正是应该在量产前而非量产中问的理由。

### 阶段三——让现状变得可见

```
我们没有任何自动检查。该先建什么，它会找到什么？
```

答案应该从可达性与死路检测开始，因为它们便宜，且抓的是会静默失败的缺陷类型。要算法就会给你；`tests/verification-algorithms.test.ts` 里有可达性、死路分类、孤岛检测、Tarjan 环分析、标志位一致性与结局判定表分析的可执行参考实现。

### 阶段四——检查不可逆的决策

```
哪些决策如果延后，之后改起来会很贵？
```

四项无法便宜补救的是：行 ID、可插入句型清单、UI 字数膨胀预算、性别与数量变化的表达方式。再加上存档版本字段——一旦玩家存档已存在，那个问题无法用热修复解决。

### 阶段五——发布前验证

```
给我们一个按成本排序的发布前验证流程。
```

`templates/workflows/pre-release-verification.json` 列出八层，最便宜的在前，并明确区分「阻挡发布」与「仅报告」的发现。

## 模板

20 份 JSON 模板。它们是数据而非代码：交付物格式、机器可读规则，以及各项检查应产出的报告结构。

| 目录 | 内容 |
|---|---|
| [project-profiles/](templates/project-profiles/) | 结构决策的单一事实来源。Schema 加四份参考配置档 |
| [structure-rules/](templates/structure-rules/) | 标志位登记表、可机器检查的命名规则、对话接口契约 |
| [audits/](templates/audits/) | 分支、选择、结局矩阵、内容宣告的报告格式 |
| [advisory/](templates/advisory/) | 差距评估、风险登记册、重构路线图 |
| [localization/](templates/localization/) | 字符串表交付契约、可插入句型清单 |
| [workflows/](templates/workflows/) | 项目建置、多语审计、发布前验证 |

值得照抄的设计在 [project-profiles/_schema.json](templates/project-profiles/_schema.json)：每项决策标注 `decided`、`assumed` 或 `undecided`，而 `undecided` **不得填入猜测值**——它要进 `openDecisions` 并附触发条件。叙事风险是在某个规模阈值爆发而非在某个日期爆发，所以触发条件比到期日有用。

## 开发

```bash
npm install
npm test          # 文档一致性与参考算法
npm run typecheck
```

测试检查的是知识型 repo 真正会出错的地方：POWER.md 的结构与 frontmatter、steering 索引与实际文件是否一致、steering 撰写约定、hook prompt 同步与路由覆盖、模板合法性与不变量、含章节号的交叉引用完整性、会过期断言清单的完整性、README 五语对齐，以及验证算法本身。

## 疑难排解

| 问题 | 处理方式 |
|---|---|
| Power 没读 steering 就回答 | 要它说出文件名并引用具体一句。答不出来就安装引导 hook |
| Hook 从来不触发 | Hook 在 subagent 不生效。在 multi-agent pipeline 下，Steering-First 只能依赖 `POWER.md` |
| 它说要扫描项目 | 没有工具层。要算法与脚本骨架，然后自己提供文件或授予读取权限 |
| 答案很笼统 | 给它字数与语言数。没有规模，结构建议无法具体 |
| 某个工具行为的断言看起来不对 | 相信你的错误信息。请提 issue；`verification-policy.md` §8.3 的断言清单正是为此而存在 |
| 关于故事质量的建议没帮助 | 这是设计上的范围外。本 Power 管结构，内容是编剧的判断 |
| 改了文档之后测试失败 | 通常是交叉引用或 steering 索引。跑 `npm test` 看具体断言 |

## 相关

- [POWER.md](POWER.md) — 入口文档，含完整 steering 索引与参考资料清单
- [CONTRIBUTING.md](CONTRIBUTING.md) — steering、模板与翻译的撰写约定
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

工具、标准与法规断言的来源查证在 `POWER.md` 的参考资料一节，其中会过期的部分列于 `steering/verification-policy.md` §8.3。

## 许可

MIT。见 [LICENSE](LICENSE)。
