window.ENGLISH_DATA = {
  meta: {
    book: "剑桥初级英语语法（Essential Grammar in Use）",
    lastUpdated: "2026-12-16",
    roleLegend: [
      { key: "s", label: "主干 · 主语" },
      { key: "aux", label: "主干 · be/助动词" },
      { key: "v", label: "主干 · 核心动词" },
      { key: "time", label: "修饰 · 时间线索" },
      { key: "o", label: "修饰 · 地点/方式等" },
      { key: "wh", label: "句式 · 疑问/否定词" }
    ]
  },

  beginnerGuide: {
    title: "第 0 站 · 零基础英语全局启蒙",
    subtitle: "在开始学 115 节具体语法前，先把英语句子的“底层骨架”、be 与 do 的彻底分工、以及时态全景地图一次性搞明白。",
    blocks: [
      {
        heading: "一、英语句子是怎么搭起来的？（五大成分 + 各自装什么词）",
        intro: "任何英语句子都像一列火车：车头是「主语 + 谓语 + 宾语/表语」（主干，不能拆散），车身和车尾是「定语 + 状语」（修饰背景）。下面把每个位置具体能放哪些词全部拆给你看：",
        examples: [
          {
            label: "1. 主语（谁 / 什么）— 放在句子最前面，决定后面动词的单复数",
            tokens: [["My sister", "s"], ["bought", "v"], ["a bike.", "o"], ["｜ Somebody", "s"], ["is", "aux"], ["swimming.", "v"], ["｜ It", "s"], ["is", "aux"], ["raining.", "v"]],
            note: "常见词类：① 人称代词主格（I / you / he / she / it / we / they，绝不用 me/them）；② 名词/短语（My sister / Paper / These chairs / Two of the rooms）；③ 不定代词（somebody / everybody / nothing，永远当单数）；④ 形式主语 It（谈天气、时间、距离）。"
          },
          {
            label: "2. 谓语（干嘛 / 是什么）— 句子的心脏，一个简单句只能有一套",
            tokens: [["She", "s"], ["works", "v"], ["hard.", "o"], ["｜ She", "s"], ["is", "aux"], ["a nurse.", "o"], ["｜ She", "s"], ["can", "aux"], ["swim.", "v"]],
            note: "常见词类：① 实义动词（work / buy / steal / arrive，表示具体动作）；② be 动词（am/is/are/was/were，表示状态、进行或被动）；③ 助动词与情态动词（do/does/did 管动作提问否定；have/has 管完成；can/must/should/will 表语气，后面接原形）。"
          },
          {
            label: "3. 宾语 & 表语（动作的对象 / 补充说明主语）— 紧跟在动词后面",
            tokens: [["Give", "v"], ["it", "o"], ["to me.", "o"], ["｜ These chairs", "s"], ["are", "aux"], ["very comfortable.", "o"], ["｜ I enjoy", "o"], ["reading.", "o"]],
            note: "① 宾语（跟在实义动词或介词后）：名词（a bike / coffee）、人称代词宾格（me / him / them）、动名词或不定式（reading / to go）。② 表语（跟在 be / look / smell 后）：形容词（comfortable / tired）、身份名词（a nurse）、地点短语（at home）。"
          },
          {
            label: "4. 定语（给名词贴标签“什么样的 / 谁的”）— 修饰名词",
            tokens: [["Your", "o"], ["new", "o"], ["shoes", "s"], ["are", "aux"], ["black.", "o"], ["｜ The woman", "s"], ["who lives next door", "o"], ["is", "aux"], ["a doctor.", "o"]],
            note: "常见词类：① 冠词与指示词（a / an / the / this / these / some）；② 物主代词与所有格（my / your / his / Kate's —— 注意 your 只是定语“你的”，决定单复数的是后面的 shoes/sister！）；③ 形容词（new / big，放名词前）；④ 定语从句或介词短语（放名词后）。"
          },
          {
            label: "5. 状语（交代背景：在哪、何时、多久、怎么样）— 放句尾或句中，先地点后时间",
            tokens: [["We", "s"], ["usually", "time"], ["have", "v"], ["dinner", "o"], ["at home", "o"], ["at 7 o'clock.", "time"]],
            note: "常见词类：① 时间副词/短语（yesterday / last week / at the moment / every day，它直接决定动词用什么时态！）；② 地点介词短语（at the beach / in London / to the bank）；③ 频率副词（always / usually / never，放 be 后实前）；④ 方式副词（very well / quickly，修饰动作）。"
          }
        ]
      },
      {
        heading: "二、什么时候必须用「be 动词」（am / is / are / was / were）？",
        intro: "be 动词只管下面这 3 件事，除此之外（只要后面接的是动词原形）都不要找它：",
        examples: [
          {
            label: "场景 1：描述身份、特征、心情、位置（后面是名词 / 形容词 / 介词短语）",
            tokens: [["Is", "aux"], ["it", "s"], ["cold today?", "o"], ["｜ Where", "wh"], ["were", "aux"], ["you", "s"], ["last night?", "time"]],
            note: "没有具体动作，提问和否定直接把 be 提前或加 not（I'm not tired. / They weren't at home.）。"
          },
          {
            label: "场景 2：正在做某事（后面必须是动词 -ing）",
            tokens: [["She", "s"], ["isn't", "wh"], ["working", "v"], ["at the moment.", "time"], ["｜ What", "wh"], ["were", "aux"], ["you", "s"], ["doing?", "v"]],
            note: "正在进行的画面 = be + 动词-ing。记住：此时此刻的否定用 isn't / aren't working，绝不能用 doesn't working。"
          },
          {
            label: "场景 3：被动语态“被怎么样了”（后面必须是过去分词）",
            tokens: [["Were", "aux"], ["you", "s"], ["invited", "v"], ["to the party?", "o"], ["｜ Paper", "s"], ["is", "aux"], ["made", "v"], ["from wood.", "o"]],
            note: "被动语态自带 be 动词，提问和否定全靠 be，绝不能用 Do / Did。"
          }
        ]
      },
      {
        heading: "三、什么时候必须用「助动词 do」（do / does / did）？",
        intro: "当句子里有实义动作（work / like / live / come / cost / arrive），而且你想“提问”或“否定”时，动作词自己跑不动，必须请出助动词 do / does / did 来帮忙！一旦请出它们，后面的动作词必须还原成光秃秃的原形！",
        examples: [
          {
            label: "规则 1：现在时提问否定用 do / does（第三人称单数用 does）",
            tokens: [["Where", "wh"], ["do", "aux"], ["you", "s"], ["come from?", "v"], ["｜ How much", "wh"], ["does", "aux"], ["it", "s"], ["cost?", "v"]],
            note: "看到空格后面已经是原形动词（come / cost / work），前面必须选 do / does，绝不能选 are / is！"
          },
          {
            label: "规则 2：否定时，原本的实义动词一个都不能丢！",
            tokens: [["He", "s"], ["doesn't", "wh"], ["have", "v"], ["a bath", "o"], ["every day.", "time"], ["｜ You", "s"], ["don't", "wh"], ["do", "v"], ["that.", "o"]],
            note: "doesn't 只是助动词，后面的 have / do 才是真正的动作（has 变回原形 have）。"
          },
          {
            label: "规则 3：过去时提问否定用 did / didn't（一用 did，动词立刻变回原形）",
            tokens: [["What time", "wh"], ["did", "aux"], ["the post", "s"], ["arrive?", "v"], ["｜ I", "s"], ["didn't", "wh"], ["go", "v"], ["out.", "o"]],
            note: "不能写成 What time arrived the post? 或 I didn't went out。"
          }
        ]
      },
      {
        heading: "四、新手四大高频雷区：为什么 be 和 do 绝不能叠在一起？",
        intro: "一个简单句只能有一套动词系统。下面这 4 句全都是真实高频错题，对照看一遍就能彻底避开：",
        examples: [
          {
            label: "雷区 1：She is knows ❌ → She knows ✅（be 和实义动词叠用）",
            tokens: [["She", "s"], ["knows", "v"], ["the way.", "o"], ["｜ She", "s"], ["wants", "v"], ["to go home.", "o"]],
            note: "know / want / like / remember 是心理状态词，不用进行时，更不能把 is 和 knows 叠在一起。"
          },
          {
            label: "雷区 2：I wasn't go ❌ → I didn't go / I haven't been ✅",
            tokens: [["I", "s"], ["didn't", "wh"], ["go", "v"], ["yesterday.", "time"], ["｜ I", "s"], ["haven't", "wh"], ["been", "v"], ["there.", "o"]],
            note: "wasn't 后面只能接名词、形容词、-ing 或过去分词，绝不能直接接动词原形 go！"
          },
          {
            label: "雷区 3：Did you invited? ❌ → Were you invited? ✅（被动语态误用 Did）",
            tokens: [["Were", "aux"], ["you", "s"], ["invited", "v"], ["last week?", "time"], ["｜ Why", "wh"], ["was", "aux"], ["it", "s"], ["sent?", "v"]],
            note: "“你被邀请了吗？”是被动语态，必须用 Were，不能用 Did。"
          },
          {
            label: "雷区 4：doesn't working ❌ → isn't working ✅（do 后误接 -ing）",
            tokens: [["She", "s"], ["isn't", "wh"], ["working", "v"], ["at the moment.", "time"], ["｜ She", "s"], ["doesn't", "wh"], ["work", "v"], ["on Sundays.", "time"]],
            note: "doesn't 后面永远只能接动词原形 work；此刻没在做（working）必须用 isn't。"
          }
        ]
      }
    ],
    tenseSvg: `<svg viewBox="0 0 660 225" class="grammar-svg" role="img" aria-label="英语时态全景九宫格">
      <rect x="8" y="8" width="644" height="208" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
      <!-- 列头 -->
      <text x="175" y="34" font-size="13" font-weight="700" fill="#b91c1c" text-anchor="middle">过去 (Past)</text>
      <text x="365" y="34" font-size="13" font-weight="700" fill="#1d4ed8" text-anchor="middle">现在 (Present)</text>
      <text x="555" y="34" font-size="13" font-weight="700" fill="#15803d" text-anchor="middle">将来 (Future)</text>
      <!-- 行头 -->
      <text x="22" y="76" font-size="12" font-weight="700" fill="#334155">一般态</text>
      <text x="22" y="92" font-size="10" fill="#64748b">事实/习惯</text>
      <text x="22" y="132" font-size="12" font-weight="700" fill="#334155">进行态</text>
      <text x="22" y="148" font-size="10" fill="#64748b">某刻正在做</text>
      <text x="22" y="188" font-size="12" font-weight="700" fill="#334155">完成态</text>
      <text x="22" y="204" font-size="10" fill="#64748b">结果/持续</text>

      <!-- 格子 -->
      <rect x="92" y="48" width="166" height="48" rx="8" fill="#fee2e2" stroke="#fca5a5"/>
      <text x="175" y="69" font-size="12" font-weight="700" fill="#991b1b" text-anchor="middle">I did / was (U10-12)</text>
      <text x="175" y="86" font-size="11" fill="#475569" text-anchor="middle">昨天做了（已结束）</text>

      <rect x="282" y="48" width="166" height="48" rx="8" fill="#dbeafe" stroke="#93c5fd"/>
      <text x="365" y="69" font-size="12" font-weight="700" fill="#1e40af" text-anchor="middle">I do / am (U1-2, 5-7)</text>
      <text x="365" y="86" font-size="11" fill="#475569" text-anchor="middle">平时习惯 / 客观事实</text>

      <rect x="472" y="48" width="166" height="48" rx="8" fill="#dcfce7" stroke="#86efac"/>
      <text x="555" y="69" font-size="12" font-weight="700" fill="#166534" text-anchor="middle">will / going to (U25-28)</text>
      <text x="555" y="86" font-size="11" fill="#475569" text-anchor="middle">将来打算 / 预测</text>

      <rect x="92" y="104" width="166" height="48" rx="8" fill="#fef3c7" stroke="#fcd34d"/>
      <text x="175" y="125" font-size="12" font-weight="700" fill="#92400e" text-anchor="middle">I was doing (U13-14)</text>
      <text x="175" y="142" font-size="11" fill="#475569" text-anchor="middle">过去某刻正在做</text>

      <rect x="282" y="104" width="166" height="48" rx="8" fill="#dbeafe" stroke="#93c5fd"/>
      <text x="365" y="125" font-size="12" font-weight="700" fill="#1e40af" text-anchor="middle">I am doing (U3-4, 8)</text>
      <text x="365" y="142" font-size="11" fill="#475569" text-anchor="middle">此刻正在做</text>

      <rect x="472" y="104" width="166" height="48" rx="8" fill="#dcfce7" stroke="#86efac"/>
      <text x="555" y="125" font-size="12" font-weight="700" fill="#166534" text-anchor="middle">I'm doing 约好 (U25)</text>
      <text x="555" y="142" font-size="11" fill="#475569" text-anchor="middle">已写进日程的安排</text>

      <rect x="92" y="160" width="166" height="48" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="175" y="181" font-size="11" font-weight="600" fill="#64748b" text-anchor="middle">过去完成 (中级扩展)</text>
      <text x="175" y="198" font-size="10" fill="#94a3b8" text-anchor="middle">过去的过去 had done</text>

      <rect x="282" y="160" width="166" height="48" rx="8" fill="#e0e7ff" stroke="#a5b4fc"/>
      <text x="365" y="181" font-size="12" font-weight="700" fill="#3730a3" text-anchor="middle">I have done (U15-20)</text>
      <text x="365" y="198" font-size="11" fill="#475569" text-anchor="middle">做到现在 / 看结果</text>

      <rect x="472" y="160" width="166" height="48" rx="8" fill="#f3e8ff" stroke="#d8b4fe"/>
      <text x="555" y="181" font-size="12" font-weight="700" fill="#6b21a8" text-anchor="middle">被动语态 (U21-22)</text>
      <text x="555" y="198" font-size="11" fill="#475569" text-anchor="middle">be + 过去分词（被做）</text>
    </svg>`
  },

  mistakeStories: [
    {
      id: "story-transform-summary",
      title: "专题汇总 · 《一套公式打通“疑问句变形 + 动词三态”》（U21–U24 集中错题总串讲）",
      topics: ["疑问句变形", "动词三态", "be与do", "不规则动词"],
      tag: "汇总专题：23.1–24.4 集中错题（陈述句变疑问 / be·have·do 搭配 / 不规则动词家族）",
      steps: [
        {
          scene: "第一部分 · 疑问句变形总原则（有 be 提 be，无 be 请 do）",
          phenomenon: "变疑问句不需要凭语感猜词，唯一标准是「先还原成陈述句」——看陈述句本身自带什么动词系统。",
          points: [
            {
              label: "情况 A：陈述句本身有 be 动词或 have（直接提前）",
              detail: "陈述句是 **Maria is working today.** / **These houses were built...** / **You were born...**。因为本身已有 be 动词，直接把第一个词提前，绝不用 do/does/did（如 **Is Maria working today?**，[[不能用 Does]]；**When were these houses built?**，[[不能用 have]]；**Where were you born?**）。"
            },
            {
              label: "情况 B：陈述句没有 be 也没有 have，只有实义动词（请出 do/does/did）",
              detail: "陈述句是 **You went out last night.**。实义动词自己不能提前，必须请出 **Did** 放在主语前，原动词变回原形 → **Did you go out last night?**（[[不能用 Were]]）。"
            }
          ],
          examples: [
            { tokens: [["Is", "aux"], ["Maria", "s"], ["working", "v"], ["today?", "time"]], zh: "错答 Does → 正解 Is（陈述句是 Maria is working.，已有 be 动词 is）" },
            { tokens: [["Is", "aux"], ["the sun", "s"], ["shining?", "v"]], zh: "错答 Does → 正解 Is（陈述句是 The sun is shining.，直接把 is 提前）" },
            { tokens: [["Did", "aux"], ["you", "s"], ["go out", "v"], ["last night?", "time"]], zh: "错答 Were → 正解 Did（陈述句是 You went out.，只有实义动词，请 Did + 原形 go）" },
            { tokens: [["Where", "wh"], ["were", "aux"], ["you", "s"], ["born?", "v"]], zh: "错答 have → 正解 were（be born 自带 be 动词 → 直接将 were 提前）" },
            { tokens: [["When", "wh"], ["were", "aux"], ["these houses", "s"], ["built?", "v"]], zh: "错答 have → 正解 were（When 问具体过去时间 + 被动语态，直接提 were）" },
            { tokens: [["How", "wh"], ["is", "aux"], ["this word", "s"], ["pronounced?", "v"]], zh: "错答 How this word is pronounced? → 直接疑问句必须把 is 提到主语前" }
          ]
        },
        {
          scene: "第二部分 · 动词后面到底变什么形？（盯住前面的“领路词”）",
          phenomenon: "同一个动词有原形、-ing、第2栏过去式、第3栏过去分词 4 种样子；用哪一种，完全由它前面的“领路词”和时间线索决定。",
          points: [
            {
              label: "1. do / does / did 后面 → 永远用「动词原形」",
              detail: "助动词已经替你扛了时态和单复数，后面的实义动词必须脱掉变形（Did you **go** out? / Does she **work**?）。"
            },
            {
              label: "2. be 动词后面 → 「-ing（主动正在做）」或「第 3 栏过去分词（被动）」",
              detail: "正在进行用 -ing：**Are you enjoying it?**（[[不能写 enjoy]]）；被动语态用第 3 栏：**was stolen / were woken up**（[[不能写 stole / waked]]）。"
            },
            {
              label: "3. have / has 后面 → 永远用「第 3 栏过去分词」",
              detail: "构成现在完成时必须用第 3 栏：**Have you eaten / seen / ridden / known / run?**（[[不能用第 2 栏 ate / saw / knew]]）。"
            },
            {
              label: "4. 无助动词 + yesterday / last year → 单独用「第 2 栏过去式」",
              detail: "陈述过去发生的事，直接用第 2 栏：**Yesterday I fell and hurt my leg. / My brother ran last year.**（[[不能写 fallen / hurted / runned]]）。"
            }
          ],
          examples: [
            { tokens: [["Are", "aux"], ["you", "s"], ["enjoying", "v"], ["it?", "o"]], zh: "错答 enjoy → 正解 enjoying（be + V-ing 构成现在进行时）" },
            { tokens: [["Have", "aux"], ["you", "s"], ["eaten / seen", "v"], ["it?", "o"]], zh: "错答 ate / saw → 正解 eaten / seen（have + 第 3 栏过去分词）" },
            { tokens: [["Rosa's bicycle", "s"], ["was", "aux"], ["stolen", "v"], ["last week.", "time"]], zh: "错答 was stole → 正解 was stolen（be 被动后必须用第 3 栏过去分词）" },
            { tokens: [["We", "s"], ["were", "aux"], ["woken up", "v"], ["by loud music.", "o"]], zh: "错答 waked up → 正解 woken up（wake - woke - woken）" },
            { tokens: [["Yesterday I", "time"], ["fell and hurt", "v"], ["my leg.", "o"]], zh: "错答 fallen / hurted → 正解 fell / hurt（yesterday 单独作谓语用第 2 栏过去式）" },
            { tokens: [["My brother", "s"], ["ran", "v"], ["in the marathon", "o"], ["last year.", "time"]], zh: "错答 runned → 正解 ran（last year 用第 2 栏过去式，绝无 runned）" }
          ]
        },
        {
          scene: "第三部分 · Unit 24 高频错题不规则动词“家族速记”",
          phenomenon: "不规则动词不是乱变的，同一家族的元音和结尾变化规律高度一致，按声音成串记最快。",
          points: [
            {
              label: "1. i - a - u 家族（过去式变 a，分词变 u）",
              detail: "**drink → drank → drunk**（[[无 drinken]]）｜ **swim → swam → swum**（[[无 swimmed]]）"
            },
            {
              label: "2. A - B - A 回归家族（分词变回原形）",
              detail: "**run → ran → run**（[[无 runned]]）｜ **come → came → come**"
            },
            {
              label: "3. A - A - A / A - B - B 同形家族（过去式与分词相同）",
              detail: "**hurt → hurt → hurt**（[[无 hurted]]）｜ **sit → sat → sat** ｜ **catch → caught → caught** ｜ **understand → understood → understood**"
            },
            {
              label: "4. 双写辅音 + en 家族 & -ew / -own 家族",
              detail: "**write → wrote → written** ｜ **ride → rode → ridden** ｜ **forget → forgot → forgotten** ｜ **know → knew → known**"
            }
          ],
          examples: [
            { tokens: [["drink", "v"], ["→ drank", "v"], ["→ drunk", "v"]], zh: "i - a - u 家族（同 swim → swam → swum，无 drinken / swimmed）" },
            { tokens: [["write", "v"], ["→ wrote", "v"], ["→ written", "v"]], zh: "双写辅音 + en 家族（同 ride → rode → ridden / forget → forgot → forgotten）" },
            { tokens: [["run", "v"], ["→ ran", "v"], ["→ run", "v"]], zh: "A - B - A 回归家族（同 come → came → come，无 runned）" },
            { tokens: [["catch", "v"], ["→ caught", "v"], ["→ caught", "v"]], zh: "-aught / -ood 家族（同 understand → understood，无 catched）" },
            { tokens: [["hurt", "v"], ["→ hurt", "v"], ["→ hurt", "v"]], zh: "A - A - A 不变家族（同 cut / hit，无 hurted）" },
            { tokens: [["know", "v"], ["→ knew", "v"], ["→ known", "v"]], zh: "-ew / -own 家族（同 blow → blew → blown）" }
          ]
        }
      ],
      grammarBlocks: [
        {
          title: "语法高亮块 1：疑问句变形“唯一开关”",
          rule: "先看陈述句有没有 be / have：有就提第一个词（Is Maria working? / Have you seen it? / Where were you born?）；没有（只有实义动词）才请 do/does/did（Did you go out?）。",
          contrast: "✗ Does Maria working? / Were you go out? / Where have you born? → ✓ Is Maria working? / Did you go out? / Where were you born?"
        },
        {
          title: "语法高亮块 2：过去式(第2栏) vs 过去分词(第3栏) 分工铁律",
          rule: "第 2 栏（fell, ran, swam, stole, saw, ate）只能单独用在“过去发生的事”；只要前面站着 have/has 或 be（被动），必须立刻换成第 3 栏（fallen, run, swum, stolen, seen, eaten）。",
          contrast: "✗ Have you ate/saw? / was stole / Yesterday I fallen → ✓ Have you eaten/seen? / was stolen / Yesterday I fell"
        }
      ]
    },
    {
      id: "story-be-do",
      title: "故事 1 · 《老友重逢的咖啡馆》：彻底分清 be 和 do，不再把动词叠在一起",
      topics: ["be与do", "动词叠用", "被动语态"],
      tag: "专治：助动词误用 / 动词叠用 / 状态动词（自测4-4, 8.2-6, 20.3-10, 21.1-15, 22.3-3）",
      steps: [
        {
          scene: "第一段 · 刚进门就问家乡和近况",
          text: "周末我在咖啡馆遇见一位老朋友。我想问他“你从哪里来？”，因为后面已经有实义动词原形 **come**，所以必须请助动词 do：Where do you come from?（[[不能写成 Where are you come from?]]）。聊起他妹妹，她说她知道怎么去车站——**She knows the way**（know 是心理状态词，不用进行时，更[[不能把 is 和 knows 叠在一起写成 She is knows]]）。我又问他“你去过巴黎吗？”，他说没去过：**I haven't been there**（括号动词是 be 不是 go，[[不能写成 I wasn't go]]）。",
          tokens: [["Where", "wh"], ["do", "aux"], ["you", "s"], ["come from?", "v"], ["｜ She", "s"], ["knows", "v"], ["the way.", "o"], ["｜ I", "s"], ["haven't", "wh"], ["been", "v"], ["there.", "o"]],
          zh: "“你从哪来？”（do + 原形 come）｜“她知道路。”（单数 knows）｜“我没去过那里。”（haven't been）"
        },
        {
          scene: "第二段 · 聊到此刻的工作与上周的派对",
          text: "他妹妹是一名牙医，但此刻（at the moment）她没在工作——前半句职业用一般现在时，后半句“此刻没在做”必须切换到 **She isn't working at the moment**（[[绝不能写成 doesn't working]]，因为 doesn't 后面只能接原形 work）。聊起上周 Jon 的派对，他问我：“你上周被邀请了吗？” 因为“被邀请”是被动语态，已经自带了 be 动词，只能说 **Were you invited to Jon's party last week?**（[[绝不能用 Did you invited?]]）。离开时他说家里的洗衣机之前坏了但现在好了：**It has been repaired**（完成时被动只能是 has been，[[英语里不存在 is been]]）。",
          tokens: [["She", "s"], ["isn't", "wh"], ["working", "v"], ["at the moment.", "time"], ["｜ Were", "aux"], ["you", "s"], ["invited?", "v"], ["｜ It", "s"], ["has been", "aux"], ["repaired.", "v"]],
          zh: "“她此刻没在工作。”｜“你被邀请了吗？”｜“它已经修好了。”"
        }
      ],
      grammarBlocks: [
        {
          title: "语法高亮块 1：一个简单句只能有一套动词系统",
          rule: "be 动词（am/is/are/was/were）负责“状态、-ing、被动”；助动词 do/does/did 只负责“实义动作原形的提问和否定”。二者不能同时挤在同一个谓语位置。",
          contrast: "✗ She is knows / I wasn't go / doesn't working → ✓ She knows / I haven't been / isn't working"
        },
        {
          title: "语法高亮块 2：被动语态绝不用 Did，也没有 is been",
          rule: "被动语态靠 be 动词本身提问（Were you invited?）；现在完成时被动固定为 has/have been + 过去分词（It has been repaired.）。",
          contrast: "✗ Did you invited? / It is been repaired. → ✓ Were you invited? / It has been repaired."
        }
      ]
    },
    {
      id: "story-subject",
      title: "故事 2 · 《海滩上的周末》：到底谁才是真正的主语？",
      topics: ["主谓一致", "指代与冠词"],
      tag: "专治：主谓一致 / 指代回指 / 泛指（1.3-4, 1.6-5, 5.4-4, U7, 21.3-3, 22.3-9）",
      steps: [
        {
          scene: "第一段 · 露台上的椅子、钻石与孩子",
          text: "周日我带家人去海边餐厅。露台上的这些椅子不太好看，但它们坐着很舒服：**These chairs aren't beautiful, but they are comfortable**（主语是 these chairs，后半句用 **they** 回指；[[不能用 there're]]，因为 there are 表示“某地有某物”，后面必须接名词）。邻桌有人在聊首饰，我说了一句常识：**Diamonds aren't cheap**（钻石很贵，而且 diamonds 泛指所有钻石，[[前面不能加 the]]）。旁边几个小孩在吃甜点：**Children usually like chocolate**（children 是复数，等于 they，动词用原形 like，不加 -s）。",
          tokens: [["These chairs", "s"], ["aren't beautiful, but", "o"], ["they", "s"], ["are", "aux"], ["comfortable.", "o"], ["｜ Children", "s"], ["usually", "time"], ["like", "v"], ["chocolate.", "o"]],
          zh: "“这些椅子不好看，但它们很舒服。”｜“孩子们通常喜欢巧克力。”"
        },
        {
          scene: "第二段 · 找准真正主语，别被修饰词骗了",
          text: "我妹妹也来了，有人问：“**Does your sister work here?**” 注意！虽然有 your，但 your 只是“你的”，真正的主语是 **sister（等于 she）**，所以用 **Does** 而不是 Do！这时我们看到河里有人：**Somebody is swimming in the river**（somebody 指“某一个人”，永远当单数用 is；同理，**Does somebody in this room speak Chinese?** 里 in this room 只是地点修饰，主语还是 somebody）。最后我们要写明信片，要知道 **Paper is made from wood**（paper 不可数，当单数用 is）。不幸的是，离开海滩时我发现 **My sunglasses were stolen yesterday**（sunglasses 成双成对永远是复数，用 were）。",
          tokens: [["Does", "aux"], ["your sister", "s"], ["work?", "v"], ["｜ Somebody", "s"], ["is", "aux"], ["swimming.", "v"], ["｜ Paper", "s"], ["is", "aux"], ["made from wood.", "v"]],
          zh: "“你妹妹在这里工作吗？”｜“有人在游泳。”｜“纸是木头做的。”"
        }
      ],
      grammarBlocks: [
        {
          title: "语法高亮块 1：找真主语“去修饰”口诀",
          rule: "去掉 your/my（修饰）和 in this room（地点修饰）后再看核心词：sister/somebody/paper/football → 单数（is/was/does）；children/parents/shoes/sunglasses → 复数（are/were/do）。",
          contrast: "✗ Somebody are / Paper are made / Her parents was → ✓ Somebody is / Paper is made / Her parents were"
        },
        {
          title: "语法高亮块 2：泛指不加 the，回指用 they",
          rule: "泛指一类事物（Diamonds aren't cheap / I like music）不加 the；前句已出现复数主语，后句接形容词时用 they are，不用 there are。",
          contrast: "✗ The diamonds are cheap / there're comfortable → ✓ Diamonds aren't cheap / they are comfortable"
        }
      ]
    },
    {
      id: "story-time-order",
      title: "故事 3 · 《修车厂与老自行车》：昨天、此刻与疑问句语序",
      topics: ["时态冲突", "疑问句语序", "被动语态"],
      tag: "专治：时态冲突 / 疑问句语序（2.2-9, 20.1-5, 20.2-8, 21.1-7, 22.3-4, 22.3-7）",
      steps: [
        {
          scene: "第一段 · “昨天”和“昨晚”把完成时彻底锁死",
          text: "昨天我穿了新买的外套：**I wore it yesterday**（只要出现 **yesterday**，就必须用一般过去时 **wore**，[[绝不能用 I've worn it yesterday]]）。晚上朋友问我：“你昨晚去哪儿了？” 英文是 **Where were you last night?**（注意：have been 里的动词是 be，退回一般过去时是 were you，[[不能写成 Where have you been last night?]] 或 [[Where did you have last night?]]）。今天我去取修好的洗衣机，老板说昨天下午就修好了：**The washing machine was repaired yesterday afternoon**（看到 yesterday afternoon，同样[[不能用 has been repaired]]）。",
          tokens: [["I", "s"], ["wore", "v"], ["it", "o"], ["yesterday.", "time"], ["｜ It", "s"], ["was", "aux"], ["repaired", "v"], ["yesterday afternoon.", "time"]],
          zh: "“我昨天穿了它。”｜“洗衣机是昨天下午修好的。”"
        },
        {
          scene: "第二段 · 直接提问时，把第一个 be 动词拎到主语前面",
          text: "在修车厂前台，我看见一辆很老的自行车，于是问老板：“**When was the bicycle invented?**（自行车是什么时候发明的？）” 记住直接提问的语序：疑问词 + be 动词 + 主语 + 过去分词，[[绝不能写成 When the bridge was built?]] 或 [[How this word is pronounced?]]。我想用一下前台电脑，先问一句：“**Is the computer being used at the moment?**（这台电脑此刻正在被用吗？）” 这里只需把第一个助动词 **Is** 提前到 the computer 前面，**being used** 留在后面不动。",
          tokens: [["How", "wh"], ["is", "aux"], ["this word", "s"], ["pronounced?", "v"], ["｜ Is", "aux"], ["the computer", "s"], ["being", "aux"], ["used", "v"], ["at the moment?", "time"]],
          zh: "“这个词怎么发音？”｜“这台电脑此刻正在被用吗？”"
        }
      ],
      grammarBlocks: [
        {
          title: "语法高亮块 1：现在完成时绝不与具体过去时间连用",
          rule: "一旦句中出现 yesterday、last night、last week、ago、When...? 等已结束的过去时间，has/have 必须退场，改用一般过去时（wore / were / was repaired）。",
          contrast: "✗ I've worn it yesterday / has been repaired yesterday → ✓ I wore it yesterday / was repaired yesterday"
        },
        {
          title: "语法高亮块 2：直接疑问句必须“be 提前”",
          rule: "一般疑问句把第一个 be 提到主语前；特殊疑问句则是「疑问词 + be + 主语 + 其余部分」（间接问句 Do you know where... 才不倒装）。",
          contrast: "✗ Why you are late? / How this word is pronounced? → ✓ Why are you late? / How is this word pronounced?"
        }
      ]
    }
  ],

  tagGuides: {
    "主谓一致": {
      summary: "先找真正的主语再选单复数：somebody、不可数名词（paper, football）、your sister 用单数（is/was/does）；parents、children、shoes、sunglasses 用复数（are/were/do）。",
      example: "✗ Somebody are... / Paper are made... → ✓ Somebody is... / Paper is made..."
    },
    "助动词误用": {
      summary: "分清 be 动词和助动词 do/does/did/have：实义动词原形前用 do/does/did；被动语态全靠 be 动词，绝不用 did，也不存在 is been / are been。",
      example: "✗ Where are you come from? / It is been repaired. → ✓ Where do you come from? / It has been repaired."
    },
    "疑问句语序": {
      summary: "直接提问时必须把 be 动词或助动词（do/does/did）提到主语前面：疑问词 + be/助动词 + 主语 + 其余部分。",
      example: "✗ Why you are late? / How this word is pronounced? → ✓ Why are you late? / How is this word pronounced?"
    },
    "时态冲突": {
      summary: "铁律：现在完成时（has/have done 或 has/have been）绝对不能和 yesterday、last night、last week、ago、When 等已结束的过去时间连用。",
      example: "✗ I've worn it yesterday. / It has been repaired last week. → ✓ I wore it yesterday. / was repaired last week."
    },
    "时态语境": {
      summary: "先看画面再选时态：now / at the moment 用进行时；背景正在进行用 was doing，突然打断用 did；已结束的时间段用过去时，到现在的结果用完成时。",
      example: "✗ She doesn't listen at the moment. → ✓ She isn't listening at the moment."
    },
    "状态动词": {
      summary: "want、like、know、understand、remember 这类心理/状态动词不用进行时，第三人称单数直接加 -s。",
      example: "✗ She is wanting... / She is knows... → ✓ She wants... / She knows..."
    },
    "不规则动词": {
      summary: "一般过去时用第 2 栏（过去式），现在完成时和被动语态必须用第 3 栏（过去分词），不要混用也不要硬套 -ed / -en。",
      example: "✗ was stole / hitted / losed / speaken → ✓ was stolen / hit / lost / spoken"
    },
    "动词叠用": {
      summary: "一个简单句的谓语位置不能把两个独立动词直接叠在一起（如 is + knows、wasn't + go），也不能漏掉原本的实义动词。",
      example: "✗ She is knows / I wasn't go / You don't the same thing. → ✓ She knows / I haven't been / You don't do..."
    },
    "被动语态": {
      summary: "核心结构永远是「be + 过去分词」。当主语是动作承受者时（如车被修、信被寄），必须用被动语态。",
      example: "✗ Cars repaired here. → ✓ Cars are repaired here."
    },
    "漏掉be动词": {
      summary: "被动语态或形容词作表语时不能省略 be 动词（am/is/are/was/were/been）。",
      example: "✗ How much these oranges? / where cars repaired → ✓ How much are these oranges? / where cars are repaired"
    },
    "拼写与冠词": {
      summary: "注意双写规则（重读闭音节才双写，listening 不双写）、泛指复数不加 the（Diamonds aren't cheap）、以及 wasn't / houses 等拼写细节。",
      example: "✗ listenning / The diamonds / wan't → ✓ listening / Diamonds / wasn't"
    },
    "词义搭配": {
      summary: "注意习惯用语与词义区分：递东西用 Here's...；主语回指用 they're 而不是 there're；割草是 cut 不是 clean。",
      example: "✗ It's your coat.（递给别人时） → ✓ Here's your coat."
    },
    "词形变化": {
      summary: "规则动词构成被动或完成时，别漏掉词尾 -ed。",
      example: "✗ What were they being call? → ✓ What are they called?"
    }
  },

  connections: [
    {
      id: "conn-sentence-grow",
      type: "evolution",
      title: "一句话是怎么从“极简主干”长出“修饰成分”的？",
      subtitle: "分析句子先抓主干（谁 + 怎么了），剩下的时间、地点、方式全都是修饰",
      relatedUnits: [1, 10, 21, 22],
      steps: [
        {
          stage: "1. 最简主干",
          tokens: [["A phone", "s"], ["is", "aux"], ["stolen.", "v"]],
          explain: "只有主干：主语(A phone) + be动词(is) + 核心动作(stolen)。意思是“手机被偷了”（一般事实）。"
        },
        {
          stage: "2. 切换时间",
          tokens: [["My phone", "s"], ["was", "aux"], ["stolen.", "v"]],
          explain: "主干不变，只把 is 换成 was，整句话瞬间切换到过去。"
        },
        {
          stage: "3. 加上地点修饰",
          tokens: [["My sunglasses", "s"], ["were", "aux"], ["stolen", "v"], ["at the beach.", "o"]],
          explain: "主语换复数(sunglasses → were)，后面接地点修饰 at the beach（不影响主干结构）。"
        },
        {
          stage: "4. 加上时间修饰",
          tokens: [["My sunglasses", "s"], ["were", "aux"], ["stolen", "v"], ["at the beach", "o"], ["yesterday.", "time"]],
          explain: "加上具体过去时间 yesterday（修饰），它反过来锁定前面主干只能用 were，不能用 have been。"
        }
      ]
    },
    {
      id: "conn-be-matrix",
      type: "matrix",
      title: "什么时候用 is / are / was / were / has been / is being？",
      subtitle: "把 Unit 1、10、20、21、22 的核心选择串成一张横向对照表（附情景小故事）",
      relatedUnits: [1, 10, 20, 21, 22],
      steps: [
        {
          stage: "情景小故事：《办公楼里的周一上午》——把这 6 种形式一次用全",
          tokens: [["The office", "s"], ["is", "aux"], ["cleaned", "v"], ["every day.", "time"], ["｜ Two rooms", "s"], ["were", "aux"], ["damaged", "v"], ["last week.", "time"], ["｜ The computer", "s"], ["is being", "aux"], ["used", "v"], ["now.", "time"], ["｜ The printer", "s"], ["has been", "aux"], ["repaired.", "v"]],
          explain: "周一早上你走进公司：日常规律是「办公室每天被打扫」(is cleaned，单数常态)；上周发生火灾「有两间房受损了」(were damaged，复数+过去时间 last week)；你走到工位想用电脑，同事说「电脑此刻正在被用」(is being used，此刻进行)；不过旁边的打印机「已经修好了，现在能用了」(has been repaired，强调现在的结果)。"
        }
      ],
      columns: ["结构", "核心画面 / 信号词", "主语单复数", "经典例句"],
      rows: [
        ["is + 过去分词", "现在常态 / 客观事实（every day）", "单数 / 不可数（Paper, Football）", "Paper is made from wood."],
        ["are + 过去分词", "现在常态 / 客观事实", "复数（cars, languages）", "How many languages are spoken in Switzerland?"],
        ["was + 过去分词", "过去某时发生（yesterday, last week, ago）", "单数 / 不可数", "The washing machine was repaired yesterday afternoon."],
        ["were + 过去分词", "过去某时发生（yesterday, When...?）", "复数（parents, sunglasses, two of...）", "Two of the rooms were damaged."],
        ["is/are being + 过去分词", "此时此刻正在被做（at the moment, now）", "单数 is / 复数 are", "Is the computer being used at the moment?"],
        ["has/have been + 过去分词", "已经做完、现在看结果（yet, just, OK now）", "单数 has / 复数 have", "The washing machine was broken, but it's OK now. It has been repaired."]
      ]
    },
    {
      id: "conn-question-order",
      type: "evolution",
      title: "疑问句是怎么跨越时态、语态和 do/be 一步步“倒装”的？",
      subtitle: "总口诀：只把“第一个助动词 / be 动词”拎到主语前面；如果句中没有助动词，就请 do/does/did 站在主语前面，原动词变回原形。",
      relatedUnits: [2, 4, 7, 12, 21, 22, 44, 45, 49],
      steps: [
        {
          stage: "1. 专门讲透「do / does / did」的倒装（句中没有 be 时）",
          tokens: [["Where", "wh"], ["do", "aux"], ["you", "s"], ["come from?", "v"], ["｜ Does", "aux"], ["your sister", "s"], ["live", "v"], ["in London?", "o"], ["｜ What time", "wh"], ["did", "aux"], ["the post", "s"], ["arrive?", "v"], ["｜ When", "wh"], ["do", "aux"], ["they", "s"], ["do", "v"], ["homework?", "o"]],
          explain: "只要陈述句里只有实义动词（come / lives / arrived / do homework），变疑问句就必须请出 do / does / did 站在主语前面，同时后面的动词必须脱掉 -s 和 -ed 变回原形：① You come from Canada. → Where do you come from?；② Your sister lives in London. → Does your sister live in London?（lives 变回 live）；③ The post arrived at 9. → What time did the post arrive?（arrived 变回 arrive，绝不写 What time arrived the post?）；④ They do homework. → When do they do homework?（第一个 do 是助动词，第二个 do 是实义动词“做”）。"
        },
        {
          stage: "2. 同一主语「your sister」跨越 be 状态、一般现在 do、进行时 be -ing",
          tokens: [["Is", "aux"], ["your sister", "s"], ["a nurse?", "o"], ["｜ Where", "wh"], ["does", "aux"], ["your sister", "s"], ["work?", "v"], ["｜ What", "wh"], ["is", "aux"], ["your sister", "s"], ["doing?", "v"]],
          explain: "① 问身份（无动作）：Your sister is a nurse. → 直接提 Is。 ② 问平时工作（实义动作 work）：没有 be，请出 does，work 保持原形（绝不写 Where is your sister work?）。 ③ 问此刻正在干嘛：Your sister is working. → 直接提 is，doing 留后面。"
        },
        {
          stage: "3. 「the car / computer」跨越主动过去 did 与三种被动语态",
          tokens: [["When", "wh"], ["did", "aux"], ["they", "s"], ["repair", "v"], ["the car?", "o"], ["｜ When", "wh"], ["was", "aux"], ["the car", "s"], ["repaired?", "v"]],
          explain: "同样问“什么时候修车”：主动句（They repaired the car.）没有 be，必须请出 did，repair 还原原形；被动句（The car was repaired.）自带 was，直接提 was，repaired 留后面（绝不能用 Did）！"
        },
        {
          stage: "4. 被动进行时 & 被动完成时：只提“第一个词”，后面的全留在主语后面！",
          tokens: [["Is", "aux"], ["the computer", "s"], ["being", "aux"], ["used", "v"], ["at the moment?", "time"], ["｜ Has", "aux"], ["the car", "s"], ["been", "aux"], ["repaired", "v"], ["yet?", "time"]],
          explain: "陈述句是 The computer is being used / The car has been repaired。变疑问句只把最前面的 Is / Has 拎到主语前，being used 和 been repaired 原封不动留在主语后面！"
        },
        {
          stage: "5. 两个“不倒装”的特殊例外（最容易踩坑）",
          tokens: [["Who", "s"], ["saw", "v"], ["you?", "o"], ["｜ Do you know", "o"], ["where", "wh"], ["she", "s"], ["lives?", "v"]],
          explain: "① Who/What 本身做主语时（谁看见你？），不倒装也不加 did；② 前面加上了 Do you know / I don't know 变成间接问句，后面立刻恢复“主语 + 动词”正常语序（不能写 where does she live?）。"
        }
      ],
      columns: ["时态 / 语态", "陈述句原形", "疑问句倒装（只动第一个词）", "核心规则"],
      rows: [
        ["be 现在/过去状态 (U2/10)", "You were at home last night.", "Where were you last night?", "无实义动作 → 直接提 be，不用 did"],
        ["一般现在实义动词 (U7)", "Your sister works in London.", "Where does your sister work?", "无 be → 请出 do/does，动词还原原形"],
        ["一般过去实义动词 (U12)", "They repaired the car yesterday.", "When did they repair the car?", "无 be → 请出 did，动词还原原形"],
        ["现在进行时 (U4)", "She is working at the moment.", "Is she working at the moment?", "只提 is，working 留在主语后面"],
        ["一般现在/过去被动 (U21)", "This word is pronounced like this.", "How is this word pronounced?", "被动自带 be → 直接提 is/was，绝不用 did"],
        ["现在进行时被动 (U22)", "The computer is being used now.", "Is the computer being used now?", "只提第一个 Is，being used 留在后面"],
        ["现在完成时被动 (U22)", "The car has been repaired.", "Has the car been repaired yet?", "只提第一个 Has，been repaired 留在后面"]
      ]
    },
    {
      id: "conn-do-vs-be",
      type: "matrix",
      title: "什么时候用 do / does / did，什么时候用 am / is / are / was / were？",
      subtitle: "解决 U1 ~ U14 最核心的混淆：看后面跟的是“动作原形”还是“状态/-ing/被动”（附情景小故事）",
      relatedUnits: [1, 2, 6, 7, 8, 12],
      steps: [
        {
          stage: "情景小故事：《周六早上约朋友》——1 分钟分清 do 和 be",
          tokens: [["Where", "wh"], ["were", "aux"], ["you", "s"], ["last night?", "time"], ["｜ Did", "aux"], ["you", "s"], ["go", "v"], ["out?", "o"], ["｜ What", "wh"], ["does", "aux"], ["your sister", "s"], ["do?", "v"], ["｜ She", "s"], ["isn't", "wh"], ["working", "v"], ["now.", "time"]],
          explain: "周六早上你给朋友打电话：“昨晚你在哪？”(没动作问位置 → Where were you last night?，绝不是 did you have)，“你昨晚出门了吗？”(有动作 go → Did you go out?)。聊到他妹妹：“她是做什么的？”(职业 → What does your sister do?，后面 do 是“做”)，“她周末上班吗？”(有动作 work → Does she work?)，“那她此刻在上班吗？”(正在进行 → Is she working now? No, she isn't working at the moment.，绝不是 doesn't working)。"
        }
      ],
      columns: ["助动词 / be", "后面必须接什么", "典型场景", "错题对照"],
      rows: [
        ["do / does / did", "动词原形（work, come, cost, arrive）", "一般现在/过去时的习惯、职业、事实", "What does your sister do?（不是 are）"],
        ["don't / doesn't / didn't", "动词原形（have, do, work）", "一般现在/过去时的否定", "He doesn't have a bath.（不是 hasn't）"],
        ["am / is / are", "形容词 / 名词 / 动词-ing", "描述状态，或此刻正在进行", "She isn't working at the moment.（不是 doesn't working）"],
        ["was / were", "形容词 / 动词-ing / 过去分词", "过去状态、过去正在做、过去被动", "Where were you last night?（不是 did you have）"]
      ]
    }
  ],

  groupOverviews: [],
  units: [],

  mistakes: [
    // ===== U1 (2026-11-29) =====
    {
      id: "u1-1.3-8",
      unit: 1,
      exercise: "1.3 #8",
      date: "2026-11-29",
      prompt: "'___ your coat.' 'Oh, thank you very much.'",
      userAnswer: "It's",
      correctAnswer: "Here's / Here is your coat.",
      tokens: [["Here", "o"], ["is", "aux"], ["your coat.", "s"]],
      reason: "把东西递给人时用 Here's ...（给你）；It's your coat 只是在说“这是你的外套”。",
      tags: ["词义搭配"],
      verbs: []
    },
    {
      id: "u1-1.3-4",
      unit: 1,
      exercise: "1.3 #4",
      date: "2026-11-29",
      prompt: "These chairs aren't beautiful, but ___ comfortable.",
      userAnswer: "there're",
      correctAnswer: "they're comfortable.",
      tokens: [["they", "s"], ["are", "aux"], ["comfortable.", "o"]],
      reason: "前句主语是 these chairs，后半句用 they 回指；there are 表示“有”，后面要接名词，不能直接接 comfortable。",
      tags: ["词义搭配"],
      verbs: []
    },
    {
      id: "u1-1.6-5",
      unit: 1,
      exercise: "1.6 #5",
      date: "2026-11-29",
      prompt: "(diamonds / cheap) 按真实情况写句子。",
      userAnswer: "The diamonds are cheap.",
      correctAnswer: "Diamonds aren't cheap.",
      tokens: [["Diamonds", "s"], ["aren't", "wh"], ["cheap.", "o"]],
      reason: "钻石很贵要用否定句；且 diamonds 泛指所有钻石，不加 the。",
      tags: ["拼写与冠词"],
      verbs: []
    },

    // ===== U2 (2026-11-30) =====
    {
      id: "u2-2.2-9",
      unit: 2,
      exercise: "2.2 #9",
      date: "2026-11-30",
      prompt: "(you / are / late / why)",
      userAnswer: "Why you are late?",
      correctAnswer: "Why are you late?",
      tokens: [["Why", "wh"], ["are", "aux"], ["you", "s"], ["late?", "o"]],
      reason: "陈述句是 You are late. 句中本身有 be 动词 are，变特殊疑问句要把 are 提到主语 you 前面、Why 放最前 → Why are you late?（不能保留陈述语序 Why you are late?）。",
      summary: "直接提问的特殊疑问句语序为「疑问词 + be/助动词 + 主语 + 其余部分」；Why you are late 只用于间接问句（如 I don't know why you are late.）。",
      tags: ["疑问句语序"],
      verbs: []
    },
    {
      id: "u2-2.3-7",
      unit: 2,
      exercise: "2.3 #7",
      date: "2026-11-30",
      prompt: "___ your new shoes? Black.",
      userAnswer: "What colour is",
      correctAnswer: "What colour are your new shoes?",
      tokens: [["What colour", "wh"], ["are", "aux"], ["your new shoes?", "s"]],
      reason: "陈述句是 Your new shoes are black. 句中本身有 be 动词 are（shoes 为复数），变特殊疑问句把 are 提前 → What colour are your new shoes?。",
      summary: "陈述句含 be 动词时直接将 be 提前；be 动词单复数由主语决定（shoes 是复数用 are）。",
      tags: ["主谓一致"],
      verbs: []
    },
    {
      id: "u2-2.3-4",
      unit: 2,
      exercise: "2.3 #4",
      date: "2026-11-30",
      prompt: "___ these oranges? £1.50 a kilo.",
      userAnswer: "How much these oranges?",
      correctAnswer: "How much are these oranges?",
      tokens: [["How much", "wh"], ["are", "aux"], ["these oranges?", "s"]],
      reason: "陈述句是 These oranges are £1.50 a kilo. 句中本身有 be 动词 are，变特殊疑问句把 are 提到主语 these oranges 前面 → How much are these oranges?（不能省略 are）。",
      summary: "英语句子不能没有谓语动词；陈述句含 be 动词时，疑问句须将 be 置于主语之前。",
      tags: ["漏掉be动词"],
      verbs: []
    },

    // ===== U3 (2026-12-01) =====
    {
      id: "u3-3.2-4",
      unit: 3,
      exercise: "3.2 #4",
      date: "2026-12-01",
      prompt: "Look! Somebody ___ in the river.",
      userAnswer: "Somebody are swimming.",
      correctAnswer: "Somebody is swimming.",
      tokens: [["Somebody", "s"], ["is", "aux"], ["swimming", "v"], ["in the river.", "o"]],
      reason: "somebody 指“某一个人”，语法上当单数，和 he/she/it 一样用 is。",
      tags: ["主谓一致"],
      verbs: []
    },
    {
      id: "u3-3.4-7",
      unit: 3,
      exercise: "3.4 #7",
      date: "2026-12-01",
      prompt: "(I / listen / to music)",
      userAnswer: "listenning（把 n 双写）",
      correctAnswer: "I'm listening to music.",
      tokens: [["I", "s"], ["am", "aux"], ["listening", "v"], ["to music.", "o"]],
      reason: "listen 重音在第一音节 LIS，末尾不重读，不双写 n，直接加 -ing。",
      tags: ["拼写与冠词"],
      verbs: []
    },

    // ===== U5 (2026-12-01) =====
    {
      id: "u5-5.4-4",
      unit: 5,
      exercise: "5.4 #4",
      date: "2026-12-01",
      prompt: "(like / chocolate / children / usually)",
      userAnswer: "Children usually likes chocolate.",
      correctAnswer: "Children usually like chocolate.",
      tokens: [["Children", "s"], ["usually", "time"], ["like", "v"], ["chocolate.", "o"]],
      reason: "children 是 child 的不规则复数，等于 they，不是第三人称单数，动词用原形 like。",
      tags: ["主谓一致"],
      verbs: []
    },

    // ===== U6 (2026-12-01) =====
    {
      id: "u6-6.1-5",
      unit: 6,
      exercise: "6.1 #5",
      date: "2026-12-01",
      prompt: "He has a bath every day. 写成否定句。",
      userAnswer: "He hasn't a bath every day.",
      correctAnswer: "He doesn't have a bath every day.",
      tokens: [["He", "s"], ["doesn't", "wh"], ["have", "v"], ["a bath", "o"], ["every day.", "time"]],
      reason: "have a bath 是动作“洗澡”，否定用 doesn't + 原形 have，不能用 hasn't。",
      tags: ["助动词误用"],
      verbs: []
    },
    {
      id: "u6-6.1-6",
      unit: 6,
      exercise: "6.1 #6",
      date: "2026-12-01",
      prompt: "You do the same thing every day. 写成否定句。",
      userAnswer: "You don't the same thing every day.",
      correctAnswer: "You don't do the same thing every day.",
      tokens: [["You", "s"], ["don't", "wh"], ["do", "v"], ["the same thing", "o"], ["every day.", "time"]],
      reason: "don't 里的 do 只是助动词，后面的实义动词 do（做）必须保留。",
      tags: ["动词叠用"],
      verbs: []
    },

    // ===== U7 (2026-12-02) =====
    {
      id: "u7-concept-1",
      unit: 7,
      exercise: "概念 1",
      date: "2026-12-02",
      prompt: "为什么 your brother / your sister 是第三人称？",
      userAnswer: "看到 your 就想成 you，用 do。",
      correctAnswer: "Does your brother ...? / Does your sister ...?",
      tokens: [["Does", "aux"], ["your sister", "s"], ["work", "v"], ["here?", "o"]],
      reason: "陈述句是 Your brother/sister works here. 句中没有 be 动词，只有实义动词 works，变疑问句必须请出助动词 does 放到主语前（your 只是“你的”，真正主语是 brother/sister，等于 he/she）→ Does your sister work here?。",
      summary: "一般现在时陈述句中若只有实义动词（无 be 动词），变疑问句须借助 do / does 置于主语前；第三人称单数用 does，实义动词还原原形。",
      tags: ["主谓一致"],
      verbs: []
    },
    {
      id: "u7-concept-2",
      unit: 7,
      exercise: "概念 2",
      date: "2026-12-02",
      prompt: "they 为什么是第三人称？疑问句用 do 还是 does？",
      userAnswer: "以为用 do 就不是第三人称。",
      correctAnswer: "they 是第三人称复数，疑问句用 do。",
      tokens: [["Do", "aux"], ["they", "s"], ["work", "v"], ["here?", "o"]],
      reason: "陈述句是 They work here. 句中没有 be 动词，只有实义动词 work，主语 they 为第三人称复数，变疑问句须请出助动词 do → Do they work here?。",
      summary: "一般现在时疑问句用 do 还是 does 取决于主语单复数：第三人称单数（he/she/it）用 does，其余（I/we/you/they）一律用 do。",
      tags: ["主谓一致"],
      verbs: []
    },

    // ===== U8 (2026-12-03) =====
    {
      id: "u8-8.2-4",
      unit: 8,
      exercise: "8.2 #4",
      date: "2026-12-03",
      prompt: "'What ___ your sister ___?' 'She's a dentist.'",
      userAnswer: "are",
      correctAnswer: "What does your sister do?",
      tokens: [["What", "wh"], ["does", "aux"], ["your sister", "s"], ["do?", "v"]],
      reason: "陈述句是 Your sister does (something) / works as a dentist. 句中没有 be 动词，只有实义动词，主语 your sister 为单数，变特殊疑问句请出助动词 does 放主语前、原动词 do 留后面 → What does your sister do?。",
      summary: "询问职业用一般现在时；陈述句只有实义动词时，疑问句须借助 do / does，不能用 be 动词 are。",
      tags: ["助动词误用", "主谓一致"],
      verbs: []
    },
    {
      id: "u8-8.2-6",
      unit: 8,
      exercise: "8.2 #6",
      date: "2026-12-03",
      prompt: "'Where ___ you come from?' 'Canada.'",
      userAnswer: "are",
      correctAnswer: "Where do you come from?",
      tokens: [["Where", "wh"], ["do", "aux"], ["you", "s"], ["come from?", "v"]],
      reason: "陈述句是 You come from Canada. 句中没有 be 动词，只有实义动词 come，变特殊疑问句必须请出助动词 do 放到主语 you 前面 → Where do you come from?，所以不能用 are。",
      summary: "一般现在时陈述句中若只有实义动词（无 be 动词或情态动词），变疑问句必须借助助动词 do / does 置于主语前，实义动词保持原形。",
      tags: ["助动词误用"],
      verbs: []
    },
    {
      id: "u8-8.2-7",
      unit: 8,
      exercise: "8.2 #7",
      date: "2026-12-03",
      prompt: "How much ___ it cost to send a letter to Canada?",
      userAnswer: "is",
      correctAnswer: "How much does it cost to send a letter to Canada?",
      tokens: [["How much", "wh"], ["does", "aux"], ["it", "s"], ["cost", "v"], ["to send a letter to Canada?", "o"]],
      reason: "陈述句是 It costs (something) to send a letter. 句中没有 be 动词，只有实义动词 costs，变特殊疑问句必须请出助动词 does 放主语 it 前面、costs 还原原形 cost → How much does it cost...?，所以不能用 is。",
      summary: "一般现在时实义动词的疑问句须借助 do / does（单数主语 it 用 does），不能用 be 动词 is。",
      tags: ["助动词误用"],
      verbs: []
    },
    {
      id: "u8-8.3-9",
      unit: 8,
      exercise: "8.3 #9",
      date: "2026-12-03",
      prompt: "It's late. ___ (I/go) home now. ___ (you/come) with me?",
      userAnswer: "用 go 和 come 的一般现在时。",
      correctAnswer: "I'm going home now. Are you coming with me?",
      tokens: [["I", "s"], ["am", "aux"], ["going", "v"], ["home", "o"], ["now.", "time"]],
      reason: "陈述句是 You are coming with me. 句中本身有 be 动词 are（表示此刻即将一起走），变疑问句直接把 are 提到主语 you 前面 → Are you coming with me?。",
      summary: "陈述句本身含有 be 动词（如现在进行时 are coming）时，变疑问句只需将 be 动词提前，不用 do。",
      tags: ["时态语境"],
      verbs: []
    },

    // ===== U1-8 综合自测 (unit: 0, 2026-12-03) =====
    {
      id: "u0-test1-2",
      unit: 0,
      exercise: "自测 1 #2",
      date: "2026-12-03",
      prompt: "___ somebody in this room speak Chinese?",
      userAnswer: "Do",
      correctAnswer: "Does somebody in this room speak Chinese?",
      tokens: [["Does", "aux"], ["somebody", "s"], ["in this room", "o"], ["speak", "v"], ["Chinese?", "o"]],
      reason: "陈述句是 Somebody in this room speaks Chinese. 句中没有 be 动词，只有实义动词 speaks，主语 somebody 当单数看（in this room 是修饰），变疑问句请出助动词 Does → Does somebody in this room speak Chinese?。",
      summary: "不定代词 somebody / someone 语法上作第三人称单数处理；实义动词疑问句须用 Does，动词还原原形。",
      tags: ["主谓一致"],
      verbs: []
    },
    {
      id: "u0-test2-4",
      unit: 0,
      exercise: "自测 2 #4",
      date: "2026-12-03",
      prompt: "Where ___ your parents ___ (come) from? Where ___ they ___ (go) now?",
      userAnswer: "does come；are going",
      correctAnswer: "Where do your parents come from? Where are they going now?",
      tokens: [["Where", "wh"], ["do", "aux"], ["your parents", "s"], ["come from?", "v"]],
      reason: "前半句陈述句是 Your parents come from... 句中没有 be 动词，只有实义动词 come，主语 your parents 为复数，变疑问句请出 do → Where do your parents come from?；后半句陈述句是 They are going now. 本身有 be 动词 are，直接提前 → Where are they going now?。",
      summary: "陈述句只有实义动词时请 do / does（复数用 do）；陈述句含 be 动词（进行时）时直接将 be 提前。",
      tags: ["主谓一致"],
      verbs: []
    },
    {
      id: "u0-test2-5",
      unit: 0,
      exercise: "自测 2 #5",
      date: "2026-12-03",
      prompt: "What ___ your sister ___ (do)? She's a dentist, but she ___ (not/work) at the moment.",
      userAnswer: "does do；doesn't working",
      correctAnswer: "What does your sister do? She isn't working at the moment.",
      tokens: [["She", "s"], ["isn't", "wh"], ["working", "v"], ["at the moment.", "time"]],
      reason: "前半句问职业，陈述句只有实义动词，用 What does your sister do?；后半句有 at the moment，陈述句是 She isn't working at the moment. 本身含 be 动词 is（进行时），否定直接用 isn't working，不能用 doesn't working。",
      summary: "一般现在时实义动词的否定/疑问靠 do / does + 动词原形；现在进行时的否定/疑问靠 be 动词 + V-ing。",
      tags: ["助动词误用", "时态语境"],
      verbs: []
    },
    {
      id: "u0-test3-4",
      unit: 0,
      exercise: "自测 3 #4",
      date: "2026-12-03",
      prompt: "It's late. ___ your sister ___ (come) with us? She ___ (want) to go home now.",
      userAnswer: "Are coming；is wanting",
      correctAnswer: "Is your sister coming with us? She wants to go home now.",
      tokens: [["She", "s"], ["wants", "v"], ["to go home", "o"], ["now.", "time"]],
      reason: "前半句陈述句是 Your sister is coming with us. 句中本身有 be 动词 is（your sister 为单数 she），变疑问句直接把 is 提前 → Is your sister coming with us?；后半句 want 是状态动词不用进行时，直接写 wants。",
      summary: "陈述句含 be 动词时直接将 be 提前，且单数主语（your sister）配 Is；心理状态动词（want/know/like）不用进行时。",
      tags: ["主谓一致", "状态动词"],
      verbs: []
    },
    {
      id: "u0-test3-5",
      unit: 0,
      exercise: "自测 3 #5",
      date: "2026-12-03",
      prompt: "What ___ they ___ (do)? They are teachers, but they ___ (not/teach) at the moment.",
      userAnswer: "are doing；aren't teaching",
      correctAnswer: "What do they do? They aren't teaching at the moment.",
      tokens: [["What", "wh"], ["do", "aux"], ["they", "s"], ["do?", "v"]],
      reason: "前半句回答是职业（teachers），陈述句是一般现在时（无 be 动词，只有实义动词），变疑问句请出助动词 do → What do they do?；后半句 at the moment 用进行时否定 aren't teaching。",
      summary: "询问日常职业用一般现在时（借助 do / does）；询问或否定此刻正在进行的动作才用 be + V-ing。",
      tags: ["时态语境"],
      verbs: []
    },
    {
      id: "u0-test4-1",
      unit: 0,
      exercise: "自测 4 #1",
      date: "2026-12-03",
      prompt: "She ___ (like) music, but she ___ (not/listen) to it at the moment.",
      userAnswer: "likes；doesn't listen",
      correctAnswer: "She likes music, but she isn't listening to it at the moment.",
      tokens: [["she", "s"], ["isn't", "wh"], ["listening", "v"], ["to it", "o"], ["at the moment.", "time"]],
      reason: "有 at the moment 表示此刻，否定用 isn't listening；doesn't listen 表示平时不听。",
      tags: ["时态语境"],
      verbs: []
    },
    {
      id: "u0-test4-4",
      unit: 0,
      exercise: "自测 4 #4",
      date: "2026-12-03",
      prompt: "She ___ (know) the way.",
      userAnswer: "is knows",
      correctAnswer: "She knows the way.",
      tokens: [["She", "s"], ["knows", "v"], ["the way.", "o"]],
      reason: "is 和 knows 不能叠在一起；know 不用进行时，第三人称直接写成 knows。",
      tags: ["动词叠用", "状态动词"],
      verbs: []
    },

    // ===== U14 (2026-12-06) =====
    {
      id: "u14-14.2-3",
      unit: 14,
      exercise: "14.2 #3",
      date: "2026-12-06",
      prompt: "What time ___ (the post / arrive) this morning? It ___ (come) while I ___ (have) breakfast.",
      userAnswer: "arrived the post；was coming；was having",
      correctAnswer: "What time did the post arrive this morning? It came while I was having breakfast.",
      tokens: [["It", "s"], ["came", "v"], ["while I was having breakfast.", "time"]],
      reason: "前半句陈述句是 The post arrived at (time) this morning. 句中没有 be 动词，只有实义动词过去式 arrived，变特殊疑问句必须请出助动词 did 放到主语 the post 前面、arrived 还原原形 arrive → What time did the post arrive this morning?。",
      summary: "一般过去时的陈述句中若只有实义动词，变疑问句必须借助助动词 did 置于主语前，实义动词还原为原形。",
      tags: ["疑问句语序", "时态语境"],
      verbs: ["come"]
    },
    {
      id: "u14-14.2-5",
      unit: 14,
      exercise: "14.2 #5",
      date: "2026-12-06",
      prompt: "How fast ___ (you/drive) when the police ___ (stop) you? I ___ (not/drive) very fast.",
      userAnswer: "did you drive；stopped；didn't drive",
      correctAnswer: "How fast were you driving when the police stopped you? I wasn't driving very fast.",
      tokens: [["How fast", "wh"], ["were", "aux"], ["you", "s"], ["driving", "v"], ["when the police stopped you?", "time"]],
      reason: "前半句陈述句是 You were driving fast when the police stopped you. 句中本身有 be 动词 were（过去进行时背景），变特殊疑问句直接把 were 提到主语 you 前面 → How fast were you driving...?，不能用 did。",
      summary: "陈述句本身含有 be 动词（如过去进行时 were driving）时，变疑问句只需将 be 动词提前，绝不另加 did。",
      tags: ["时态语境"],
      verbs: ["drive"]
    },
    {
      id: "u14-14.2-7",
      unit: 14,
      exercise: "14.2 #7",
      date: "2026-12-06",
      prompt: "it ___ (hit) the window.",
      userAnswer: "hitted",
      correctAnswer: "It hit the window.",
      tokens: [["It", "s"], ["hit", "v"], ["the window.", "o"]],
      reason: "hit 是不规则动词，过去式和过去分词仍然是 hit（hit - hit - hit）。",
      tags: ["不规则动词"],
      verbs: ["hit"]
    },
    {
      id: "u14-14.2-9",
      unit: 14,
      exercise: "14.2 #9",
      date: "2026-12-06",
      prompt: "What ___ (you/do) at 2 o'clock this morning? I was asleep.",
      userAnswer: "did you do",
      correctAnswer: "What were you doing at 2 o'clock this morning?",
      tokens: [["What", "wh"], ["were", "aux"], ["you", "s"], ["doing", "v"], ["at 2 o'clock this morning?", "time"]],
      reason: "陈述句是 You were doing (something) at 2 o'clock this morning. 句中本身有 be 动词 were（过去某时刻正在进行），变特殊疑问句直接把 were 提到主语 you 前面 → What were you doing at 2 o'clock this morning?。",
      summary: "询问过去某一具体时刻正在进行的动作使用过去进行时（was/were + V-ing），疑问句直接将 was / were 提前。",
      tags: ["时态语境"],
      verbs: []
    },
    {
      id: "u14-14.2-10",
      unit: 14,
      exercise: "14.2 #10",
      date: "2026-12-06",
      prompt: "I ___ (lose) my key last night.",
      userAnswer: "losed",
      correctAnswer: "I lost my key last night.",
      tokens: [["I", "s"], ["lost", "v"], ["my key", "o"], ["last night.", "time"]],
      reason: "lose 是不规则动词，过去式是 lost（lose - lost - lost）。",
      tags: ["不规则动词"],
      verbs: ["lose"]
    },

    // ===== U20 (2026-12-10) =====
    {
      id: "u20-20.1-5",
      unit: 20,
      exercise: "20.1 #5",
      date: "2026-12-10",
      prompt: "Have you worn your new suit? Yes, ___ yesterday.",
      userAnswer: "I've worn it / worn",
      correctAnswer: "I wore it yesterday.",
      tokens: [["I", "s"], ["wore", "v"], ["it", "o"], ["yesterday.", "time"]],
      reason: "回答里有 yesterday，必须用一般过去时 wore；worn 是过去分词（wear - wore - worn）。",
      tags: ["时态冲突", "不规则动词"],
      verbs: ["wear"]
    },
    {
      id: "u20-20.2-8",
      unit: 20,
      exercise: "20.2 #8",
      date: "2026-12-10",
      prompt: "改错：Where have you been last night?",
      userAnswer: "Where did you have last night?",
      correctAnswer: "Where were you last night? / Where did you go last night?",
      tokens: [["Where", "wh"], ["were", "aux"], ["you", "s"], ["last night?", "time"]],
      reason: "原句想问“昨晚你在哪”，陈述句是 You were (somewhere) last night. 句中本身有 be 动词 were（且有过去时间 last night，不能用现在完成时 have been），变疑问句直接把 were 提前 → Where were you last night?（不是 did you have）。",
      summary: "表示过去的位置或状态时，陈述句含 be 动词 was / were，变疑问句直接提前，绝不用 did；现在完成时不能与 last night 连用。",
      tags: ["助动词误用", "时态冲突"],
      verbs: []
    },
    {
      id: "u20-20.3-8",
      unit: 20,
      exercise: "20.3 #8",
      date: "2026-12-10",
      prompt: "I ___ (switch) off the light before going out this morning.",
      userAnswer: "have switched",
      correctAnswer: "switched",
      tokens: [["I", "s"], ["switched off", "v"], ["the light", "o"], ["this morning.", "time"]],
      reason: "this morning 和 before going out 说明事情已经做完，用一般过去时 switched。",
      tags: ["时态冲突"],
      verbs: []
    },
    {
      id: "u20-20.3-9",
      unit: 20,
      exercise: "20.3 #9",
      date: "2026-12-10",
      prompt: "I live in New York now, but I ___ (live) in Mexico for many years.",
      userAnswer: "have lived",
      correctAnswer: "lived",
      tokens: [["I", "s"], ["lived", "v"], ["in Mexico", "o"], ["for many years.", "time"]],
      reason: "现在住在纽约，墨西哥那段经历已经结束不再继续，用一般过去时 lived。",
      tags: ["时态语境"],
      verbs: []
    },
    {
      id: "u20-20.3-10",
      unit: 20,
      exercise: "20.3 #10",
      date: "2026-12-10",
      prompt: "I don't know. I ___ (not/be) there.",
      userAnswer: "wasn't go",
      correctAnswer: "I haven't been there.",
      tokens: [["I", "s"], ["haven't", "wh"], ["been", "v"], ["there.", "o"]],
      reason: "括号动词是 be 不是 go；说的是到现在没去过，用 haven't been，且 wasn't 和 go 不能叠在一起。",
      tags: ["动词叠用", "时态语境"],
      verbs: []
    },

    // ===== U21 (2026-12-14) =====
    {
      id: "u21-21.1-7",
      unit: 21,
      exercise: "21.1 #7",
      date: "2026-12-14",
      prompt: "(how / this word / pronounce?)",
      userAnswer: "How this word is pronounced?",
      correctAnswer: "How is this word pronounced?",
      tokens: [["How", "wh"], ["is", "aux"], ["this word", "s"], ["pronounced?", "v"]],
      reason: "陈述句是 This word is pronounced like this. 句中本身有 be 动词 is（被动语态），变特殊疑问句要把 is 提到主语 this word 前面、How 放最前 → How is this word pronounced?（不能保留陈述语序 How this word is pronounced?）。",
      summary: "陈述句含 be 动词（被动语态）时，变特殊疑问句须将 be 提到主语前，语序为「疑问词 + be + 主语 + 过去分词」。",
      tags: ["疑问句语序", "被动语态"],
      verbs: []
    },
    {
      id: "u21-21.1-10",
      unit: 21,
      exercise: "21.1 #10",
      date: "2026-12-14",
      prompt: "(my phone / steal / a few days ago)",
      userAnswer: "My phone was stole a few days ago",
      correctAnswer: "My phone was stolen a few days ago.",
      tokens: [["My phone", "s"], ["was", "aux"], ["stolen", "v"], ["a few days ago.", "time"]],
      reason: "被动语态必须用过去分词 stolen；stole 是过去式（steal - stole - stolen）。",
      tags: ["不规则动词", "被动语态"],
      verbs: ["steal"]
    },
    {
      id: "u21-21.1-12",
      unit: 21,
      exercise: "21.1 #12",
      date: "2026-12-14",
      prompt: "(when / this bridge / build?)",
      userAnswer: "When this bridge was built",
      correctAnswer: "When was this bridge built?",
      tokens: [["When", "wh"], ["was", "aux"], ["this bridge", "s"], ["built?", "v"]],
      reason: "陈述句是 This bridge was built in (year). 句中本身有 be 动词 was（过去被动语态），变特殊疑问句要把 was 提到主语 this bridge 前面、When 放最前 → When was this bridge built?。",
      summary: "直接提问的特殊疑问句必须将 be 动词提前至主语之前，不能保留陈述语序。",
      tags: ["疑问句语序", "被动语态"],
      verbs: ["build"]
    },
    {
      id: "u21-21.1-13",
      unit: 21,
      exercise: "21.1 #13",
      date: "2026-12-14",
      prompt: "(I / not / wake up / by the noise)",
      userAnswer: "I wan't waken up by the noise",
      correctAnswer: "I wasn't woken up by the noise.",
      tokens: [["I", "s"], ["wasn't", "wh"], ["woken up", "v"], ["by the noise.", "o"]],
      reason: "wake 的过去分词是 woken（不是 waken），且 wasn't 拼写漏了 s。",
      tags: ["不规则动词", "拼写与冠词"],
      verbs: ["wake"]
    },
    {
      id: "u21-21.1-14",
      unit: 21,
      exercise: "21.1 #14",
      date: "2026-12-14",
      prompt: "(how / these windows / break?)",
      userAnswer: "How these windows were broken",
      correctAnswer: "How were these windows broken?",
      tokens: [["How", "wh"], ["were", "aux"], ["these windows", "s"], ["broken?", "v"]],
      reason: "陈述句是 These windows were broken like this. 句中本身有 be 动词 were（过去被动语态），变特殊疑问句要把 were 提到主语 these windows 前面、How 放最前 → How were these windows broken?。",
      summary: "直接提问的特殊疑问句语序为「疑问词 + be + 主语 + 过去分词」，不能保留陈述语序。",
      tags: ["疑问句语序", "被动语态"],
      verbs: ["break"]
    },
    {
      id: "u21-21.1-15",
      unit: 21,
      exercise: "21.1 #15",
      date: "2026-12-14",
      prompt: "(you / invite / to Jon's party last week?)",
      userAnswer: "Did you invited to Jon's party last week",
      correctAnswer: "Were you invited to Jon's party last week?",
      tokens: [["Were", "aux"], ["you", "s"], ["invited", "v"], ["to Jon's party", "o"], ["last week?", "time"]],
      reason: "陈述句是 You were invited to Jon's party last week. 句中本身有 be 动词 were（被动语态），变一般疑问句直接把 were 提到主语 you 前面 → Were you invited to Jon's party last week?，所以不能用 Did。",
      summary: "被动语态的陈述句本身含有 be 动词，变疑问句只需将 be 提前，绝不能使用助动词 do / does / did。",
      tags: ["助动词误用", "被动语态"],
      verbs: []
    },
    {
      id: "u21-21.2-2",
      unit: 21,
      exercise: "21.2 #2",
      date: "2026-12-14",
      prompt: "改错：Football plays in most countries of the world.",
      userAnswer: "Football are played...",
      correctAnswer: "Football is played in most countries of the world.",
      tokens: [["Football", "s"], ["is", "aux"], ["played", "v"], ["in most countries of the world.", "o"]],
      reason: "Football 是单数不可数名词，be 动词用 is 而不是 are。",
      tags: ["主谓一致"],
      verbs: []
    },
    {
      id: "u21-21.2-3",
      unit: 21,
      exercise: "21.2 #3",
      date: "2026-12-14",
      prompt: "改错：Why did the letter send to the wrong address?",
      userAnswer: "Why did the letter sent to the wrong address",
      correctAnswer: "Why was the letter sent to the wrong address?",
      tokens: [["Why", "wh"], ["was", "aux"], ["the letter", "s"], ["sent", "v"], ["to the wrong address?", "o"]],
      reason: "陈述句是 The letter was sent to the wrong address. 句中本身有 be 动词 was（被动语态），变特殊疑问句直接把 was 提到主语 the letter 前面 → Why was the letter sent to the wrong address?，所以不能用 did。",
      summary: "被动语态句中自带 be 动词，疑问句直接将 be 动词提前，不能使用 did。",
      tags: ["助动词误用", "被动语态"],
      verbs: ["send"]
    },
    {
      id: "u21-21.2-4",
      unit: 21,
      exercise: "21.2 #4",
      date: "2026-12-14",
      prompt: "改错：A garage is a place where cars repair.",
      userAnswer: "A garage is a place where cars repaired",
      correctAnswer: "A garage is a place where cars are repaired.",
      tokens: [["A garage is a place where", "o"], ["cars", "s"], ["are", "aux"], ["repaired.", "v"]],
      reason: "被动语态不能漏掉 be 动词；陈述客观定义用一般现在时 are repaired。",
      tags: ["漏掉be动词", "被动语态"],
      verbs: []
    },
    {
      id: "u21-21.2-6",
      unit: 21,
      exercise: "21.2 #6",
      date: "2026-12-14",
      prompt: "改错：How many languages are speaking in Switzerland?",
      userAnswer: "How many languages are speaken in Switzerland",
      correctAnswer: "How many languages are spoken in Switzerland?",
      tokens: [["How many languages", "s"], ["are", "aux"], ["spoken", "v"], ["in Switzerland?", "o"]],
      reason: "陈述句是 Many languages are spoken in Switzerland. 句中本身有 be 动词 are（被动语态），但 speak 的过去分词是 spoken，不是 speaken（speak - spoke - spoken）。",
      summary: "被动语态结构为「be + 过去分词」，疑问句将 be 提前，过去分词仍须使用标准不规则形式。",
      tags: ["不规则动词"],
      verbs: ["speak"]
    },
    {
      id: "u21-21.2-8",
      unit: 21,
      exercise: "21.2 #8",
      date: "2026-12-14",
      prompt: "改错：When was invented the bicycle?",
      userAnswer: "When was the bicycle in invented",
      correctAnswer: "When was the bicycle invented?",
      tokens: [["When", "wh"], ["was", "aux"], ["the bicycle", "s"], ["invented?", "v"]],
      reason: "陈述句是 The bicycle was invented in (year). 句中本身有 be 动词 was，变特殊疑问句只把 was 提到主语 the bicycle 前面、invented 留在后面 → When was the bicycle invented?（不要多写 in）。",
      summary: "含「be + 过去分词」的疑问句只将 be 动词提前，过去分词留在主语之后。",
      tags: ["疑问句语序", "拼写与冠词"],
      verbs: []
    },
    {
      id: "u21-21.3-3",
      unit: 21,
      exercise: "21.3 #3",
      date: "2026-12-14",
      prompt: "Paper ___ from wood. (make)",
      userAnswer: "are made",
      correctAnswer: "Paper is made from wood.",
      tokens: [["Paper", "s"], ["is", "aux"], ["made", "v"], ["from wood.", "o"]],
      reason: "Paper（纸张）是不可数名词，作主语时谓语用单数 is。",
      tags: ["主谓一致"],
      verbs: ["make"]
    },
    {
      id: "u21-21.3-4",
      unit: 21,
      exercise: "21.3 #4",
      date: "2026-12-14",
      prompt: "Two of the rooms ___ . (damage, last week)",
      userAnswer: "was damaged",
      correctAnswer: "Two of the rooms were damaged.",
      tokens: [["Two of the rooms", "s"], ["were", "aux"], ["damaged.", "v"]],
      reason: "主语 Two of the rooms（其中两间房）是复数，be 动词用 were。",
      tags: ["主谓一致"],
      verbs: []
    },
    {
      id: "u21-21.3-5",
      unit: 21,
      exercise: "21.3 #5",
      date: "2026-12-14",
      prompt: "It ___ to me by a friend of mine. (give)",
      userAnswer: "was gave",
      correctAnswer: "It was given to me by a friend of mine.",
      tokens: [["It", "s"], ["was", "aux"], ["given", "v"], ["to me by a friend of mine.", "o"]],
      reason: "被动语态要用过去分词 given，gave 是过去式（give - gave - given）。",
      tags: ["不规则动词", "被动语态"],
      verbs: ["give"]
    },
    {
      id: "u21-21.3-6",
      unit: 21,
      exercise: "21.3 #6",
      date: "2026-12-14",
      prompt: "Many American programmes ___ on British television. (show)",
      userAnswer: "are showed",
      correctAnswer: "Many American programmes are shown on British television.",
      tokens: [["Many American programmes", "s"], ["are", "aux"], ["shown", "v"], ["on British television.", "o"]],
      reason: "show 的过去分词常用 shown（show - showed - shown）。",
      tags: ["不规则动词"],
      verbs: ["show"]
    },
    {
      id: "u21-21.4-3",
      unit: 21,
      exercise: "21.4 #3",
      date: "2026-12-14",
      prompt: "(her parents / Ireland)",
      userAnswer: "Her parents was born in Ireland",
      correctAnswer: "Her parents were born in Ireland.",
      tokens: [["Her parents", "s"], ["were", "aux"], ["born", "v"], ["in Ireland.", "o"]],
      reason: "parents 是复数（父母二人），be 动词要用 were。",
      tags: ["主谓一致"],
      verbs: []
    },

    // ===== U22 (2026-12-14) =====
    {
      id: "u22-22.1-4",
      unit: 22,
      exercise: "22.1 #4",
      date: "2026-12-14",
      prompt: "看图造句：The grass ___ (正在被割草)",
      userAnswer: "The grass is being cleaned",
      correctAnswer: "The grass is being cut.",
      tokens: [["The grass", "s"], ["is being", "aux"], ["cut.", "v"]],
      reason: "草地是被“修剪/割”(cut)，不是“打扫”(cleaned)；cut 的过去分词仍是 cut。",
      tags: ["词义搭配", "不规则动词"],
      verbs: ["cut"]
    },
    {
      id: "u22-22.2-5",
      unit: 22,
      exercise: "22.2 #5",
      date: "2026-12-14",
      prompt: "(the car / damage)",
      userAnswer: "The car is being damaged",
      correctAnswer: "The car has been damaged.",
      tokens: [["The car", "s"], ["has been", "aux"], ["damaged.", "v"]],
      reason: "图中汽车已经撞坏停在那里，强调已经造成的现状结果，应用现在完成时被动 has been damaged。",
      tags: ["时态语境", "被动语态"],
      verbs: []
    },
    {
      id: "u22-22.2-6",
      unit: 22,
      exercise: "22.2 #6",
      date: "2026-12-14",
      prompt: "(the houses / knock / down)",
      userAnswer: "The housed are being knocked down",
      correctAnswer: "The houses are being knocked down.",
      tokens: [["The houses", "s"], ["are being", "aux"], ["knocked down.", "v"]],
      reason: "名词复数拼写错误：houses 误写成了 housed。",
      tags: ["拼写与冠词"],
      verbs: []
    },
    {
      id: "u22-22.3-3",
      unit: 22,
      exercise: "22.3 #3",
      date: "2026-12-14",
      prompt: "The washing machine was broken, but it's OK now. It ___ (repair).",
      userAnswer: "is been repaired",
      correctAnswer: "It has been repaired.",
      tokens: [["It", "s"], ["has been", "aux"], ["repaired.", "v"]],
      reason: "“现在好了”强调动作已完成并带来现在结果，用 has been repaired；英语里没有 is been 的结构。",
      tags: ["时态语境", "助动词误用"],
      verbs: []
    },
    {
      id: "u22-22.3-4",
      unit: 22,
      exercise: "22.3 #4",
      date: "2026-12-14",
      prompt: "The washing machine ___ (repair) yesterday afternoon.",
      userAnswer: "has been repaired",
      correctAnswer: "The washing machine was repaired yesterday afternoon.",
      tokens: [["The washing machine", "s"], ["was", "aux"], ["repaired", "v"], ["yesterday afternoon.", "time"]],
      reason: "句中有明确过去时间 yesterday afternoon，现在完成时不能与过去时间连用，必须用一般过去时 was repaired。",
      tags: ["时态冲突", "被动语态"],
      verbs: []
    },
    {
      id: "u22-22.3-5",
      unit: 22,
      exercise: "22.3 #5",
      date: "2026-12-14",
      prompt: "A factory is a place where things ___ (make).",
      userAnswer: "are been made",
      correctAnswer: "things are made",
      tokens: [["things", "s"], ["are", "aux"], ["made.", "v"]],
      reason: "这是一般事实，用一般现在被动 are made；been 只跟在 has/have 后面，不存在 are been。",
      tags: ["助动词误用", "被动语态"],
      verbs: ["make"]
    },
    {
      id: "u22-22.3-6",
      unit: 22,
      exercise: "22.3 #6",
      date: "2026-12-14",
      prompt: "How old are these houses? When ___ (they/build)?",
      userAnswer: "When have they built",
      correctAnswer: "When were they built?",
      tokens: [["When", "wh"], ["were", "aux"], ["they", "s"], ["built?", "v"]],
      reason: "陈述句是 They (= these houses) were built in (year). 句中本身有 be 动词 were（被动语态），且 When 询问具体过去时间不能用现在完成时 have，变疑问句把 were 提前 → When were they built?。",
      summary: "询问具体过去时间（When）不能用现在完成时；被动语态陈述句含 be 动词，疑问句直接将 were 提前。",
      tags: ["时态冲突", "助动词误用"],
      verbs: ["build"]
    },
    {
      id: "u22-22.3-7",
      unit: 22,
      exercise: "22.3 #7",
      date: "2026-12-14",
      prompt: "A: ___ (the computer / use) at the moment? B: Yes, Steve is using it.",
      userAnswer: "Has been used the computer",
      correctAnswer: "Is the computer being used at the moment?",
      tokens: [["Is", "aux"], ["the computer", "s"], ["being", "aux"], ["used", "v"], ["at the moment?", "time"]],
      reason: "陈述句是 The computer is being used at the moment. 句中本身有 be 动词 is（现在进行时被动），变一般疑问句只把第一个词 Is 提到主语 the computer 前面、being used 留在后面 → Is the computer being used at the moment?。",
      summary: "复合助动词结构（is being done）变疑问句时，只将第一个助动词 be 提前至主语前，其余部分留在主语后。",
      tags: ["时态语境", "疑问句语序"],
      verbs: []
    },
    {
      id: "u22-22.3-8",
      unit: 22,
      exercise: "22.3 #8",
      date: "2026-12-14",
      prompt: "I've never seen these flowers before. What ___ (they/call)?",
      userAnswer: "What were they being call",
      correctAnswer: "What are they called?",
      tokens: [["What", "wh"], ["are", "aux"], ["they", "s"], ["called?", "v"]],
      reason: "陈述句是 They are called (something).（问一般名称，用一般现在时被动，句中本身有 be 动词 are），变特殊疑问句把 are 提前、call 用过去分词 called → What are they called?。",
      summary: "询问客观常态名称用一般现在时被动（are called）；疑问句直接将 be 动词提前至主语前。",
      tags: ["时态语境", "词形变化"],
      verbs: []
    },
    {
      id: "u22-22.3-9a",
      unit: 22,
      exercise: "22.3 #9 (新版)",
      date: "2026-12-14",
      prompt: "My sunglasses ___ (steal) at the beach yesterday.",
      userAnswer: "have been stolen",
      correctAnswer: "My sunglasses were stolen at the beach yesterday.",
      tokens: [["My sunglasses", "s"], ["were", "aux"], ["stolen", "v"], ["at the beach", "o"], ["yesterday.", "time"]],
      reason: "yesterday 是具体过去时间，现在完成时不能与过去时间连用；sunglasses 为复数，用 were stolen。",
      tags: ["时态冲突", "主谓一致"],
      verbs: ["steal"]
    },
    {
      id: "u22-22.3-9b",
      unit: 22,
      exercise: "22.3 #9 (旧版)",
      date: "2026-12-14",
      prompt: "Some trees ___ (blow) down in the storm last night.",
      userAnswer: "have been stolen",
      correctAnswer: "Some trees were blown down in the storm last night.",
      tokens: [["Some trees", "s"], ["were", "aux"], ["blown down", "v"], ["in the storm", "o"], ["last night.", "time"]],
      reason: "last night 是过去时间用 were；括号动词是 blow（blow - blew - blown），不是 steal。",
      tags: ["时态冲突", "不规则动词"],
      verbs: ["blow"]
    },
    {
      id: "u22-22.3-10",
      unit: 22,
      exercise: "22.3 #10",
      date: "2026-12-14",
      prompt: "The bridge is closed at the moment. It ___ (damage) last week and it ___ (not/repair) yet.",
      userAnswer: "has been damaged；hasn't repaired",
      correctAnswer: "It was damaged last week and it hasn't been repaired yet.",
      tokens: [["It", "s"], ["was", "aux"], ["damaged", "v"], ["last week", "time"]],
      reason: "last week 是明确过去时间用 was damaged；yet 表示至今还没修好且是被动，不能漏掉 been。",
      tags: ["时态冲突", "漏掉be动词"],
      verbs: []
    },

    // ===== U23 (2026-12-16) =====
    {
      id: "u23-23.1-6",
      unit: 23,
      exercise: "23.1 #6",
      date: "2026-12-16",
      prompt: "___ the sun shining?",
      userAnswer: "Does",
      correctAnswer: "Is the sun shining?",
      tokens: [["Is", "aux"], ["the sun", "s"], ["shining?", "v"]],
      reason: "陈述句是 The sun is shining. 句中本身有 be 动词 is（现在进行时），变一般疑问句直接把 is 提到主语 the sun 前面 → Is the sun shining?，所以不能用 Does。",
      summary: "当陈述句本身含有 be 动词（如现在进行时 is shining）时，变疑问句只需将 be 动词提前，绝不额外使用助动词 do / does / did。",
      tags: ["助动词误用"],
      verbs: []
    },
    {
      id: "u23-23.1-8",
      unit: 23,
      exercise: "23.1 #8",
      date: "2026-12-16",
      prompt: "___ Maria working today?",
      userAnswer: "Does",
      correctAnswer: "Is Maria working today?",
      tokens: [["Is", "aux"], ["Maria", "s"], ["working", "v"], ["today?", "time"]],
      reason: "陈述句是 Maria is working today. 句中本身有 be 动词 is（现在进行时），变一般疑问句直接把 is 提到主语 Maria 前面 → Is Maria working today?，所以不能用 Does。",
      summary: "当陈述句本身含有 be 动词（如现在进行时 is working）时，变疑问句只需将 be 动词提前，绝不额外使用助动词 do / does / did。",
      tags: ["助动词误用"],
      verbs: []
    },
    {
      id: "u23-23.3-2",
      unit: 23,
      exercise: "23.3 #2",
      date: "2026-12-16",
      prompt: "___ you go out last night?",
      userAnswer: "Were",
      correctAnswer: "Did you go out last night?",
      tokens: [["Did", "aux"], ["you", "s"], ["go out", "v"], ["last night?", "time"]],
      reason: "陈述句是 You went out last night. 句中没有 be 动词，只有实义动词过去式 went，变一般疑问句必须请出助动词 Did 放到主语 you 前面、went 还原原形 go → Did you go out last night?，所以不能用 Were。",
      summary: "一般过去时的陈述句中若只有实义动词（无 be 动词），变疑问句必须借助助动词 did 置于主语前，实义动词还原为原形。",
      tags: ["助动词误用"],
      verbs: []
    },
    {
      id: "u23-23.3-4",
      unit: 23,
      exercise: "23.3 #4",
      date: "2026-12-16",
      prompt: "Where ___ your mother born?",
      userAnswer: "were",
      correctAnswer: "Where was your mother born?",
      tokens: [["Where", "wh"], ["was", "aux"], ["your mother", "s"], ["born?", "v"]],
      reason: "陈述句是 Your mother was born in (place). 句中本身有 be 动词 was（your mother 为单数 she），变特殊疑问句直接把 was 提前 → Where was your mother born?。",
      summary: "陈述句含 be 动词时直接将 be 提前；be 动词单复数须与主语（your mother → 单数）保持一致。",
      tags: ["主谓一致"],
      verbs: []
    },
    {
      id: "u23-23.3-7",
      unit: 23,
      exercise: "23.3 #7",
      date: "2026-12-16",
      prompt: "When ___ these houses built?",
      userAnswer: "have",
      correctAnswer: "When were these houses built?",
      tokens: [["When", "wh"], ["were", "aux"], ["these houses", "s"], ["built?", "v"]],
      reason: "陈述句是 These houses were built in (year). 句中本身有 be 动词 were（过去被动语态，且 When 不能配现在完成时 have），变特殊疑问句把 were 提前 → When were these houses built?。",
      summary: "询问具体过去时间（When）不用现在完成时；被动语态陈述句含 be 动词，疑问句直接将 were 提前。",
      tags: ["时态冲突", "助动词误用"],
      verbs: ["build"]
    },
    {
      id: "u23-23.4-5",
      unit: 23,
      exercise: "23.4 #5",
      date: "2026-12-16",
      prompt: "Where ___ you born?",
      userAnswer: "have",
      correctAnswer: "Where were you born?",
      tokens: [["Where", "wh"], ["were", "aux"], ["you", "s"], ["born?", "v"]],
      reason: "陈述句是 You were born in (place). 句中本身有 be 动词 were（be born 固定为被动结构），变特殊疑问句直接把 were 提前 → Where were you born?，不能用 have。",
      summary: "be born 为被动结构，陈述句自带 be 动词 was / were，变疑问句直接将 be 提前。",
      tags: ["助动词误用", "被动语态"],
      verbs: []
    },
    {
      id: "u23-23.4-7",
      unit: 23,
      exercise: "23.4 #7",
      date: "2026-12-16",
      prompt: "Glass ___ made from sand.",
      userAnswer: "has",
      correctAnswer: "Glass is made from sand.",
      tokens: [["Glass", "s"], ["is", "aux"], ["made", "v"], ["from sand.", "o"]],
      reason: "“玻璃由沙子制成”是一般客观事实，用一般现在时被动 is made（Glass 不可数当单数），不能用 has。",
      tags: ["助动词误用", "被动语态"],
      verbs: ["make"]
    },
    {
      id: "u23-23.5-3",
      unit: 23,
      exercise: "23.5 #3",
      date: "2026-12-16",
      prompt: "Where are the chocolates? Have you ___ them all?",
      userAnswer: "ate",
      correctAnswer: "Have you eaten them all?",
      tokens: [["Have", "aux"], ["you", "s"], ["eaten", "v"], ["them all?", "o"]],
      reason: "陈述句是 You have eaten them all. 句中本身有助动词 have（现在完成时），变一般疑问句把 Have 提前，但动词要用过去分词 eaten（eat - ate - eaten），不能用过去式 ate。",
      summary: "现在完成时结构为「have/has + 过去分词」，变疑问句将 have / has 提前，过去分词保持不变。",
      tags: ["不规则动词"],
      verbs: ["eat"]
    },
    {
      id: "u23-23.5-4",
      unit: 23,
      exercise: "23.5 #4",
      date: "2026-12-16",
      prompt: "How is your new job? Are you ___ it?",
      userAnswer: "enjoy",
      correctAnswer: "Are you enjoying it?",
      tokens: [["Are", "aux"], ["you", "s"], ["enjoying", "v"], ["it?", "o"]],
      reason: "陈述句是 You are enjoying it. 句中本身有 be 动词 are（现在进行时），变一般疑问句把 Are 提前，但后面的动词须用 V-ing（enjoying），不能用原形 enjoy。",
      summary: "现在进行时结构为「be + V-ing」，变疑问句将 be 提前，动词仍保持 -ing 形式。",
      tags: ["词形变化"],
      verbs: []
    },

    // ===== U24 (2026-12-16) =====
    {
      id: "u24-24.1-8",
      unit: 24,
      exercise: "24.1 #8",
      date: "2026-12-16",
      prompt: "写出动词的过去式与过去分词：sit",
      userAnswer: "sit / sit",
      correctAnswer: "sat / sat",
      tokens: [["sit", "v"], ["→ sat", "v"], ["→ sat", "v"]],
      reason: "sit 是不规则动词，过去式与过去分词均为 sat（sit - sat - sat）。",
      tags: ["不规则动词"],
      verbs: ["sit"]
    },
    {
      id: "u24-24.1-13",
      unit: 24,
      exercise: "24.1 #13",
      date: "2026-12-16",
      prompt: "写出动词的过去式与过去分词：catch",
      userAnswer: "catched",
      correctAnswer: "caught / caught",
      tokens: [["catch", "v"], ["→ caught", "v"], ["→ caught", "v"]],
      reason: "catch 是不规则动词，不能直接加 -ed，过去式与过去分词为 caught。",
      tags: ["不规则动词"],
      verbs: ["catch"]
    },
    {
      id: "u24-24.1-15",
      unit: 24,
      exercise: "24.1 #15",
      date: "2026-12-16",
      prompt: "写出动词的过去式与过去分词：understand",
      userAnswer: "understand",
      correctAnswer: "understood / understood",
      tokens: [["understand", "v"], ["→ understood", "v"], ["→ understood", "v"]],
      reason: "understand 跟着 stand 变：stand → stood，所以是 understood。",
      tags: ["不规则动词"],
      verbs: ["understand"]
    },
    {
      id: "u24-24.2-4",
      unit: 24,
      exercise: "24.2 #4",
      date: "2026-12-16",
      prompt: "写出动词的过去式与过去分词：drink",
      userAnswer: "drunk / drinken",
      correctAnswer: "drank / drunk",
      tokens: [["drink", "v"], ["→ drank", "v"], ["→ drunk", "v"]],
      reason: "记住 i-a-u 规律：drink → drank（过去式）→ drunk（过去分词），没有 drinken。",
      tags: ["不规则动词"],
      verbs: ["drink"]
    },
    {
      id: "u24-24.2-7",
      unit: 24,
      exercise: "24.2 #7",
      date: "2026-12-16",
      prompt: "写出动词的过去式与过去分词：write",
      userAnswer: "wrate / writen",
      correctAnswer: "wrote / written",
      tokens: [["write", "v"], ["→ wrote", "v"], ["→ written", "v"]],
      reason: "过去式是 wrote（不是 wrate）；过去分词要双写 t 写成 written（不是 writen）。",
      tags: ["不规则动词", "拼写与冠词"],
      verbs: ["write"]
    },
    {
      id: "u24-24.2-14",
      unit: 24,
      exercise: "24.2 #14",
      date: "2026-12-16",
      prompt: "写出动词的过去式与过去分词：forget",
      userAnswer: "forgot / forgoten",
      correctAnswer: "forgot / forgotten",
      tokens: [["forget", "v"], ["→ forgot", "v"], ["→ forgotten", "v"]],
      reason: "过去分词 forgotten 要双写 t（同 get → got → gotten）。",
      tags: ["不规则动词", "拼写与冠词"],
      verbs: ["forget"]
    },
    {
      id: "u24-24.3-6",
      unit: 24,
      exercise: "24.3 #6",
      date: "2026-12-16",
      prompt: "I've lost my bag. Have you ___ it? (see)",
      userAnswer: "saw",
      correctAnswer: "Have you seen it?",
      tokens: [["Have", "aux"], ["you", "s"], ["seen", "v"], ["it?", "o"]],
      reason: "陈述句是 You have seen it. 句中本身有助动词 have（现在完成时），变一般疑问句把 Have 提前，但动词须用过去分词 seen（see - saw - seen），不能用过去式 saw。",
      summary: "现在完成时结构为「have/has + 过去分词」，变疑问句将 have / has 提前，动词必须用第 3 栏过去分词。",
      tags: ["不规则动词"],
      verbs: ["see"]
    },
    {
      id: "u24-24.3-7",
      unit: 24,
      exercise: "24.3 #7",
      date: "2026-12-16",
      prompt: "Rosa's bicycle was ___ last week. (steal)",
      userAnswer: "stole",
      correctAnswer: "Rosa's bicycle was stolen last week.",
      tokens: [["Rosa's bicycle", "s"], ["was", "aux"], ["stolen", "v"], ["last week.", "time"]],
      reason: "被动语态 was + 过去分词，用 stolen（stole 是过去式）。",
      tags: ["不规则动词", "被动语态"],
      verbs: ["steal"]
    },
    {
      id: "u24-24.3-12",
      unit: 24,
      exercise: "24.3 #12",
      date: "2026-12-16",
      prompt: "I've never ___ a horse. (ride)",
      userAnswer: "rade",
      correctAnswer: "I've never ridden a horse.",
      tokens: [["I", "s"], ["'ve never", "wh"], ["ridden", "v"], ["a horse.", "o"]],
      reason: "ride - rode - ridden，完成时用过去分词 ridden（注意双写 d，没有 rade）。",
      tags: ["不规则动词"],
      verbs: ["ride"]
    },
    {
      id: "u24-24.3-13",
      unit: 24,
      exercise: "24.3 #13",
      date: "2026-12-16",
      prompt: "Julia is a good friend of mine. I've ___ her for a long time. (know)",
      userAnswer: "knew",
      correctAnswer: "I've known her for a long time.",
      tokens: [["I", "s"], ["'ve", "aux"], ["known", "v"], ["her", "o"], ["for a long time.", "time"]],
      reason: "I've = I have，完成时用过去分词 known（knew 是过去式）。",
      tags: ["不规则动词"],
      verbs: ["know"]
    },
    {
      id: "u24-24.3-14",
      unit: 24,
      exercise: "24.3 #14",
      date: "2026-12-16",
      prompt: "Yesterday I ___ and ___ my leg. (fall / hurt)",
      userAnswer: "fallen；hurted",
      correctAnswer: "Yesterday I fell and hurt my leg.",
      tokens: [["Yesterday", "time"], ["I", "s"], ["fell and hurt", "v"], ["my leg.", "o"]],
      reason: "Yesterday 是一般过去时，fall 的过去式是 fell（fallen 是分词）；hurt 三形同形，过去式还是 hurt（没有 hurted）。",
      tags: ["不规则动词"],
      verbs: ["fall", "hurt"]
    },
    {
      id: "u24-24.3-15",
      unit: 24,
      exercise: "24.3 #15",
      date: "2026-12-16",
      prompt: "My brother ___ in the London Marathon last year. Have you ever ___ in a marathon? (run / run)",
      userAnswer: "runned；runned",
      correctAnswer: "My brother ran ... last year. Have you ever run ...?",
      tokens: [["My brother", "s"], ["ran", "v"], ["last year.", "time"], ["｜ Have you ever", "o"], ["run?", "v"]],
      reason: "run 是不规则动词（run - ran - run），没有 runned：last year 用过去式 ran，Have you ever 用过去分词 run。",
      tags: ["不规则动词"],
      verbs: ["run"]
    },
    {
      id: "u24-24.4-5",
      unit: 24,
      exercise: "24.4 #5",
      date: "2026-12-16",
      prompt: "We were ___ by loud music in the middle of the night.",
      userAnswer: "waked up",
      correctAnswer: "We were woken up by loud music in the middle of the night.",
      tokens: [["We", "s"], ["were", "aux"], ["woken up", "v"], ["by loud music.", "o"]],
      reason: "wake 是不规则动词（wake - woke - woken），被动语态用过去分词 woken up。",
      tags: ["不规则动词", "被动语态"],
      verbs: ["wake"]
    },
    {
      id: "u24-24.4-6",
      unit: 24,
      exercise: "24.4 #6",
      date: "2026-12-16",
      prompt: "Stephanie jumped into the river and ___ to the other side.",
      userAnswer: "swimmed",
      correctAnswer: "Stephanie jumped into the river and swam to the other side.",
      tokens: [["Stephanie", "s"], ["jumped ... and", "o"], ["swam", "v"], ["to the other side.", "o"]],
      reason: "swim 是不规则动词（swim - swam - swum），没有 swimmed，一般过去时用 swam。",
      tags: ["不规则动词"],
      verbs: ["swim"]
    }
  ],

  verbs: [
    {
      base: "steal",
      past: "stole",
      pp: "stolen",
      meaning: "偷；窃取",
      tip: "过去式变 o，分词加 -n",
      mistakeIds: ["u21-21.1-10", "u22-22.3-9a", "u24-24.3-7"]
    },
    {
      base: "build",
      past: "built",
      pp: "built",
      meaning: "建造",
      tip: "d 变 t，过去式与分词同形",
      mistakeIds: ["u21-21.1-12", "u22-22.3-6", "u23-23.3-7"]
    },
    {
      base: "make",
      past: "made",
      pp: "made",
      meaning: "制造；制作",
      tip: "k 变 d，过去式与分词同形",
      mistakeIds: ["u21-21.3-3", "u22-22.3-5", "u23-23.4-7"]
    },
    {
      base: "wake",
      past: "woke",
      pp: "woken",
      meaning: "醒来；唤醒",
      tip: "不是 waken/waked，而是 woke / woken",
      mistakeIds: ["u21-21.1-13", "u24-24.4-5"]
    },
    {
      base: "break",
      past: "broke",
      pp: "broken",
      meaning: "打破；弄坏",
      tip: "与 speak / wake 同族：变 o 再加 -en",
      mistakeIds: ["u21-21.1-14"]
    },
    {
      base: "send",
      past: "sent",
      pp: "sent",
      meaning: "寄；发送",
      tip: "d 变 t（同 build / lend / spend）",
      mistakeIds: ["u21-21.2-3"]
    },
    {
      base: "speak",
      past: "spoke",
      pp: "spoken",
      meaning: "说（语言）；讲话",
      tip: "不是 speaken，而是 spoke / spoken",
      mistakeIds: ["u21-21.2-6"]
    },
    {
      base: "give",
      past: "gave",
      pp: "given",
      meaning: "给；赠送",
      tip: "过去式 gave，分词回归原形元音 + n → given",
      mistakeIds: ["u21-21.3-5"]
    },
    {
      base: "show",
      past: "showed",
      pp: "shown",
      meaning: "展示；放映",
      tip: "过去式规则加 -ed，分词常用 shown",
      mistakeIds: ["u21-21.3-6"]
    },
    {
      base: "cut",
      past: "cut",
      pp: "cut",
      meaning: "切；割；修剪",
      tip: "三形完全一致（cut / cut / cut）",
      mistakeIds: ["u22-22.1-4"]
    },
    {
      base: "come",
      past: "came",
      pp: "come",
      meaning: "来",
      tip: "过去式变 a，分词变回 come",
      mistakeIds: ["u14-14.2-3"]
    },
    {
      base: "drive",
      past: "drove",
      pp: "driven",
      meaning: "驾驶；开车",
      tip: "过去式变 o，分词回归短音 i + -en",
      mistakeIds: ["u14-14.2-5"]
    },
    {
      base: "hit",
      past: "hit",
      pp: "hit",
      meaning: "撞击；击中",
      tip: "三形完全一致，绝不写 hitted",
      mistakeIds: ["u14-14.2-7"]
    },
    {
      base: "lose",
      past: "lost",
      pp: "lost",
      meaning: "丢失；失去",
      tip: "过去式与分词同为 lost，绝不写 losed",
      mistakeIds: ["u14-14.2-10"]
    },
    {
      base: "wear",
      past: "wore",
      pp: "worn",
      meaning: "穿；戴",
      tip: "wore（过去式）｜ worn（分词，需配 have/be）",
      mistakeIds: ["u20-20.1-5"]
    },
    {
      base: "blow",
      past: "blew",
      pp: "blown",
      meaning: "吹；刮风",
      tip: "过去式变 ew，分词加 -n",
      mistakeIds: ["u22-22.3-9b"]
    },
    {
      base: "eat",
      past: "ate",
      pp: "eaten",
      meaning: "吃",
      tip: "ate（过去式）｜ eaten（分词，配 have/be）",
      mistakeIds: ["u23-23.5-3"]
    },
    {
      base: "sit",
      past: "sat",
      pp: "sat",
      meaning: "坐",
      tip: "i 变 a，过去式与分词同为 sat",
      mistakeIds: ["u24-24.1-8"]
    },
    {
      base: "catch",
      past: "caught",
      pp: "caught",
      meaning: "抓住；赶上",
      tip: "不写 catched，与 teach → taught 同族",
      mistakeIds: ["u24-24.1-13"]
    },
    {
      base: "understand",
      past: "understood",
      pp: "understood",
      meaning: "理解；明白",
      tip: "跟着 stand 变：stood → understood",
      mistakeIds: ["u24-24.1-15"]
    },
    {
      base: "drink",
      past: "drank",
      pp: "drunk",
      meaning: "喝",
      tip: "i - a - u 变化（drink / drank / drunk）",
      mistakeIds: ["u24-24.2-4"]
    },
    {
      base: "write",
      past: "wrote",
      pp: "written",
      meaning: "写",
      tip: "过去式 wrote，分词双写 t → written",
      mistakeIds: ["u24-24.2-7"]
    },
    {
      base: "forget",
      past: "forgot",
      pp: "forgotten",
      meaning: "忘记",
      tip: "分词双写 t → forgotten",
      mistakeIds: ["u24-24.2-14"]
    },
    {
      base: "see",
      past: "saw",
      pp: "seen",
      meaning: "看见",
      tip: "saw（过去式）｜ seen（分词，配 have/be）",
      mistakeIds: ["u24-24.3-6"]
    },
    {
      base: "ride",
      past: "rode",
      pp: "ridden",
      meaning: "骑（马/车）",
      tip: "同 write：rode → ridden（双写 d）",
      mistakeIds: ["u24-24.3-12"]
    },
    {
      base: "know",
      past: "knew",
      pp: "known",
      meaning: "知道；认识",
      tip: "过去式变 ew，分词加 -n（同 blow）",
      mistakeIds: ["u24-24.3-13"]
    },
    {
      base: "fall",
      past: "fell",
      pp: "fallen",
      meaning: "跌倒；落下",
      tip: "过去式 fell，分词 fallen（配 have/be）",
      mistakeIds: ["u24-24.3-14"]
    },
    {
      base: "hurt",
      past: "hurt",
      pp: "hurt",
      meaning: "伤害；弄疼",
      tip: "三形完全一致，绝不写 hurted",
      mistakeIds: ["u24-24.3-14"]
    },
    {
      base: "run",
      past: "ran",
      pp: "run",
      meaning: "跑",
      tip: "A-B-A：过去式 ran，分词变回 run（无 runned）",
      mistakeIds: ["u24-24.3-15"]
    },
    {
      base: "swim",
      past: "swam",
      pp: "swum",
      meaning: "游泳",
      tip: "i - a - u 变化（swim / swam / swum，无 swimmed）",
      mistakeIds: ["u24-24.4-6"]
    }
  ]
};
