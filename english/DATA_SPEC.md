# 英语学习助手 — 数据与更新约定文档 (`DATA_SPEC.md`)

本文档用于规范 `english/data.js` 的数据结构、句子主干与修饰拆解规范、错题标签速览、知识串联专题以及动词表累计机制，确保后续任何 AI 或人工都能按统一标准持续维护与扩展。

---

## 1. 文件分工

- `english/index.html`：页面骨架与五大功能区（核心语法[含第0站启蒙] / 每日小结 / 错题串联故事 / 错题整理 / 过去式·分词表）。
- `english/style.css`：样式、句子成分配色、主干与修饰区分样式。
- `english/app.js`：纯前端渲染、筛选、自测遮罩与联动跳转逻辑（**一般无需改动**）。
- `english/data.js`：主数据仓库，导出 `window.ENGLISH_DATA = { meta, beginnerGuide, mistakeStories, tagGuides, connections, groupOverviews: [], units: [], mistakes, verbs }`。
- `english/groups.js`：21 个大章的「大节串讲」（故事 + SVG 图解 + 易混对比，支持 `**重点高亮**` 与 `[[红色警告]]`）。
- `english/units-1-39.js`、`english/units-40-84.js`、`english/units-85-115.js`：全书 115 个 Unit 的分片精讲数据。

---

## 2. 句子成分标注规范 (`tokens`：主干 vs 修饰)

所有语法例句、知识串联演变句、错题正解的拆解，统一使用 `tokens` 数组，格式为 `[文本, 角色]`。
在前端渲染时，会自动区分**句子主干**（主语、be/助动词、核心动词）与**修饰/辅助成分**（时间、地点/介词修饰、疑问/否定词）：

| 角色代码 | 归类 | 含义 | 页面显示颜色 | 示例 |
| :--- | :--- | :--- | :--- | :--- |
| `"s"` | **主干** | 主语 (Subject) | 蓝色 | `"The car"`, `"My sunglasses"` |
| `"aux"` | **主干** | be / 助动词（定时间与单复数） | 琥珀橙 | `"is"`, `"was"`, `"has been"` |
| `"v"` | **主干** | 核心动词 / 过去分词 / 动词短语 | 翠绿色 | `"repaired"`, `"stolen"`, `"knocked down"` |
| `"time"` | 修饰 | 时间状语 / 语境线索词 | 珊瑚红 | `"yesterday"`, `"at the moment"` |
| `"o"` | 修饰 | 地点、方式、介词短语等修饰/补充成分 | 灰底虚线框 | `"at the beach"`, `"from wood"` |
| `"wh"` | 句式词 | 疑问词 / 否定词 | 紫色 | `"When"`, `"How"`, `"wasn't"` |

---

## 3. 核心语法章节规范 (`units`)

对应教材：《剑桥初级英语语法》（Raymond Murphy 著）。每个 Unit 字段如下：

```js
{
  unit: 21,
  group: "被动语态",
  title: "is done / was done",
  subtitle: "被动语态 1",
  status: "ready",                   // "ready" 已整理 | "pending" 待补充
  coreIdea: "一句话讲透核心画面……",
  formulas: [
    {
      label: "结构名称",
      tokens: [["The office", "s"], ["is", "aux"], ["cleaned", "v"], ["every day.", "time"]],
      coreSummary: "主干：The office is cleaned ｜ 修饰：every day（频率）",
      note: "补充说明"
    }
  ],
  classics: [                        // 经典例句（带中英文与主干分析）
    {
      en: "Paper is made from wood.",
      zh: "纸是由木头制成的。",
      tokens: [["Paper", "s"], ["is", "aux"], ["made", "v"], ["from wood.", "o"]],
      note: "不可数名词 Paper 作主语用 is；from wood 是材料修饰。"
    }
  ],
  pitfalls: ["避坑点 1", "避坑点 2"]
}
```

---

## 4. 每日小结 (`connections`) 与错题串联剧本 (`mistakeStories`)

### 4.1 每日小结 (`connections`)
用于在顶部「每日小结」标签页中，把每天学习过程中最容易混淆的知识点横向串起来对比，或展示一句话如何从极简主干长出修饰成分。

### 4.2 错题串联故事（故事 + 高亮语法块 `mistakeStories`）
用于在顶部「错题串联故事」标签页中，以**分段生活小故事**串联同类高频错题，并在故事下方附带**高亮语法块**进行详细讲解（注意：不要使用 `#` 符号）：
```js
{
  id: "story-be-do",
  title: "故事 1 · ……",
  tag: "专治：……",
  steps: [
    {
      scene: "第一段 · ……",
      text: "故事正文，支持 **重点** 与 [[错误警告]]",
      tokens: [["She", "s"], ["knows", "v"], ["the way.", "o"]],
      zh: "中文对照"
    }
  ],
  grammarBlocks: [
    {
      title: "语法高亮块 1：……",
      rule: "核心语法规律解释",
      contrast: "✗ 错句 → ✓ 正解"
    }
  ]
}
```

