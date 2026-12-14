window.ENGLISH_DATA.units.push(
  // ===== 现在时 (Units 1-9) =====
  {
    unit: 1, group: "现在时", title: "am / is / are", subtitle: "be 动词现在时", status: "ready",
    coreIdea: "描述“是谁、是什么、怎么样、在哪里”（无动作）。I 配 am，单数/不可数配 is，复数/you 配 are。",
    formulas: [
      { label: "肯定与否定", tokens: [["These chairs", "s"], ["aren't", "aux"], ["beautiful, but", "o"], ["they", "s"], ["are", "aux"], ["comfortable.", "o"]], coreSummary: "主干：they are comfortable ｜ 不可用 there are（there are 后要接名词）" }
    ],
    classics: [
      { zh: "给你外套。", tokens: [["Here", "o"], ["is", "aux"], ["your coat.", "s"]], note: "递东西给别人用 Here's ...；It's your coat 只是陈述事实。" },
      { zh: "钻石可不便宜。", tokens: [["Diamonds", "s"], ["aren't", "wh"], ["cheap.", "o"]], note: "泛指一类事物（Diamonds）不加 the。" }
    ],
    pitfalls: ["there are 表示“某地有某物”，后面必须接名词，不能直接接形容词 comfortable。"]
  },
  {
    unit: 2, group: "现在时", title: "am / is / are（疑问句）", subtitle: "be 动词疑问句", status: "ready",
    coreIdea: "直接提问时，把 am / is / are 提到主语前面：疑问词 + be + 主语 + 其余部分。",
    formulas: [
      { label: "特殊疑问句倒装", tokens: [["Why", "wh"], ["are", "aux"], ["you", "s"], ["late?", "o"]], coreSummary: "句式：Why + are + you + late（绝不能写成 Why you are late?）" }
    ],
    classics: [
      { zh: "你的新鞋是什么颜色的？", tokens: [["What colour", "wh"], ["are", "aux"], ["your new shoes?", "s"]], note: "shoes 是复数，be 动词用 are。" },
      { zh: "这些橙子多少钱？", tokens: [["How much", "wh"], ["are", "aux"], ["these oranges?", "s"]], note: "these oranges 是主语，不能漏掉 are。" }
    ],
    pitfalls: ["Why you are late 只能用在间接问句里（I don't know why you are late.）。"]
  },
  {
    unit: 3, group: "现在时", title: "I am doing", subtitle: "现在进行时", status: "ready",
    coreIdea: "表示此时此刻正在发生的动作（am / is / are + 动词-ing）。",
    formulas: [
      { label: "正在进行结构", tokens: [["Somebody", "s"], ["is", "aux"], ["swimming", "v"], ["in the river.", "o"]], coreSummary: "主干：Somebody is swimming ｜ 修饰：in the river（地点）" }
    ],
    classics: [
      { zh: "我正在听音乐。", tokens: [["I", "s"], ["am", "aux"], ["listening", "v"], ["to music.", "o"]], note: "listen 重音在第一音节，不双写 n。" },
      { zh: "请安静，我在工作呢。", tokens: [["I", "s"], ["am", "aux"], ["working", "v"], ["now.", "time"]], note: "now 是现在进行时的典型时间线索。" }
    ],
    pitfalls: ["somebody / someone 语法上永远当单数，配 is。"]
  },
  {
    unit: 4, group: "现在时", title: "are you doing?", subtitle: "现在进行时的疑问式", status: "ready",
    coreIdea: "把 am / is / are 提到主语前面，动词-ing 留在主语后面。",
    formulas: [
      { label: "进行时疑问语序", tokens: [["What", "wh"], ["are", "aux"], ["you", "s"], ["doing", "v"], ["at the moment?", "time"]], coreSummary: "主干：are you doing ｜ 修饰：at the moment" }
    ],
    classics: [
      { zh: "外面在下雨吗？", tokens: [["Is", "aux"], ["it", "s"], ["raining?", "v"]], note: "简短回答：Yes, it is. / No, it isn't." },
      { zh: "孩子们在干什么？", tokens: [["What", "wh"], ["are", "aux"], ["the children", "s"], ["doing?", "v"]], note: "children 是复数，用 are。" }
    ],
    pitfalls: ["回答 Yes, I am 不能缩写成 Yes, I'm。"]
  },
  {
    unit: 5, group: "现在时", title: "I do / work / like 等", subtitle: "一般现在时", status: "ready",
    coreIdea: "表示日常习惯、客观事实或永久状态。只有 he / she / it 和单数名词作主语时，动词加 -s/-es。",
    formulas: [
      { label: "一般现在时", tokens: [["Children", "s"], ["usually", "time"], ["like", "v"], ["chocolate.", "o"]], coreSummary: "主干：Children like chocolate ｜ 修饰：usually（频率）" }
    ],
    classics: [
      { zh: "地球绕着太阳转。", tokens: [["The earth", "s"], ["goes", "v"], ["round the sun.", "o"]], note: "客观真理用一般现在时，the earth 单数加 -es。" },
      { zh: "她工作很努力。", tokens: [["She", "s"], ["works", "v"], ["very hard.", "o"]], note: "第三人称单数加 -s。" }
    ],
    pitfalls: ["children / people 是复数（等于 they），动词用原形，不加 -s。"]
  },
  {
    unit: 6, group: "现在时", title: "I don't ...", subtitle: "一般现在时的否定式", status: "ready",
    coreIdea: "实义动词否定用 don't / doesn't + 动词原形。助动词只负责否定，原句动词必须保留且还原为原形。",
    formulas: [
      { label: "助动词否定", tokens: [["He", "s"], ["doesn't", "wh"], ["have", "v"], ["a bath", "o"], ["every day.", "time"]], coreSummary: "主干：He doesn't have a bath ｜ has 变回原形 have" }
    ],
    classics: [
      { zh: "你每天做的事都一样，可不是吗？", tokens: [["You", "s"], ["don't", "wh"], ["do", "v"], ["the same thing", "o"], ["every day.", "time"]], note: "don't 是助动词，后面的 do 才是“做”，不能省略。" },
      { zh: "我不喜欢咖啡。", tokens: [["I", "s"], ["don't", "wh"], ["like", "v"], ["coffee.", "o"]], note: "I / we / you / they 用 don't。" }
    ],
    pitfalls: ["doesn't 后面绝不能接 -ing 或 -s，必须接动词原形。"]
  },
  {
    unit: 7, group: "现在时", title: "Do you ... ?", subtitle: "一般现在时的疑问式", status: "ready",
    coreIdea: "一般现在时提问：Do / Does + 主语 + 动词原形？用 Do 还是 Does 只看主语单复数。",
    formulas: [
      { label: "一般现在时疑问", tokens: [["Does", "aux"], ["your sister", "s"], ["live", "v"], ["in London?", "o"]], coreSummary: "主干：Does your sister live ｜ your 只是修饰，真正主语是 sister" }
    ],
    classics: [
      { zh: "这屋里有人会说中文吗？", tokens: [["Does", "aux"], ["somebody", "s"], ["in this room", "o"], ["speak", "v"], ["Chinese?", "o"]], note: "somebody 是单数，用 Does；in this room 是修饰。" },
      { zh: "他们周日工作吗？", tokens: [["Do", "aux"], ["they", "s"], ["work", "v"], ["on Sundays?", "time"]], note: "they 是第三人称复数，用 Do。" }
    ],
    pitfalls: ["不要看到 your 就用 do，要看 your 后面的核心名词是单数还是复数。"]
  },
  {
    unit: 8, group: "现在时", title: "I am doing 与 I do 比较", subtitle: "现在进行时 vs 一般现在时", status: "ready",
    coreIdea: "一般现在时 = 平时习惯/职业/状态动词；现在进行时 = 此刻正在做。同一句话前后半句可以切换时态！",
    formulas: [
      { label: "职业 vs 此刻", tokens: [["What", "wh"], ["does", "aux"], ["your sister", "s"], ["do?", "v"]], coreSummary: "问职业用 does...do；接“她此刻没上班”用 She isn't working at the moment." }
    ],
    classics: [
      { zh: "她喜欢音乐，但此刻没在听。", tokens: [["She", "s"], ["likes", "v"], ["music, but she", "o"], ["isn't", "wh"], ["listening", "v"], ["at the moment.", "time"]], note: "like 不用进行时；at the moment 用 isn't listening。" },
      { zh: "你从哪里来？", tokens: [["Where", "wh"], ["do", "aux"], ["you", "s"], ["come from?", "v"]], note: "空格后有原形 come，前面必用 do，绝不用 are。" }
    ],
    pitfalls: ["want / like / know / understand / remember 不用进行时；绝不能把 is 和 knows 叠在一起。"]
  },
  {
    unit: 9, group: "现在时", title: "I have ... / I've got ...", subtitle: "拥有与状态表达", status: "ready",
    coreIdea: "表示“拥有”或“长着某种特征”时，I have... 和 I've got... 意思相同；但表达“洗澡/吃饭”等动作时只能用 have（不用 have got）。",
    formulas: [
      { label: "拥有（两种等价写法）", tokens: [["She", "s"], ["has got", "v"], ["blue eyes.", "o"]], coreSummary: "等价于 She has blue eyes. ｜ 否定：She hasn't got / She doesn't have" }
    ],
    classics: [
      { zh: "你有时间吗？", tokens: [["Have", "aux"], ["you", "s"], ["got", "v"], ["any time?", "o"]], note: "也可说 Do you have any time?" },
      { zh: "我头痛。", tokens: [["I", "s"], ["'ve got", "v"], ["a headache.", "o"]], note: "表示生病、疼痛常用 have got。" }
    ],
    pitfalls: ["have a bath / have breakfast 是动作，否定只能用 don't/doesn't have，不能用 haven't got。"]
  },

  // ===== 过去时 (Units 10-14) =====
  {
    unit: 10, group: "过去时", title: "was / were", subtitle: "be 动词过去时", status: "ready",
    coreIdea: "am / is 的过去式是 was，are 的过去式是 were，用来描述过去某时的状态或位置。",
    formulas: [
      { label: "过去状态疑问", tokens: [["Where", "wh"], ["were", "aux"], ["you", "s"], ["last night?", "time"]], coreSummary: "主干：were you ｜ 修饰：last night（过去时间）" }
    ],
    classics: [
      { zh: "去年我 22 岁。", tokens: [["I", "s"], ["was", "aux"], ["22", "o"], ["last year.", "time"]], note: "I 配 was。" },
      { zh: "昨天天气不错。", tokens: [["The weather", "s"], ["was", "aux"], ["nice", "o"], ["yesterday.", "time"]], note: "weather 不可数，用 was。" }
    ],
    pitfalls: ["you 无论指一个人还是多个人，过去式永远用 were。"]
  },
  {
    unit: 11, group: "过去时", title: "worked / got / went 等", subtitle: "一般过去时", status: "ready",
    coreIdea: "表示过去发生且已经结束的动作。规则动词加 -ed，不规则动词记住第 2 栏（过去式）。",
    formulas: [
      { label: "一般过去时", tokens: [["I", "s"], ["lost", "v"], ["my key", "o"], ["last night.", "time"]], coreSummary: "主干：I lost my key ｜ 修饰：last night（时间）" }
    ],
    classics: [
      { zh: "球砸中了窗户。", tokens: [["It", "s"], ["hit", "v"], ["the window.", "o"]], note: "hit 的过去式还是 hit（不写 hitted）。" },
      { zh: "我昨晚睡得很香。", tokens: [["I", "s"], ["slept", "v"], ["very well", "o"], ["last night.", "time"]], note: "sleep → slept。" }
    ],
    pitfalls: ["不规则过去式不要硬加 -ed（lose → lost，不是 losed；hit → hit，不是 hitted）。"]
  },
  {
    unit: 12, group: "过去时", title: "I didn't ... / Did you ... ?", subtitle: "一般过去时的否定式与疑问式", status: "ready",
    coreIdea: "一般过去时的否定和提问全靠 did / didn't，后面必须接动词原形！",
    formulas: [
      { label: "过去时疑问", tokens: [["What time", "wh"], ["did", "aux"], ["the post", "s"], ["arrive", "v"], ["this morning?", "time"]], coreSummary: "主干：did the post arrive（arrive 用原形，绝不写 arrived）" }
    ],
    classics: [
      { zh: "昨晚你去哪儿了？", tokens: [["Where", "wh"], ["did", "aux"], ["you", "s"], ["go", "v"], ["last night?", "time"]], note: "did 出现后，go 保持原形。" },
      { zh: "我昨天没看电视。", tokens: [["I", "s"], ["didn't", "wh"], ["watch", "v"], ["TV", "o"], ["yesterday.", "time"]], note: "didn't + 动词原形。" }
    ],
    pitfalls: ["was / were 的句子不用 did（Where were you? 而不是 Where did you be?）。"]
  },
  {
    unit: 13, group: "过去时", title: "I was doing", subtitle: "过去进行时", status: "ready",
    coreIdea: "表示过去某一具体时刻“正在做某事”（was / were + 动词-ing）。",
    formulas: [
      { label: "过去某刻正在做", tokens: [["What", "wh"], ["were", "aux"], ["you", "s"], ["doing", "v"], ["at 2 o'clock this morning?", "time"]], coreSummary: "主干：were you doing ｜ 修饰：at 2 o'clock this morning（具体时刻）" }
    ],
    classics: [
      { zh: "昨天上午十点我们在打网球。", tokens: [["We", "s"], ["were", "aux"], ["playing", "v"], ["tennis", "o"], ["at 10 o'clock yesterday.", "time"]], note: "强调过去那个点正在进行。" },
      { zh: "当时天正下着雨。", tokens: [["It", "s"], ["was", "aux"], ["raining.", "v"]], note: "描写背景画面。" }
    ],
    pitfalls: ["问过去某个时间点正在干嘛，要用 were you doing，而不是 did you do。"]
  },
  {
    unit: 14, group: "过去时", title: "I was doing 与 I did 比较", subtitle: "过去进行时 vs 一般过去时", status: "ready",
    coreIdea: "长短动作相遇：较长的背景动作正在进行用「was/were doing」，突然打断的短动作直接用「一般过去时 did」。",
    formulas: [
      { label: "背景进行 + 突然打断", tokens: [["How fast", "wh"], ["were", "aux"], ["you", "s"], ["driving", "v"], ["when the police stopped you?", "time"]], coreSummary: "主干：were you driving（长背景）｜ 修饰：when the police stopped you（短动作）" }
    ],
    classics: [
      { zh: "我吃早饭的时候信送到了。", tokens: [["The post", "s"], ["came", "v"], ["while I was having breakfast.", "time"]], note: "信送到是瞬间短动作（came），吃早饭是背景（was having）。" },
      { zh: "我当时开得并不快。", tokens: [["I", "s"], ["wasn't", "wh"], ["driving", "v"], ["very fast.", "o"]], note: "描述拦车那一刻的状态。" }
    ],
    pitfalls: ["while 后面常接正在进行的背景动作（was/were doing）。"]
  },

  // ===== 现在完成时 (Units 15-20) =====
  {
    unit: 15, group: "现在完成时", title: "I have done", subtitle: "现在完成时 1", status: "ready",
    coreIdea: "过去发生的动作，重点在于“现在的结果或影响”（have / has + 过去分词）。",
    formulas: [
      { label: "强调现在结果", tokens: [["I", "s"], ["have", "aux"], ["lost", "v"], ["my key.", "o"]], coreSummary: "主干：I have lost my key（言外之意：现在进不去门）" }
    ],
    classics: [
      { zh: "他去哪儿了？他去银行了。", tokens: [["He", "s"], ["has", "aux"], ["gone", "v"], ["to the bank.", "o"]], note: "has gone to = 去了还没回来；has been to = 去过（人已回）。" },
      { zh: "我把鞋子擦干净了。", tokens: [["I", "s"], ["'ve", "aux"], ["cleaned", "v"], ["my shoes.", "o"]], note: "结果是鞋子现在是干净的。" }
    ],
    pitfalls: ["必须用第 3 栏过去分词（如 written / forgotten / stolen），不能用过去式。"]
  },
  {
    unit: 16, group: "现在完成时", title: "I've just ... / already ... / yet", subtitle: "现在完成时 2", status: "ready",
    coreIdea: "just（刚刚）、already（已经）放在 have/has 之后；yet（还/已经）放在否定句和疑问句的句末！",
    formulas: [
      { label: "yet 放句末", tokens: [["Has", "aux"], ["it", "s"], ["stopped", "v"], ["raining", "o"], ["yet?", "time"]], coreSummary: "主干：Has it stopped raining ｜ 修饰：yet（句末）" }
    ],
    classics: [
      { zh: "他们刚刚到。", tokens: [["They", "s"], ["'ve", "aux"], ["just", "time"], ["arrived.", "v"]], note: "just 紧跟在 've 后面。" },
      { zh: "我还没寄出那封信呢。", tokens: [["I", "s"], ["haven't", "wh"], ["sent", "v"], ["the letter", "o"], ["yet.", "time"]], note: "否定句用 haven't ... yet。" }
    ],
    pitfalls: ["yet 通常不用于肯定句；肯定句用 already。"]
  },
  {
    unit: 17, group: "现在完成时", title: "Have you ever ... ?", subtitle: "现在完成时 3", status: "ready",
    coreIdea: "询问从出生到现在为止的“人生经历”（ever 曾经 / never 从未）。",
    formulas: [
      { label: "询问经历", tokens: [["Have", "aux"], ["you", "s"], ["ever", "time"], ["been", "v"], ["to Japan?", "o"]], coreSummary: "主干：Have you been to Japan ｜ 修饰：ever（曾经）" }
    ],
    classics: [
      { zh: "我从来没去过那里。", tokens: [["I", "s"], ["'ve", "aux"], ["never", "wh"], ["been", "v"], ["there.", "o"]], note: "have never been 表示“从未去过”。" },
      { zh: "你吃过鱼子酱吗？", tokens: [["Have", "aux"], ["you", "s"], ["ever", "time"], ["eaten", "v"], ["caviar?", "o"]], note: "eat → ate → eaten。" }
    ],
    pitfalls: ["去过某地用 been to，不用 gone to。"]
  },
  {
    unit: 18, group: "现在完成时", title: "How long have you ... ?", subtitle: "现在完成时 4", status: "ready",
    coreIdea: "问或说“从过去一直持续到现在有多久了”，必须用现在完成时（绝不能用一般现在时 are you...）。",
    formulas: [
      { label: "持续至今的长度", tokens: [["How long", "wh"], ["have", "aux"], ["you", "s"], ["lived", "v"], ["in London?", "o"]], coreSummary: "主干：have you lived ｜ 修饰：How long（多久）" }
    ],
    classics: [
      { zh: "他们结婚二十年了。", tokens: [["They", "s"], ["have been", "aux"], ["married", "v"], ["for 20 years.", "time"]], note: "不能写成 They are married for 20 years。" },
      { zh: "你认识她多久了？", tokens: [["How long", "wh"], ["have", "aux"], ["you", "s"], ["known", "v"], ["her?", "o"]], note: "know → knew → known。" }
    ],
    pitfalls: ["中文说“我住在这里三年了”，英文必须用 I have lived here for 3 years，不能用 I live。"]
  },
  {
    unit: 19, group: "现在完成时", title: "for / since / ago", subtitle: "时间段与时间点标志词", status: "ready",
    coreIdea: "for + 一段时间（for 3 days）；since + 过去起点（since Monday）；ago = 几天前，只能配一般过去时！",
    formulas: [
      { label: "for vs since", tokens: [["She", "s"], ["has been", "aux"], ["here", "o"], ["since Monday.", "time"]], coreSummary: "起点用 since（如 since 2020），长度用 for（如 for 5 years）" }
    ],
    classics: [
      { zh: "我三天前到了这里。", tokens: [["I", "s"], ["arrived", "v"], ["here", "o"], ["three days ago.", "time"]], note: "看到 ago 必须退回一般过去时 arrived。" },
      { zh: "他已经离开一小时了。", tokens: [["He", "s"], ["has been", "aux"], ["away", "o"], ["for an hour.", "time"]], note: "时间段用 for。" }
    ],
    pitfalls: ["千万别把 for 和 ago 混用（不能说 for 3 days ago）。"]
  },
  {
    unit: 20, group: "现在完成时", title: "I have done 与 I did 比较", subtitle: "现在完成时 vs 一般过去时", status: "ready",
    coreIdea: "只要出现已结束的过去时间（yesterday / last night / this morning / 已结束的一段经历），必须用一般过去时，绝不能用现在完成时。",
    formulas: [
      { label: "具体过去时间锁定过去时", tokens: [["I", "s"], ["wore", "v"], ["it", "o"], ["yesterday.", "time"]], coreSummary: "主干：I wore it ｜ 修饰：yesterday（过去时间锁定 wore）" }
    ],
    classics: [
      { zh: "我不知道，我没去过那里。", tokens: [["I", "s"], ["haven't", "wh"], ["been", "v"], ["there.", "o"]], note: "核心动词是 be，完成时用 haven't been（绝不能写成 wasn't go）。" },
      { zh: "我现在住纽约，但以前在墨西哥住过很多年。", tokens: [["I", "s"], ["lived", "v"], ["in Mexico", "o"], ["for many years.", "time"]], note: "墨西哥那段已结束不再继续，用一般过去时 lived。" }
    ],
    pitfalls: ["Where have you been last night? 错在 last night，应改为 Where were you last night?"]
  },

  // ===== 被动语态 (Units 21-22) =====
  {
    unit: 21, group: "被动语态", title: "is done / was done", subtitle: "被动语态 1", status: "ready",
    coreIdea: "当你关心“谁/什么被做了某事”时，把承受者放主语，用「be + 过去分词」。be 动词定时间与单复数，过去分词永远不变形。",
    formulas: [
      { label: "一般现在时被动", tokens: [["The office", "s"], ["is", "aux"], ["cleaned", "v"], ["every day.", "time"]], coreSummary: "主干：The office is cleaned ｜ 修饰：every day" },
      { label: "被动疑问句倒装", tokens: [["How", "wh"], ["is", "aux"], ["this word", "s"], ["pronounced?", "v"]], coreSummary: "句式：How + is + this word + pronounced（绝不用 did）" }
    ],
    classics: [
      { zh: "纸是由木头制成的。", tokens: [["Paper", "s"], ["is", "aux"], ["made", "v"], ["from wood.", "o"]], note: "Paper 不可数用 is。" },
      { zh: "火灾中有两间房受损了。", tokens: [["Two of the rooms", "s"], ["were", "aux"], ["damaged", "v"], ["in the fire.", "o"]], note: "Two of the rooms 为复数用 were。" }
    ],
    pitfalls: ["被动语态绝不用 Did（Were you invited? 而不是 Did you invited?）。", "不可数名词（Football / Paper）用 is/was。"]
  },
  {
    unit: 22, group: "被动语态", title: "is being done / has been done", subtitle: "被动语态 2", status: "ready",
    coreIdea: "「is/are being + 过去分词」= 此刻正在被处理；「has/have been + 过去分词」= 已经处理完了、现在看得到结果。",
    formulas: [
      { label: "此刻正在被做", tokens: [["Is", "aux"], ["the computer", "s"], ["being", "aux"], ["used", "v"], ["at the moment?", "time"]], coreSummary: "主干：Is the computer being used ｜ 修饰：at the moment" },
      { label: "有具体过去时间 → 一般过去被动", tokens: [["My sunglasses", "s"], ["were", "aux"], ["stolen", "v"], ["yesterday.", "time"]], coreSummary: "出现 yesterday / last week / When，绝不用 has/have been" }
    ],
    classics: [
      { zh: "洗衣机之前坏了，但现在好了，已经修好了。", tokens: [["It", "s"], ["has been", "aux"], ["repaired.", "v"]], note: "强调现在的结果 → has been repaired。" },
      { zh: "这些花叫什么名字？", tokens: [["What", "wh"], ["are", "aux"], ["these flowers", "s"], ["called?", "v"]], note: "问客观常态用一般现在被动 are ... called。" }
    ],
    pitfalls: ["不存在 is been / are been！", "has/have been 绝不能和 yesterday / last week 连用。"]
  },

  // ===== 动词形式 (Units 23-24) =====
  {
    unit: 23, group: "动词形式", title: "be / have / do", subtitle: "现在时与过去时中的助动词", status: "ready",
    coreIdea: "三大家族各司其职：be 后接 -ing 或过去分词；have 后接过去分词；do/does/did 后永远接动词原形。",
    formulas: [
      { label: "助动词搭配规律", tokens: [["They", "s"], ["didn't", "wh"], ["tell", "v"], ["me.", "o"]], coreSummary: "didn't + 原形 ｜ haven't + 过去分词 ｜ aren't + -ing/过去分词" }
    ],
    classics: [
      { zh: "房间每天被打扫。", tokens: [["The room", "s"], ["is", "aux"], ["cleaned", "v"], ["every day.", "time"]], note: "be + 过去分词 = 被动。" },
      { zh: "昨晚他没来。", tokens: [["He", "s"], ["didn't", "wh"], ["come", "v"], ["last night.", "time"]], note: "didn't 后用原形 come。" }
    ],
    pitfalls: ["看到空格后面是原形动词，千万别填 am/is/are/was/were。"]
  },
  {
    unit: 24, group: "动词形式", title: "规则动词与不规则动词", subtitle: "过去式与过去分词规则", status: "ready",
    coreIdea: "规则动词过去式和过去分词都加 -ed；不规则动词必须单独记忆（第 2 栏用于一般过去时，第 3 栏用于完成时和被动语态）。",
    formulas: [
      { label: "三态分工", tokens: [["Somebody", "s"], ["stole", "v"], ["my phone.", "o"]], coreSummary: "主动过去式用 stole；被动/完成时用 stolen（was stolen / has stolen）" }
    ],
    classics: [
      { zh: "我把钥匙弄丢了。", tokens: [["I", "s"], ["lost", "v"], ["my keys.", "o"]], note: "lose - lost - lost。" },
      { zh: "窗户被打破了。", tokens: [["The window", "s"], ["was", "aux"], ["broken.", "v"]], note: "break - broke - broken。" }
    ],
    pitfalls: ["不要自己给不规则动词硬加 -ed（如 hitted / losed）或硬加 -en（如 speaken / waken）。"]
  },

  // ===== 将来时 (Units 25-28) =====
  {
    unit: 25, group: "将来时", title: "What are you doing tomorrow?", subtitle: "现在进行时表将来安排", status: "ready",
    coreIdea: "已经和别人约好、写进日程表里的未来安排，直接用「am/is/are + V-ing」表达（通常带未来时间）。",
    formulas: [
      { label: "已定日程", tokens: [["I", "s"], ["am", "aux"], ["playing", "v"], ["tennis", "o"], ["tomorrow.", "time"]], coreSummary: "主干：I am playing tennis ｜ 修饰：tomorrow（未来时间）" }
    ],
    classics: [
      { zh: "我明天要去牙医那里。", tokens: [["I", "s"], ["'m", "aux"], ["going", "v"], ["to the dentist", "o"], ["tomorrow.", "time"]], note: "已经预约好了。" },
      { zh: "你今晚要出门吗？", tokens: [["Are", "aux"], ["you", "s"], ["going out", "v"], ["tonight?", "time"]], note: "询问对方今晚的安排。" }
    ],
    pitfalls: ["火车、电影等时刻表（非个人安排）用一般现在时：The train leaves at 7:30.。"]
  },
  {
    unit: 26, group: "将来时", title: "I'm going to ...", subtitle: "be going to 将来式", status: "ready",
    coreIdea: "两大画面：1) 心里早已打算好要做某事；2) 眼前有明显迹象表明某事马上要发生。",
    formulas: [
      { label: "打算 / 迹象", tokens: [["Look at those black clouds! It", "s"], ["is going to", "aux"], ["rain.", "v"]], coreSummary: "主干：It is going to rain ｜ 乌云密布是眼前的迹象" }
    ],
    classics: [
      { zh: "我打算买一辆新车。", tokens: [["I", "s"], ["'m going to", "aux"], ["buy", "v"], ["a new car.", "o"]], note: "说话前已经决定的计划。" },
      { zh: "今晚你打算穿什么？", tokens: [["What", "wh"], ["are", "aux"], ["you", "s"], ["going to wear", "v"], ["tonight?", "time"]], note: "be going to 后接动词原形。" }
    ],
    pitfalls: ["be going to 后面一定要接动词原形，别漏掉 to。"]
  },
  {
    unit: 27, group: "将来时", title: "will / shall (1)", subtitle: "will 表预测与客观将来", status: "ready",
    coreIdea: "谈论客观的未来事实、猜测预测（I think ... will），用 will + 动词原形（缩写 'll，否定 won't）。",
    formulas: [
      { label: "预测未来", tokens: [["I think", "o"], ["Kelly", "s"], ["will", "aux"], ["pass", "v"], ["the exam.", "o"]], coreSummary: "主干：Kelly will pass the exam ｜ will 后接原形" }
    ],
    classics: [
      { zh: "明天大概会下雨。", tokens: [["It", "s"], ["will", "aux"], ["probably", "time"], ["rain", "v"], ["tomorrow.", "time"]], note: "客观天气预测。" },
      { zh: "明天我会在家。", tokens: [["I", "s"], ["'ll", "aux"], ["be", "v"], ["at home", "o"], ["tomorrow.", "time"]], note: "will 后面的 be 不能省。" }
    ],
    pitfalls: ["will 不随主语加 -s，也不能和 to 连用（不能写 will to go）。"]
  },
  {
    unit: 28, group: "将来时", title: "will / shall (2)", subtitle: "临时决定、承诺与征求意见", status: "ready",
    coreIdea: "说话那一刻刚做的临时决定、主动帮忙、答应别人，用 I'll ...；礼貌征求对方意见（“我来……好吗？”）用 Shall I / Shall we ...?",
    formulas: [
      { label: "临时决定", tokens: [["Oh, I left the door open. I", "s"], ["'ll", "aux"], ["go", "v"], ["and shut it.", "o"]], coreSummary: "主干：I'll go and shut it（刚刚才想起来，临时决定）" }
    ],
    classics: [
      { zh: "我来帮你拿那个包吧。", tokens: [["I", "s"], ["'ll", "aux"], ["carry", "v"], ["that bag", "o"], ["for you.", "o"]], note: "主动提供帮助用 I'll。" },
      { zh: "要我把窗户打开吗？", tokens: [["Shall", "aux"], ["I", "s"], ["open", "v"], ["the window?", "o"]], note: "Shall I / Shall we 专门用来提议或征求意见。" }
    ],
    pitfalls: ["早已打算好的计划不用 I'll，要用 I'm going to。"]
  },

  // ===== 情态动词，祈使语气等 (Units 29-36) =====
  {
    unit: 29, group: "情态动词，祈使语气等", title: "might", subtitle: "表示“或许、可能”", status: "ready",
    coreIdea: "might = 50% 以下的不确定猜测（“也许会……，也许不会”），后面直接跟动词原形。",
    formulas: [
      { label: "不确定推测", tokens: [["Take an umbrella. It", "s"], ["might", "aux"], ["rain.", "v"]], coreSummary: "主干：It might rain（可能下雨，不确定）" }
    ],
    classics: [
      { zh: "我今晚可能去看电影。", tokens: [["I", "s"], ["might", "aux"], ["go", "v"], ["to the cinema", "o"], ["tonight.", "time"]], note: "还没有完全决定。" },
      { zh: "她今天可能不来了。", tokens: [["She", "s"], ["might not", "wh"], ["come", "v"], ["today.", "time"]], note: "否定直接在 might 后加 not。" }
    ],
    pitfalls: ["might 后面不能加 to，也不能随主语加 -s。"]
  },
  {
    unit: 30, group: "情态动词，祈使语气等", title: "can 与 could 比较", subtitle: "能力、许可与礼貌请求", status: "ready",
    coreIdea: "can = 现在有能力 / 可以；could = 过去有能力，或者用来表达更客气、更礼貌的请求。",
    formulas: [
      { label: "能力与礼貌请求", tokens: [["Could", "aux"], ["you", "s"], ["open", "v"], ["the door, please?", "o"]], coreSummary: "主干：Could you open the door（Could 比 Can 更客气）" }
    ],
    classics: [
      { zh: "我会弹钢琴。", tokens: [["I", "s"], ["can", "aux"], ["play", "v"], ["the piano.", "o"]], note: "现在的技能。" },
      { zh: "我年轻时跑得很快。", tokens: [["When I was young, I", "s"], ["could", "aux"], ["run", "v"], ["very fast.", "o"]], note: "过去的能力用 could。" }
    ],
    pitfalls: ["can / could 的疑问句直接把它们提前，不用 Do/Did。"]
  },
  {
    unit: 31, group: "情态动词，祈使语气等", title: "must / mustn't / don't need to", subtitle: "必须、禁止与不必", status: "ready",
    coreIdea: "must = 必须；mustn't = 严厉禁止（千万别做）；don't need to = 没必要做（做不做都行）。",
    formulas: [
      { label: "禁止 vs 不必", tokens: [["You", "s"], ["mustn't", "wh"], ["touch", "v"], ["the pictures.", "o"]], coreSummary: "mustn't（绝对不能碰） ≠ don't need to（不需要碰）" }
    ],
    classics: [
      { zh: "你不必现在就走，时间还早。", tokens: [["You", "s"], ["don't need to", "wh"], ["go", "v"], ["now.", "time"]], note: "表示“没必要”。" },
      { zh: "这是一部很棒的电影，你一定要看。", tokens: [["You", "s"], ["must", "aux"], ["see", "v"], ["it.", "o"]], note: "强烈推荐或要求。" }
    ],
    pitfalls: ["最容易错：must 的否定回答是 needn't / don't have to（不必），而不是 mustn't（禁止）。"]
  },
  {
    unit: 32, group: "情态动词，祈使语气等", title: "should", subtitle: "表示“应该、建议”", status: "ready",
    coreIdea: "should 语气比 must 温和，表示“我觉得这样做比较好 / 给你提个建议”。",
    formulas: [
      { label: "提建议", tokens: [["You", "s"], ["should", "aux"], ["go", "v"], ["to bed.", "o"]], coreSummary: "主干：You should go to bed（应该去睡了）" }
    ],
    classics: [
      { zh: "你不应该工作这么拼。", tokens: [["You", "s"], ["shouldn't", "wh"], ["work", "v"], ["so hard.", "o"]], note: "否定：shouldn't + 原形。" },
      { zh: "你觉得我应该买这件夹克吗？", tokens: [["Do you think", "o"], ["I", "s"], ["should", "aux"], ["buy", "v"], ["this jacket?", "o"]], note: "常与 I think / Do you think 连用。" }
    ],
    pitfalls: ["should 后面直接接动词原形，不加 to。"]
  },
  {
    unit: 33, group: "情态动词，祈使语气等", title: "I have to ...", subtitle: "不得不（客观义务）", status: "ready",
    coreIdea: "have to 表示受外部规则或客观情况所迫“不得不做”；它有时态变化（had to），疑问和否定靠 do / does / did。",
    formulas: [
      { label: "客观要求", tokens: [["Do", "aux"], ["you", "s"], ["have to", "aux"], ["work", "v"], ["on Saturdays?", "time"]], coreSummary: "主干：Do you have to work ｜ 靠 Do 提问" }
    ],
    classics: [
      { zh: "昨天我不得不早起。", tokens: [["I", "s"], ["had to", "aux"], ["get up", "v"], ["early", "o"], ["yesterday.", "time"]], note: "must 没有过去式，过去“必须”只能用 had to。" },
      { zh: "明天你不用早起。", tokens: [["You", "s"], ["don't have to", "wh"], ["get up", "v"], ["early", "o"], ["tomorrow.", "time"]], note: "don't have to = 不必。" }
    ],
    pitfalls: ["don't have to（不必）和 mustn't（禁止）意思完全不同。"]
  },
  {
    unit: 34, group: "情态动词，祈使语气等", title: "Would you like ... ? / I'd like ...", subtitle: "礼貌邀请与想要", status: "ready",
    coreIdea: "Would you like...? 比 Do you want...? 礼貌得多，用来邀请或询问；I'd like = I would like（我想要）。",
    formulas: [
      { label: "礼貌邀请", tokens: [["Would", "aux"], ["you", "s"], ["like", "v"], ["to come", "o"], ["to dinner?", "o"]], coreSummary: "Would you like + 名词  或  Would you like + to do" }
    ],
    classics: [
      { zh: "你要喝点茶吗？", tokens: [["Would", "aux"], ["you", "s"], ["like", "v"], ["some tea?", "o"]], note: "客气提供某物时常用 some（不用 any）。" },
      { zh: "我想要一杯水。", tokens: [["I", "s"], ["'d like", "v"], ["a glass of water,", "o"], ["please.", "o"]], note: "I'd like 后接名词或 to do。" }
    ],
    pitfalls: ["Would you like to go?（你愿意去吗，表邀请） vs Do you like going?（你平时喜欢去吗，表喜好）。"]
  },
  {
    unit: 35, group: "情态动词，祈使语气等", title: "Do this! Don't do that! Let's do this!", subtitle: "祈使语气", status: "ready",
    coreIdea: "直接向对方发出指令或建议：动词原形开头；否定用 Don't + 原形；提议大家一起做用 Let's + 原形。",
    formulas: [
      { label: "祈使与提议", tokens: [["Let's", "wh"], ["go", "v"], ["home", "o"], ["now.", "time"]], coreSummary: "Let's + 动词原形 ｜ 否定：Let's not ..." }
    ],
    classics: [
      { zh: "小心点，别摔了！", tokens: [["Be", "v"], ["careful!", "o"], ["Don't", "wh"], ["fall!", "v"]], note: "形容词祈使句前面要加 Be（Be careful!）。" },
      { zh: "我们别等了。", tokens: [["Let's not", "wh"], ["wait.", "v"]], note: "Let's 的否定是 Let's not。" }
    ],
    pitfalls: ["祈使句前面不加主语 you。"]
  },
  {
    unit: 36, group: "情态动词，祈使语气等", title: "I used to ...", subtitle: "过去常常（现在不了）", status: "ready",
    coreIdea: "used to + 动词原形，专门表示“过去经常做（或过去是那样），但现在已经不再那样了”。",
    formulas: [
      { label: "今昔对比", tokens: [["I", "s"], ["used to", "aux"], ["play", "v"], ["tennis a lot,", "o"], ["but I don't play now.", "time"]], coreSummary: "主干：I used to play tennis ｜ 暗示现在不打了" }
    ],
    classics: [
      { zh: "她以前是长头发。", tokens: [["She", "s"], ["used to", "aux"], ["have", "v"], ["long hair.", "o"]], note: "也可以接状态动词 have / be / live。" },
      { zh: "你以前住在这里吗？", tokens: [["Did", "aux"], ["you", "s"], ["use to", "aux"], ["live", "v"], ["here?", "o"]], note: "否定 didn't use to / 疑问 Did ... use to（去掉 d）。" }
    ],
    pitfalls: ["used to 只有过去含义，没有“现在常常”的用法（现在常常用 usually）。"]
  },

  // ===== there 与 it (Units 37-39) =====
  {
    unit: 37, group: "there 与 it", title: "there is / there are", subtitle: "表示“某处有某物”", status: "ready",
    coreIdea: "表达“某个地方存在某人或某物”用 There is（单数/不可数）或 There are（复数），后面必须跟名词！",
    formulas: [
      { label: "存在句", tokens: [["There", "o"], ["is", "aux"], ["a big tree", "s"], ["in the garden.", "o"]], coreSummary: "主语是后面的 a big tree（单数）→ is ｜ 修饰：in the garden" }
    ],
    classics: [
      { zh: "桌上有七个苹果。", tokens: [["There", "o"], ["are", "aux"], ["seven apples", "s"], ["on the table.", "o"]], note: "seven apples 是复数，用 are。" },
      { zh: "这附近有银行吗？", tokens: [["Is", "aux"], ["there", "o"], ["a bank", "s"], ["near here?", "o"]], note: "疑问句把 is/are 提到 there 前面。" }
    ],
    pitfalls: ["不要把 there are 和 they are 搞混：there are 表示“有”，they are 表示“它们是”。"]
  },
  {
    unit: 38, group: "there 与 it", title: "there was/were / has been / will be", subtitle: "there 句型的各种时态", status: "ready",
    coreIdea: "把 there is/are 里的 be 动词换成对应时态，就得到过去有（was/were）、已经有（has/have been）、将会有（will be）。",
    formulas: [
      { label: "过去存在", tokens: [["There", "o"], ["was", "aux"], ["an accident", "s"], ["last night.", "time"]], coreSummary: "主干：There was an accident ｜ 修饰：last night" }
    ],
    classics: [
      { zh: "昨天这里有十个人。", tokens: [["There", "o"], ["were", "aux"], ["ten people", "s"], ["here", "o"], ["yesterday.", "time"]], note: "people 是复数，用 were。" },
      { zh: "明天会有好天气吗？", tokens: [["Will", "aux"], ["there", "o"], ["be", "v"], ["nice weather", "s"], ["tomorrow?", "time"]], note: "将来有：there will be。" }
    ],
    pitfalls: ["注意主语在 be 动词后面，单复数看后面的名词。"]
  },
  {
    unit: 39, group: "there 与 it", title: "It ...", subtitle: "时间、天气、距离与评价", status: "ready",
    coreIdea: "谈论时间、星期、日期、天气、距离，或者评价“做某事很容易/很难”时，用 It 作形式主语。",
    formulas: [
      { label: "形式主语 It", tokens: [["It", "s"], ["is", "aux"], ["easy", "o"], ["to find", "v"], ["my house.", "o"]], coreSummary: "主干：It is easy ｜ 真正做的事：to find my house" }
    ],
    classics: [
      { zh: "从这里到车站有多远？", tokens: [["How far", "wh"], ["is", "aux"], ["it", "s"], ["to the station?", "o"]], note: "距离用 It。" },
      { zh: "现在正在下雨。", tokens: [["It", "s"], ["is", "aux"], ["raining", "v"], ["now.", "time"]], note: "天气用 It。" }
    ],
    pitfalls: ["It is nice to see you.（见到你很高兴），不能用 There is。"]
  }
);
