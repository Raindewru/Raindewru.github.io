window.ENGLISH_DATA.units.push(
  // ===== 形容词与副词 (Units 85-92) =====
  {
    unit: 85, group: "形容词与副词", title: "old / nice / interesting 等（形容词）", subtitle: "形容词的位置与感官动词", status: "ready",
    coreIdea: "形容词修饰名词（放名词前，如 a nice day）或跟在 be / look / feel / smell / taste / sound 等感官系动词后面。",
    formulas: [
      { label: "系动词 + 形容词", tokens: [["You", "s"], ["look", "v"], ["tired.", "o"]], coreSummary: "look / feel / sound / taste + 形容词（绝不用副词 tiredly）" }
    ],
    classics: [
      { zh: "这汤闻起来很香。", tokens: [["This soup", "s"], ["smells", "v"], ["good.", "o"]], note: "smells + 形容词 good，不是 well。" },
      { zh: "我买了一件新夹克。", tokens: [["I", "s"], ["bought", "v"], ["a new jacket.", "o"]], note: "形容词放在名词前面。" }
    ],
    pitfalls: ["英文形容词没有复数形式（nice shoes ✅ / nices shoes ❌）。"]
  },
  {
    unit: 86, group: "形容词与副词", title: "quickly / badly / suddenly 等（副词）", subtitle: "副词修饰动作", status: "ready",
    coreIdea: "副词（大多由形容词 + -ly 构成）用来说明动作“怎么样地发生”。特殊：good → well；fast / hard / late 形容词和副词同形！",
    formulas: [
      { label: "动词 + 副词", tokens: [["He", "s"], ["speaks", "v"], ["English", "o"], ["very well.", "o"]], coreSummary: "修饰动词 speak 要用副词 well（不能说 speaks English good）" }
    ],
    classics: [
      { zh: "雨下得很大。", tokens: [["It", "s"], ["rained", "v"], ["heavily.", "o"]], note: "heavy → heavily。" },
      { zh: "他工作非常努力。", tokens: [["He", "s"], ["works", "v"], ["very hard.", "o"]], note: "hard 本身就是副词（hardly 的意思是“几乎不”，完全不同！）。" }
    ],
    pitfalls: ["区分 hard（努力地）和 hardly（几乎不）。"]
  },
  {
    unit: 87, group: "形容词与副词", title: "old / older · expensive / more expensive", subtitle: "比较级变化规则", status: "ready",
    coreIdea: "两者比较：单音节短词加 -er（older / bigger / happier），多音节长词前加 more（more expensive）。不规则：good → better，bad → worse，far → further。",
    formulas: [
      { label: "短词 -er / 长词 more", tokens: [["This hotel", "s"], ["is", "aux"], ["more expensive.", "o"]], coreSummary: "绝不能写 more older（more 和 -er 不能叠用！）" }
    ],
    classics: [
      { zh: "我想要一辆更大点的车。", tokens: [["I", "s"], ["want", "v"], ["a bigger car.", "o"]], note: "big 重读闭音节双写 g → bigger。" },
      { zh: "今天感觉好多了。", tokens: [["I", "s"], ["feel", "v"], ["much better", "o"], ["today.", "time"]], note: "用 much / a lot 修饰比较级（“……得多”）。" }
    ],
    pitfalls: ["修饰比较级用 much（much better），不能用 very（very better ❌）。"]
  },
  {
    unit: 88, group: "形容词与副词", title: "older than ... / more expensive than ...", subtitle: "用 than 连接比较对象", status: "ready",
    coreIdea: "把两者放在一起比，中间用 than 连接；than 后面的人称代词口语常用宾格（than me / than him），或补出助动词（than I am）。",
    formulas: [
      { label: "A + 比较级 + than + B", tokens: [["Rome", "s"], ["is", "aux"], ["older than", "o"], ["Athens.", "o"]], coreSummary: "主干：Rome is older ｜ 比较对象：than Athens" }
    ],
    classics: [
      { zh: "她比我高。", tokens: [["She", "s"], ["is", "aux"], ["taller than", "o"], ["me.", "o"]], note: "口语常见 taller than me（或 taller than I am）。" },
      { zh: "出租车比公交车贵。", tokens: [["Taxis", "s"], ["are", "aux"], ["more expensive than", "o"], ["buses.", "o"]], note: "复数对应 are。" }
    ],
    pitfalls: ["不要漏掉 than（不要写成 older as）。"]
  },
  {
    unit: 89, group: "形容词与副词", title: "not as ... as", subtitle: "同级比较与“不如……”", status: "ready",
    coreIdea: "表示“和……一样”用 as + 原级 + as；表示“不如……”用 not as + 原级 + as（注意中间用原级，不能用比较级！）。",
    formulas: [
      { label: "not as + 原级 + as", tokens: [["Rome", "s"], ["isn't", "wh"], ["as old as", "o"], ["Athens.", "o"]], coreSummary: "as ... as 中间永远用原级（old），绝不用 older" }
    ],
    classics: [
      { zh: "你没我那么高。", tokens: [["You", "s"], ["aren't", "wh"], ["as tall as", "o"], ["me.", "o"]], note: "等价于 I'm taller than you.。" },
      { zh: "尽量快点。", tokens: [["Come", "v"], ["as soon as", "time"], ["possible.", "o"]], note: "固定高频表达：as soon as possible。" }
    ],
    pitfalls: ["not as older as ❌ → not as old as ✅。"]
  },
  {
    unit: 90, group: "形容词与副词", title: "the oldest / the most expensive", subtitle: "最高级", status: "ready",
    coreIdea: "三者及以上比较“最……”：短词用 the + -est（the oldest），长词用 the most + 原级（the most expensive）。不规则：the best / the worst。",
    formulas: [
      { label: "the + 最高级", tokens: [["What", "wh"], ["is", "aux"], ["the longest river", "s"], ["in the world?", "o"]], coreSummary: "最高级前面通常必加 the，范围用 in（空间）或 of（同类）" }
    ],
    classics: [
      { zh: "这是我看过最好的一部电影。", tokens: [["It's", "s"], ["the best film", "o"], ["I've ever seen.", "o"]], note: "最高级常与 I've ever ...（现在完成时）连用。" },
      { zh: "昨天是一年中最冷的一天。", tokens: [["Yesterday", "time"], ["was", "aux"], ["the coldest day", "o"], ["of the year.", "o"]], note: "cold → the coldest。" }
    ],
    pitfalls: ["最高级后面接地点范围用 in（in the world / in my class），不用 of。"]
  },
  {
    unit: 91, group: "形容词与副词", title: "enough", subtitle: "“足够”的位置规则", status: "ready",
    coreIdea: "牢记“前名后形”：enough 放在名词前面（enough money），放在形容词/副词后面（old enough / fast enough）！",
    formulas: [
      { label: "前名后形", tokens: [["He", "s"], ["isn't", "wh"], ["old enough", "o"], ["to drive.", "o"]], coreSummary: "enough money（在名词前） vs old enough（在形容词后）" }
    ],
    classics: [
      { zh: "我们时间不够了。", tokens: [["We", "s"], ["don't have", "wh"], ["enough time.", "o"]], note: "time 是名词，enough 放前面。" },
      { zh: "这水不够热。", tokens: [["The water", "s"], ["isn't", "wh"], ["hot enough.", "o"]], note: "hot 是形容词，enough 放后面。" }
    ],
    pitfalls: ["enough old ❌ → old enough ✅。"]
  },
  {
    unit: 92, group: "形容词与副词", title: "too", subtitle: "“太……（以至于不行）”", status: "ready",
    coreIdea: "too 表示“超过限度、过分了”（含负面结果），结构为 too + 形容词/副词 (+ for 人) (+ to do)；不要把 too 当成“非常 very”用！",
    formulas: [
      { label: "too ... to ...（太……而不能）", tokens: [["This coffee", "s"], ["is", "aux"], ["too hot", "o"], ["to drink.", "o"]], coreSummary: "太烫了以至于喝不了（自带否定结果，to drink 后不加 it）" }
    ],
    classics: [
      { zh: "这双鞋对我来说太小了。", tokens: [["These shoes", "s"], ["are", "aux"], ["too small", "o"], ["for me.", "o"]], note: "对某人来说用 for。" },
      { zh: "我太累了，走不动了。", tokens: [["I", "s"], ["'m", "aux"], ["too tired", "o"], ["to walk.", "o"]], note: "too + adj + to do。" }
    ],
    pitfalls: ["夸别人“你太好了”通常用 very nice，不用 too nice（too 带有“过头了”的意思）。"]
  },

  // ===== 词序 (Units 93-96) =====
  {
    unit: 93, group: "词序", title: "He speaks English very well.（词序 1）", subtitle: "动宾紧密与方式·地点·时间", status: "ready",
    coreIdea: "动词和宾语永远紧贴在一起，中间不插任何修饰！修饰成分放句尾，顺序为：地点 → 时间（Place before Time）。",
    formulas: [
      { label: "主干紧凑 + 地点在前时间在后", tokens: [["I", "s"], ["went", "v"], ["to the bank", "o"], ["yesterday.", "time"]], coreSummary: "speaks English very well ✅（speaks very well English ❌）" }
    ],
    classics: [
      { zh: "她昨晚在派对上玩得很开心。", tokens: [["We", "s"], ["had", "v"], ["a great time", "o"], ["at the party", "o"], ["last night.", "time"]], note: "先地点 at the party，后时间 last night。" },
      { zh: "他英语说得很好。", tokens: [["He", "s"], ["speaks", "v"], ["English", "o"], ["very well.", "o"]], note: "宾语 English 紧跟动词 speaks。" }
    ],
    pitfalls: ["I like very much music ❌ → I like music very much ✅。"]
  },
  {
    unit: 94, group: "词序", title: "always / usually / often 等（词序 2）", subtitle: "频率副词的位置", status: "ready",
    coreIdea: "口诀：“be 情助之后，实义动词之前”。如果只有一个动词且是实义动词，放它前面（always go）；如果有 be/助动词，放它们后面（am always / don't usually）。",
    formulas: [
      { label: "be 后实前", tokens: [["She", "s"], ["is", "aux"], ["always", "time"], ["late.", "o"]], coreSummary: "is always（be 后） vs always arrives（实义动词前）" }
    ],
    classics: [
      { zh: "我通常开车去上班。", tokens: [["I", "s"], ["usually", "time"], ["go", "v"], ["to work by car.", "o"]], note: "实义动词 go 前面。" },
      { zh: "我从来没去过美国。", tokens: [["I", "s"], ["have", "aux"], ["never", "wh"], ["been", "v"], ["to the USA.", "o"]], note: "放在第一个助动词 have 和实义分词 been 中间。" }
    ],
    pitfalls: ["否定句中 usually / often 放在 don't 后面（I don't usually go out）。"]
  },
  {
    unit: 95, group: "词序", title: "still / yet / already", subtitle: "“仍然 / 已经 / 还没”的位置", status: "ready",
    coreIdea: "still（仍然，放句中、be 后实前）；already（已经，放句中）；yet（还/已经，专门放否定句和疑问句的句末！）。",
    formulas: [
      { label: "yet 放句末", tokens: [["Have", "aux"], ["you", "s"], ["finished", "v"], ["yet?", "time"]], coreSummary: "still 在句中 ｜ already 在句中 ｜ yet 在句末" }
    ],
    classics: [
      { zh: "雨还在下吗？", tokens: [["Is", "aux"], ["it", "s"], ["still", "time"], ["raining?", "v"]], note: "still 放 be 动词后面。" },
      { zh: "他已经走了。", tokens: [["He", "s"], ["has", "aux"], ["already", "time"], ["left.", "v"]], note: "already 放助动词和分词中间。" }
    ],
    pitfalls: ["否定句“还没”用 haven't ... yet，不能用 still 在句末。"]
  },
  {
    unit: 96, group: "词序", title: "Give me that book! / Give it to me!", subtitle: "双宾语语序", status: "ready",
    coreIdea: "give / send / show / lend / buy 后可接两个宾语：1) 动词 + 人 + 物；2) 动词 + 物 + to/for + 人。当“物”是代词 it / them 时，只能用第 2 种！",
    formulas: [
      { label: "代词必须放前面", tokens: [["Give", "v"], ["it", "o"], ["to me.", "o"]], coreSummary: "Give me the book ✅ = Give the book to me ✅ ｜ Give it to me ✅（Give me it ❌）" }
    ],
    classics: [
      { zh: "我给你买了些花。", tokens: [["I", "s"], ["bought", "v"], ["some flowers", "o"], ["for you.", "o"]], note: "buy / get / make 搭配介词 for。" },
      { zh: "请把那张照片给我看看。", tokens: [["Show", "v"], ["me", "o"], ["that photo.", "o"]], note: "名词放后面可直接说 Show me that photo。" }
    ],
    pitfalls: ["永远记住：Give it to me / Send them to her，绝不说 Give me it。"]
  },

  // ===== 连词与从句 (Units 97-102) =====
  {
    unit: 97, group: "连词与从句", title: "and / but / or / so / because", subtitle: "并列连词与因果", status: "ready",
    coreIdea: "and（并列）、but（转折）、or（选择或否定并列）、so（所以，引出结果）、because（因为，引出原因）。英文里 because 和 so 绝不同时出现！",
    formulas: [
      { label: "because 与 so 二选一", tokens: [["I", "s"], ["stayed at home", "v"], ["because", "o"], ["it was raining.", "o"]], coreSummary: "不能写 Because it was raining, so I stayed at home." }
    ],
    classics: [
      { zh: "我既不喜欢茶也不喜欢咖啡。", tokens: [["I", "s"], ["don't like", "wh"], ["tea", "o"], ["or", "o"], ["coffee.", "o"]], note: "否定句中的“和”用 or，不用 and。" },
      { zh: "天气很好，所以我们去散步了。", tokens: [["It was nice,", "o"], ["so", "o"], ["we went for a walk.", "o"]], note: "so 引出结果。" }
    ],
    pitfalls: ["虽然中文常说“因为……所以……”，但英文里只留一个（because 或 so）。"]
  },
  {
    unit: 98, group: "连词与从句", title: "when ...", subtitle: "时间状语从句（主将从现）", status: "ready",
    coreIdea: "当主句是将来时（will / going to）时，when / before / after / until / as soon as 引导的时间从句里，必须用一般现在时表示将来（主将从现）！",
    formulas: [
      { label: "主将从现", tokens: [["I'll", "s"], ["phone", "v"], ["you", "o"], ["when I get home.", "time"]], coreSummary: "主句 I'll phone（将来）｜ 从句 when I get home（用一般现在时，不用 will get）" }
    ],
    classics: [
      { zh: "我回来之前请别走。", tokens: [["Wait here", "v"], ["until I come back.", "time"]], note: "until 后用一般现在时 come back。" },
      { zh: "天黑时我们点亮了灯。", tokens: [["When it got dark,", "time"], ["we", "s"], ["switched on", "v"], ["the lights.", "o"]], note: "过去时间双方都用过去时。" }
    ],
    pitfalls: ["when I will arrive ❌ → when I arrive ✅。"]
  },
  {
    unit: 99, group: "连词与从句", title: "if we go ... / if you see ... 等", subtitle: "真实条件句（主将从现）", status: "ready",
    coreIdea: "谈论“如果发生某事（很有可能发生），将会怎样”：if 从句用一般现在时，主句用 will / can / 祈使句。",
    formulas: [
      { label: "If + 一般现在时, ... will ...", tokens: [["If it", "s"], ["rains", "v"], ["tomorrow,", "time"], ["we'll stay at home.", "o"]], coreSummary: "If 从句绝不用 will（不用 If it will rain）" }
    ],
    classics: [
      { zh: "如果你看见汤姆，告诉他给我打电话。", tokens: [["If you see Tom,", "o"], ["tell", "v"], ["him to phone me.", "o"]], note: "主句也可以是祈使句。" },
      { zh: "如果我们现在不走，就会迟到了。", tokens: [["If we", "s"], ["don't leave", "wh"], ["now, we'll be late.", "o"]], note: "从句否定用 don't。" }
    ],
    pitfalls: ["分清 if（如果，表条件）和 when（当……时，必然发生）。"]
  },
  {
    unit: 100, group: "连词与从句", title: "if I had ... / if we went ... 等", subtitle: "虚拟条件句（与现实相反的假设）", status: "ready",
    coreIdea: "想象一件“现在不可能或与事实相反的事”（假如我有钱……）：if 从句动词退回到过去式（be 常用 were），主句用 would + 动词原形！",
    formulas: [
      { label: "虚拟语气：if + 过去式, ... would + 原形", tokens: [["If I", "s"], ["had", "v"], ["a lot of money,", "o"], ["I", "s"], ["would", "aux"], ["travel.", "v"]], coreSummary: "这里的 had / went 不是指过去，而是表示“纯属假设，现实并非如此”" }
    ],
    classics: [
      { zh: "如果我是你，我就不买那件外套。", tokens: [["If I", "s"], ["were", "aux"], ["you, I", "s"], ["wouldn't", "wh"], ["buy", "v"], ["that coat.", "o"]], note: "固定建议句型：If I were you, I would...。" },
      { zh: "要是明天放假你会干嘛？", tokens: [["What would you do", "o"], ["if you", "s"], ["didn't have to", "wh"], ["work tomorrow?", "time"]], note: "与将来现实相反也用过去式。" }
    ],
    pitfalls: ["if 从句里绝不能放 would（If I would have ❌ → If I had ✅）。"]
  },
  {
    unit: 101, group: "连词与从句", title: "a person who ... / a thing that/which ...", subtitle: "定语从句 1（关系词作主语）", status: "ready",
    coreIdea: "用一个句子去修饰名词（……的人 / ……的东西）：指人用 who / that，指物用 which / that，放在被修饰的名词正后面。",
    formulas: [
      { label: "名词 + who/which/that + 动词", tokens: [["A thief is", "o"], ["a person", "s"], ["who steals", "v"], ["things.", "o"]], coreSummary: "who 在从句里作主语（偷东西的人），不能省略" }
    ],
    classics: [
      { zh: "住在我隔壁的那个女人是个医生。", tokens: [["The woman", "s"], ["who lives next door", "o"], ["is", "aux"], ["a doctor.", "o"]], note: "主干：The woman is a doctor ｜ 修饰：who lives next door。" },
      { zh: "我丢了那把开前门的钥匙。", tokens: [["I lost the key", "o"], ["that opens", "v"], ["the front door.", "o"]], note: "指物用 that 或 which。" }
    ],
    pitfalls: ["关系词后面不要再重复加代词（a person who he steals ❌）。"]
  },
  {
    unit: 102, group: "连词与从句", title: "the people we met / the hotel you stayed at", subtitle: "定语从句 2（关系词可省略）", status: "ready",
    coreIdea: "当修饰语里的主语是另一个人（如 we met / you stayed at）时，中间的 who / that / which 通常直接省略不说！",
    formulas: [
      { label: "省略关系词", tokens: [["The hotel", "s"], ["we stayed at", "o"], ["was", "aux"], ["very clean.", "o"]], coreSummary: "主干：The hotel was very clean ｜ 修饰：(that) we stayed at" }
    ],
    classics: [
      { zh: "我们昨天见到的那些人很友好。", tokens: [["The people", "s"], ["we met yesterday", "o"], ["were", "aux"], ["very friendly.", "o"]], note: "中间省略了 who/that。" },
      { zh: "你正在找的东西在这儿。", tokens: [["Here is the book", "o"], ["you're looking for.", "o"]], note: "介词 for 留在从句末尾。" }
    ],
    pitfalls: ["定语从句末尾的介词不能漏（the hotel we stayed at ✅ / stayed ❌）。"]
  },

  // ===== 介词 (Units 103-113) =====
  {
    unit: 103, group: "介词", title: "at 8 o'clock / on Monday / in April", subtitle: "时间介词 1（点·天·月年）", status: "ready",
    coreIdea: "时间三层坐标：at + 精确时刻（at 8:00 / at night）；on + 具体某一天或某天的早中晚（on Monday / on 25 April）；in + 月份/季节/年份/泛指早中晚（in April / in the morning）。",
    formulas: [
      { label: "at / on / in", tokens: [["The meeting is", "o"], ["on Monday", "time"], ["at 9 o'clock.", "time"]], coreSummary: "at 点时刻 ｜ on 具体日 ｜ in 月季年" }
    ],
    classics: [
      { zh: "我通常早上七点起床。", tokens: [["I", "s"], ["usually", "time"], ["get up", "v"], ["at 7 o'clock", "time"], ["in the morning.", "time"]], note: "泛指早上用 in the morning，但具体到“周一早上”用 on Monday morning。" },
      { zh: "今年/去年/下周/今天不加介词！", tokens: [["Are you going out", "o"], ["this evening?", "time"]], note: "this / last / next / every 前面不加 at/on/in！" }
    ],
    pitfalls: ["on Monday morning ✅ / in Monday morning ❌；last week ✅ / in last week ❌。"]
  },
  {
    unit: 104, group: "介词", title: "from ... to / until / since / for", subtitle: "时间介词 2（起止与持续）", status: "ready",
    coreIdea: "from A to B（从 A 到 B）；until（直到……为止）；since + 过去起点（配完成时）；for + 一段时间。",
    formulas: [
      { label: "until（直到）", tokens: [["I", "s"], ["waited", "v"], ["until 5 o'clock.", "time"]], coreSummary: "until + 时间点（表示动作一直持续到那个点）" }
    ],
    classics: [
      { zh: "我从周一工作到周五。", tokens: [["I", "s"], ["work", "v"], ["from Monday to Friday.", "time"]], note: "起止区间用 from ... to。" },
      { zh: "她从三点一直等到了现在。", tokens: [["She", "s"], ["has been", "aux"], ["waiting", "v"], ["since 3 o'clock.", "time"]], note: "since 配现在完成时。" }
    ],
    pitfalls: ["until + 时间点，for + 时间长度（waited for two hours / waited until 5 o'clock）。"]
  },
  {
    unit: 105, group: "介词", title: "before / after / during / while", subtitle: "时间介词 3（先后与期间）", status: "ready",
    coreIdea: "during + 名词（在……期间，如 during the film）；while + 主语+动词句子（当……的时候，如 while we were eating）。",
    formulas: [
      { label: "during(名词) vs while(句子)", tokens: [["We didn't speak", "o"], ["during the meal.", "time"]], coreSummary: "during + 名词 ｜ while + 完整句子（主语+动词）" }
    ],
    classics: [
      { zh: "我看电视时睡着了。", tokens: [["I", "s"], ["fell asleep", "v"], ["while I was watching TV.", "time"]], note: "后面是句子，必须用 while。" },
      { zh: "在假期期间我认识了很多人。", tokens: [["I met a lot of people", "o"], ["during my holiday.", "time"]], note: "后面是名词短语，用 during。" }
    ],
    pitfalls: ["绝不能写 during I was watching TV（during 后面只能接名词）。"]
  },
  {
    unit: 106, group: "介词", title: "in / at / on（地点 1）", subtitle: "内部、某点与表面", status: "ready",
    coreIdea: "空间三坐标：in = 在内部/封闭空间（in a box / in a room / in London）；at = 在某一点/位置（at the door / at the bus stop）；on = 在表面上（on the table / on the wall）。",
    formulas: [
      { label: "in / at / on", tokens: [["There's a picture", "o"], ["on the wall.", "o"]], coreSummary: "in 空间内部 ｜ on 表面接触 ｜ at 某个点" }
    ],
    classics: [
      { zh: "有人在门口。", tokens: [["There's", "o"], ["somebody", "s"], ["at the door.", "o"]], note: "站在门那个位置点，用 at。" },
      { zh: "书在桌子上。", tokens: [["The book", "s"], ["is", "aux"], ["on the table.", "o"]], note: "接触表面用 on。" }
    ],
    pitfalls: ["in bed（在床上/被窝里）、on the second floor（在二楼）。"]
  },
  {
    unit: 107, group: "介词", title: "in / at / on（地点 2）", subtitle: "固定场所表达", status: "ready",
    coreIdea: "高频场所固定搭配：in hospital / in prison / in the sky / in a street；at home / at work / at school / at university / at the station；on a bus / on a train / on a bike。",
    formulas: [
      { label: "公共交通多用 on", tokens: [["She", "s"], ["is", "aux"], ["on the bus", "o"], ["now.", "time"]], coreSummary: "on a bus / train / plane（大车可站立） vs in a car / taxi（小车钻进去）" }
    ],
    classics: [
      { zh: "他昨天在医院。", tokens: [["He", "s"], ["was", "aux"], ["in hospital", "o"], ["yesterday.", "time"]], note: "住院用 in hospital。" },
      { zh: "我在车站见到了她。", tokens: [["I", "s"], ["met her", "v"], ["at the station.", "o"]], note: "车站/机场常用 at。" }
    ],
    pitfalls: ["in a car（坐在小汽车里） vs on a bus（在公交车上）。"]
  },
  {
    unit: 108, group: "介词", title: "to / in / at（地点 3）", subtitle: "方向移动 vs 静止位置", status: "ready",
    coreIdea: "有“移动去往某地”用 to（go to / come to / fly to）；静止在某地用 in / at（stay at / live in）。特别注意：arrive in 大地方 / arrive at 小地方，get to 地点，但 home 前全都不加介词！",
    formulas: [
      { label: "移动 to vs 静止 in/at", tokens: [["We", "s"], ["arrived", "v"], ["at the hotel", "o"], ["at 10 o'clock.", "time"]], coreSummary: "go to / get to / arrive at(小)·in(大) ｜ home 前不用 to" }
    ],
    classics: [
      { zh: "她昨天到了伦敦。", tokens: [["She", "s"], ["arrived", "v"], ["in London", "o"], ["yesterday.", "time"]], note: "城市是大地方用 arrive in。" },
      { zh: "我累了，我想回家。", tokens: [["I'm tired. I want", "o"], ["to go home.", "v"]], note: "go home / get home / arrive home 不加 to。" }
    ],
    pitfalls: ["绝不说 arrive to London，要说 arrive in London 或 get to London。"]
  },
  {
    unit: 109, group: "介词", title: "under, behind, opposite 等", subtitle: "方位介词", status: "ready",
    coreIdea: "掌握常用空间关系：next to（紧挨着）、between A and B（在两者之间）、in front of（在……前面）、behind（在……后面）、opposite（在……对面）、under（在……正下方）。",
    formulas: [
      { label: "常见方位", tokens: [["The bank is", "o"], ["opposite", "o"], ["the supermarket.", "o"]], coreSummary: "next to = beside ｜ in front of 反义词是 behind" }
    ],
    classics: [
      { zh: "猫在桌子下面。", tokens: [["The cat", "s"], ["is", "aux"], ["under", "o"], ["the table.", "o"]], note: "under 在正下方。" },
      { zh: "我坐在汤姆和凯特之间。", tokens: [["I", "s"], ["sat", "v"], ["between", "o"], ["Tom and Kate.", "o"]], note: "两者之间用 between ... and ...。" }
    ],
    pitfalls: ["区分 in front of（在外部的前面）和 in the front of（在内部的前排）。"]
  },
  {
    unit: 110, group: "介词", title: "up, over, through 等", subtitle: "动态轨迹介词", status: "ready",
    coreIdea: "表示移动路线：into（进入内部）、out of（从内部出来）、across（从表面横穿）、through（从内部穿过，如隧道/森林）、over（从上方跨过）、round（绕着）。",
    formulas: [
      { label: "across vs through", tokens: [["The train", "s"], ["went", "v"], ["through", "o"], ["the tunnel.", "o"]], coreSummary: "across 过马路/过河（表面）｜ through 穿隧道/穿树林（立体内部）" }
    ],
    classics: [
      { zh: "她跳进了游泳池。", tokens: [["She", "s"], ["jumped", "v"], ["into", "o"], ["the swimming pool.", "o"]], note: "强调从外到里的动作。" },
      { zh: "我们走过了马路。", tokens: [["We", "s"], ["walked", "v"], ["across", "o"], ["the road.", "o"]], note: "平面横穿用 across。" }
    ],
    pitfalls: ["分清 through（穿过立体空间）和 across（横穿平面）。"]
  },
  {
    unit: 111, group: "介词", title: "on / at / by / with / about", subtitle: "其他高频介词", status: "ready",
    coreIdea: "on holiday / on TV / on the phone；by car / by bus / by mistake（无冠词）；with a key（用工具） vs by + 人（被谁）；talk about（谈论）。",
    formulas: [
      { label: "交通工具 by vs on foot", tokens: [["I", "s"], ["go to work", "v"], ["by bus.", "o"]], coreSummary: "by car / by train（不加 a/the）｜ 步行固定用 on foot" }
    ],
    classics: [
      { zh: "这本书是莎士比亚写的。", tokens: [["This play", "s"], ["was written", "v"], ["by Shakespeare.", "o"]], note: "被动语态的动作发出者用 by。" },
      { zh: "我用钥匙开了门。", tokens: [["I", "s"], ["opened the door", "v"], ["with a key.", "o"]], note: "使用具体工具用 with。" }
    ],
    pitfalls: ["步行只能说 on foot，不能说 by foot。"]
  },
  {
    unit: 112, group: "介词", title: "afraid of ... / good at ... 等 · 介词 + -ing", subtitle: "形容词固定介词与动名词", status: "ready",
    coreIdea: "记住高频搭配：afraid of（害怕）、good/bad at（擅长/不擅长）、interested in（对……感兴趣）、sorry for/about。所有介词后面接动词，必须变成 V-ing！",
    formulas: [
      { label: "形容词 + 介词 + V-ing", tokens: [["Are", "aux"], ["you", "s"], ["good at", "o"], ["swimming?", "v"]], coreSummary: "介词（of/at/in/for/without/before）+ 动词-ing" }
    ],
    classics: [
      { zh: "我害怕坐飞机。", tokens: [["I", "s"], ["'m", "aux"], ["afraid of", "o"], ["flying.", "v"]], note: "of 是介词，fly 变 flying。" },
      { zh: "谢谢你的帮助。", tokens: [["Thank you", "o"], ["for", "o"], ["helping me.", "v"]], note: "for + helping。" }
    ],
    pitfalls: ["介词后面绝不直接接动词原形或 to do（good at swim ❌ → good at swimming ✅）。"]
  },
  {
    unit: 113, group: "介词", title: "listen to ... / look at ... 等（动词 + 介词）", subtitle: "动词固定介词搭配", status: "ready",
    coreIdea: "很多英语动词后面要接特定介词才能加宾语：listen to（听）、look at（看）、look for（寻找）、look after（照顾）、wait for（等）、depend on（取决于）。",
    formulas: [
      { label: "不及物动词 + 介词 + 宾语", tokens: [["Please", "o"], ["listen to", "v"], ["me!", "o"]], coreSummary: "listen 后面必须先加 to 才能接人或音乐" }
    ],
    classics: [
      { zh: "我在找我的钥匙。", tokens: [["I", "s"], ["'m", "aux"], ["looking for", "v"], ["my keys.", "o"]], note: "look at（看） vs look for（找） vs look after（照顾）。" },
      { zh: "这取决于天气。", tokens: [["It", "s"], ["depends on", "v"], ["the weather.", "o"]], note: "固定搭配 depend on。" }
    ],
    pitfalls: ["不要漏掉 listen 后面的 to 和 wait 后面的 for（wait me ❌ → wait for me ✅）。"]
  },

  // ===== 短语动词 (Units 114-115) =====
  {
    unit: 114, group: "短语动词", title: "go in / fall off / run away 等（短语动词 1）", subtitle: "动词 + 方向副词", status: "ready",
    coreIdea: "「动词 + 副词（in/out/up/down/away/off/back）」组合成画面感极强的动作，如 wake up（醒来）、get up（起床）、sit down（坐下）、come back（回来）。",
    formulas: [
      { label: "动词 + 副词", tokens: [["The thief", "s"], ["ran away.", "v"]], coreSummary: "从字面方向理解：run + away（跑开 = 逃跑）" }
    ],
    classics: [
      { zh: "我早上醒得很晚。", tokens: [["I", "s"], ["woke up", "v"], ["late", "o"], ["this morning.", "time"]], note: "wake - woke - woken。" },
      { zh: "快上车！", tokens: [["Get in!", "v"]], note: "简单直接的日常口语。" }
    ],
    pitfalls: ["被噪音吵醒（被动）：I was woken up by the noise.。"]
  },
  {
    unit: 115, group: "短语动词", title: "put on your shoes / put your shoes on（短语动词 2）", subtitle: "可拆及物短语动词的宾语位置", status: "ready",
    coreIdea: "带宾语的短语动词（put on / take off / turn on / turn off / pick up / knock down）：宾语是名词时放中间或后面都行；宾语是代词（it / them）时必须夹在正中间！",
    formulas: [
      { label: "代词必须夹在中间", tokens: [["Put", "v"], ["them", "o"], ["on.", "v"]], coreSummary: "put on your shoes = put your shoes on ｜ put them on ✅（put on them ❌）" }
    ],
    classics: [
      { zh: "请把灯关掉。", tokens: [["Please", "o"], ["turn", "v"], ["the light", "o"], ["off.", "v"]], note: "也可说 turn off the light。" },
      { zh: "那些房子正在被拆除。", tokens: [["The houses", "s"], ["are being", "aux"], ["knocked down.", "v"]], note: "被动语态里短语动词紧贴在一起（knocked down）。" }
    ],
    pitfalls: ["代词 it / them 绝不能放在短语动词的后面（turn off it ❌ → turn it off ✅）。"]
  }
);