### 4.3 知识串联 (`connections`)
用于把零散的知识点**横向串起来对比**，或展示**一句话如何从简单主干演变成复杂句子 / 不同时态**。
**更新原则**：根据用户最近的错题高频痛点和正在学的章节，选择性新增或更新。

支持两种展示模式（`type`）：
1. `"evolution"`（句子演变 / 从简到繁）：展示 `steps` 数组，每一步包含 `stage`（阶段标签）、`tokens`（多色拆解）、`explain`（这一步加了什么成分或变了什么）。
2. `"matrix"`（横向对比表）：展示 `columns`（表头）与 `rows`（每行对比数据），适合对比 `is / are / was / were / has been / is being` 等易混点。

```js
{
  id: "conn-be-forms",
  type: "matrix",                    // "evolution" | "matrix"
  title: "什么时候用 is / are / was / were / has been / is being？",
  subtitle: "一张表横向打通单复数与时态选择",
  relatedUnits: [1, 10, 21, 22],
  columns: ["形式", "时间/画面", "主语要求", "典型例句"],
  rows: [
    ["is done", "现在常态/事实", "单数 / 不可数", "Paper is made from wood."]
  ]
}
```

---

## 5. 错题录入与标签速览 (`mistakes` & `tagGuides`)

### 5.1 错题标签规范（不带 `#`）
- 标签文本**不要加 `#` 符号**（例如直接写 `"主谓一致"`，界面胶囊本身就是标签）。
- 推荐标准标签：
  `不规则动词`、`时态冲突`、`时态语境`、`疑问句语序`、`主谓一致`、`助动词误用`、`漏掉be动词`、`被动语态`、`词形变化`、`词义搭配`、`拼写细节`。

### 5.2 标签知识点速览 (`tagGuides`)
每当使用一个标签时，确保 `tagGuides` 中有对应的精简介绍，方便用户在错题页点击该标签时直接看到知识点总结：

```js
tagGuides: {
  "时态冲突": {
    summary: "现在完成时（has/have done）绝对不能和 yesterday、last week、ago、When 等具体过去时间连用。",
    example: "✗ My sunglasses have been stolen yesterday. → ✓ were stolen yesterday."
  }
}
```

### 5.3 错题对象格式 (`mistakes`)
每次用户发来练习照片或题目时，**仅录入做错的题目**（注：综合自测题统一使用 `unit: 0`，页面会显示为 `U1-8 综合自测`）：
```js
{
  id: "u21-21.1-10",
  unit: 21,
  exercise: "21.1 #10",
  date: "2026-12-14",
  prompt: "(my phone / steal / a few days ago)",
  userAnswer: "My phone was stole a few days ago",
  correctAnswer: "My phone was stolen a few days ago.",
  tokens: [["My phone", "s"], ["was", "aux"], ["stolen", "v"], ["a few days ago.", "time"]],
  reason: "被动语态必须用过去分词 stolen，stole 是过去式。",
  summary: "可选（疑问句错题必填）：严格语法小结，说明为何用 be 提前或用 do/does/did。",
  tags: ["不规则动词", "被动语态"],
  verbs: ["steal"]
}
```

---

## 6. 过去式 & 过去分词表规范 (`verbs`)

- **无需区分 AAA / ABB / ABC 分类**，重点放在**原形、过去式、过去分词、中文释义、记忆小提示**以及**错题出现次数**。
- **累计规则**：某道错题涉及该动词时，将错题 `id` 追加进 `mistakeIds` 数组（错题中出现一次就加一次）。

```js
{
  base: "steal",
  past: "stole",
  pp: "stolen",
  meaning: "偷；窃取",
  tip: "过去式变 o，分词加 -n",
  mistakeIds: ["u21-21.1-10", "u22-22.3-9"]
}
```

---

## 7. 每次收到新题目/照片时的更新清单

1. 从照片/文本中提取**做错的题目**，按规范加入 `mistakes` 数组。
2. 检查新错题的 `tags` 是否都在 `tagGuides` 中有精简介绍；若新增了标签，同步补充 `tagGuides`。
3. 检查新错题的 `verbs`，在 `verbs` 中追加对应的 `mistakeIds`（新动词则新增一条）。
4. 若这批错题暴露了新的共性规律（或用户新学了某个单元），选择性更新 `units`（补充核心语法与经典例句）和 `connections`（补充横向对比或句子演变卡片）。
