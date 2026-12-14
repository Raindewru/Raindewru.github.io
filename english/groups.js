window.ENGLISH_DATA.groupOverviews.push(
  {
    group: "现在时",
    range: "Unit 1 – 9",
    core: "不要被“现在时”三个字吓到——它其实只干两件事：1）平时一直这样 / 我是谁（一般现在时）；2）就在此刻正在发生（现在进行时）。",
    svg: `<svg viewBox="0 0 640 170" class="grammar-svg" role="img" aria-label="现在时双线示意图">
      <rect x="12" y="14" width="296" height="142" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
      <text x="30" y="42" font-size="14" font-weight="700" fill="#1d4ed8">线 A：平时 / 事实 / 我是谁</text>
      <line x1="30" y1="74" x2="290" y2="74" stroke="#60a5fa" stroke-width="3" stroke-dasharray="6 5"/>
      <circle cx="80" cy="74" r="6" fill="#2563eb"/><circle cx="160" cy="74" r="6" fill="#2563eb"/><circle cx="240" cy="74" r="6" fill="#2563eb"/>
      <text x="30" y="102" font-size="12" fill="#334155">昨天、今天、明天都差不多</text>
      <text x="30" y="124" font-size="12" font-weight="700" fill="#0f172a">She is a nurse. / She works hard.</text>
      <text x="30" y="143" font-size="11" fill="#64748b">否定提问靠 am/is/are 或 don't/doesn't</text>

      <rect x="332" y="14" width="296" height="142" rx="14" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
      <text x="350" y="42" font-size="14" font-weight="700" fill="#15803d">线 B：就在此刻（镜头特写）</text>
      <line x1="350" y1="74" x2="610" y2="74" stroke="#a7f3d0" stroke-width="3"/>
      <circle cx="480" cy="74" r="14" fill="#16a34a" fill-opacity="0.2" stroke="#16a34a" stroke-width="2"/>
      <circle cx="480" cy="74" r="5" fill="#16a34a"/>
      <text x="466" y="57" font-size="11" font-weight="700" fill="#15803d">NOW</text>
      <text x="350" y="102" font-size="12" fill="#334155">此时此刻正在动（now / at the moment）</text>
      <text x="350" y="124" font-size="12" font-weight="700" fill="#0f172a">She is drinking coffee now.</text>
      <text x="350" y="143" font-size="11" fill="#64748b">心理状态词(know/want/like)永远不进这条线</text>
    </svg>`,
    story: {
      title: "一个故事串起全部现在时：新邻居 Sally 的周日早晨",
      steps: [
        {
          scene: "开场：先分清「be 动词」和「do/does」的分工",
          text: "刚学英语最容易晕：什么时候用 **am/is/are**，什么时候用 **do/does**？其实就两条铁律：句子里**没有动作**（只是说“是谁、在哪、怎么样”），或者**正在做某事 (-ing)** → 找 **be 动词**；句子里有**具体动作**（work、like、come、live）→ 提问和否定必须请出 **do/does**！",
          tokens: [["Remember: be", "aux"], ["= 是/在/正在", "o"], ["｜ do/does", "wh"], ["= 动作小助手（提问否定才出场）", "o"]],
          zh: "记住这条总开关，下面我们看故事！"
        },
        {
          scene: "故事前半段 · 平时状态与习惯（U1-2, U5-7）",
          text: "我有个新邻居叫 Sally。她是医生吗？No, she isn't. **She is a nurse**（没有动作，只说身份，所以用 **is**）。她平时在哪里上班呢？**Where does she work?**（出现了动作 work，[[绝不能说 Where is she work]]，必须请出助动词 **does**！）。She works in a hospital（一个人作主语，动词加 -s）。那她周末上班吗？**Does she work on Sundays? No, she doesn't**（否定用 **doesn't + 原形 work**）。",
          tokens: [["She", "s"], ["is", "aux"], ["a nurse.", "o"], ["She", "s"], ["doesn't", "wh"], ["work", "v"], ["on Sundays.", "time"]],
          zh: "她是护士（身份用 is）。她周日不上班（动作否定用 doesn't + 原形）。"
        },
        {
          scene: "故事后半段 · 镜头切换到“此时此刻”（U3-4, U8-9）",
          text: "今天正好是周日早上十点（**at the moment**）。Sally 虽然是护士，但此刻她没在上班！看这句话怎么切换：前半句用 **is** 讲身份，后半句立刻切换到 **isn't working** 讲“此刻没在干活”，[[千万别写成 doesn't working]]！她正在听音乐（**is listening**），而且她现在想要一杯茶（**wants**）。注意：**want / like / know / remember** 这些心理状态词不用进行时，[[绝不能写成 is wanting 或 is knows]]！",
          tokens: [["She", "s"], ["isn't", "wh"], ["working", "v"], ["at the moment.", "time"], ["She", "s"], ["wants", "v"], ["tea", "o"], ["now.", "time"]],
          zh: "她此刻没在工作（进行否定 isn't working）。她现在想要一杯茶（状态词直接 wants）。"
        }
      ]
    },
    differences: [
      { title: "What does she do? vs What is she doing?", a: "What does she do?（她平时靠什么吃饭？→ 问职业）", b: "What is she doing?（她此刻手头在干嘛？→ 问眼前动作）" },
      { title: "is/are vs do/does", a: "后面没有动词原形（描述身份/形容词/-ing）→ 用 am/is/are（Are you tired?）", b: "后面已经有个动词原形（work/come/cost）→ 用 do/does（Where do you come from?）" }
    ]
  },
  {
    group: "过去时",
    range: "Unit 10 – 14",
    core: "把时钟拨回昨天或去年：静态在哪用 was/were，发生过并结束的事用过去式（did），过去那一刻正在进行的画面用 was/were + doing。",
    svg: `<svg viewBox="0 0 640 175" class="grammar-svg" role="img" aria-label="过去进行时与一般过去时交叉图">
      <line x1="30" y1="130" x2="610" y2="130" stroke="#cbd5e1" stroke-width="2"/>
      <polygon points="610,125 622,130 610,135" fill="#94a3b8"/>
      <text x="580" y="152" font-size="11" fill="#64748b">时间流向</text>
      <circle cx="520" cy="130" r="6" fill="#64748b"/>
      <text x="506" y="152" font-size="12" font-weight="700" fill="#475569">现在</text>

      <!-- 长背景波浪 -->
      <path d="M 70 84 Q 110 56, 150 84 T 230 84 T 310 84 T 390 84" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
      <text x="95" y="46" font-size="13" font-weight="700" fill="#1d4ed8">长背景：I was driving home（当时正开着车）</text>

      <!-- 突然打断 -->
      <line x1="255" y1="30" x2="255" y2="130" stroke="#dc2626" stroke-width="3" stroke-dasharray="4 3"/>
      <circle cx="255" cy="84" r="8" fill="#dc2626"/>
      <text x="272" y="108" font-size="13" font-weight="700" fill="#b91c1c">突然打断：the police stopped me（短动作）</text>

      <rect x="40" y="138" width="160" height="24" rx="6" fill="#fef3c7"/>
      <text x="50" y="154" font-size="11" font-weight="600" fill="#b45309">静态：I was tired (U10)</text>
    </svg>`,
    story: {
      title: "一个故事串起全部过去时：昨晚被警察拦下的惊魂夜",
      steps: [
        {
          scene: "先分清过去时里的「was/were」和「did」",
          text: "回到过去也是一样的逻辑！讲昨晚“人在哪、当时正开着车”，全用 **be 动词过去式 was/were**；讲昨晚“做了什么事（停下、到达、丢钥匙）”，就用一般过去时，提问和否定请出助动词 **did / didn't + 动词原形**！[[千万别把 did 和 was/were 混在一起]]！",
          tokens: [["was / were", "aux"], ["（状态或正在做）", "o"], ["｜ did / didn't", "wh"], ["+ 动词原形（动作提问否定）", "v"]],
          zh: "分清这两条线，过去时就不会写错！"
        },
        {
          scene: "故事展开 · 状态 + 长背景 + 突然打断（U10-14）",
          text: "昨晚十点半，我很累（**I was very tired** — 没动作，用 **was**）。我正开车沿着安静的街回家（**I was driving home** — 那一刻画面正在动，用 **was + -ing**）。就在这时，突然一辆警车闪灯拦住了我（**a police car stopped me** — 瞬间短动作，用过去式 **stopped**）！警察问：“我们拦你时你正开多快？（**How fast were you driving?**）”我赶紧答：“**I wasn't driving fast! Did I break the rule?**（问动作 break 请出 **Did**，break 保持原形）” 警察笑笑说：**No, you didn't.**",
          tokens: [["I", "s"], ["was", "aux"], ["driving", "v"], ["home", "o"], ["when the police stopped me.", "time"]],
          zh: "我当时正开车回家（长背景），突然警察拦住了我（短打断）。"
        }
      ]
    },
    differences: [
      { title: "What did you do? vs What were you doing?", a: "What did you do last night?（问你昨晚从头到尾做了什么事 → I watched TV.）", b: "What were you doing at 9 o'clock?（问昨晚 9 点那一秒钟正在干嘛 → I was watching TV.）" },
      { title: "was/were vs did", a: "讲位置、心情、天气（没有动作）→ Was it cold? / Where were you?", b: "讲具体动作（去、买、吃、来）→ Did you go? / What time did the post arrive?" }
    ]
  },
  {
    group: "现在完成时",
    range: "Unit 15 – 20",
    core: "很多初学者分不清一般过去时和现在完成时。其实就记住一句话：一般过去时只管“过去那件事”；现在完成时（have/has + 过去分词）永远在说“这件事对现在有什么影响或持续到了现在”。",
    svg: `<svg viewBox="0 0 640 165" class="grammar-svg" role="img" aria-label="现在完成时连接过去与现在">
      <rect x="16" y="16" width="286" height="132" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
      <text x="32" y="44" font-size="14" font-weight="700" fill="#b91c1c">一般过去时：彻底留在过去</text>
      <circle cx="95" cy="84" r="9" fill="#dc2626"/>
      <line x1="115" y1="84" x2="215" y2="84" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="225" y="88" font-size="12" fill="#94a3b8">断开了</text>
      <text x="32" y="116" font-size="12" font-weight="700" fill="#0f172a">I lost my key yesterday.</text>
      <text x="32" y="135" font-size="11" fill="#64748b">有 yesterday / last week / ago 必须用它</text>

      <rect x="338" y="16" width="286" height="132" rx="14" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
      <text x="354" y="44" font-size="14" font-weight="700" fill="#15803d">现在完成时：桥接过去与现在</text>
      <circle cx="400" cy="84" r="7" fill="#16a34a"/>
      <path d="M 407 84 Q 475 48, 543 84" fill="none" stroke="#16a34a" stroke-width="3"/>
      <circle cx="550" cy="84" r="8" fill="#15803d"/>
      <text x="538" y="106" font-size="11" font-weight="700" fill="#15803d">现在</text>
      <text x="354" y="120" font-size="12" font-weight="700" fill="#0f172a">I've lost my key. (现在进不去门)</text>
      <text x="354" y="138" font-size="11" fill="#64748b">just / already / yet / ever / for / since</text>
    </svg>`,
    story: {
      title: "小故事：站在门外找钥匙的十分钟",
      steps: [
        { scene: "第 1 步 · 眼前的结果（U15-16）", text: "你站在家门口掏兜发现空空如也——你关心的是“我现在进不去门了”，而不是什么时候丢的：", en: "Oh no! I've lost my key. Have you seen it? — No, I've just arrived home, and I haven't checked my bag yet.", zh: "糟了！我把钥匙弄丢了。你看见了吗？——没有，我刚到家，还没翻我的包呢。" },
        { scene: "第 2 步 · 人生经历与持续时间（U17-19）", text: "等开锁师傅的时候，你们聊起以前和在这里住了多久（从过去一直持续到现在）：", en: "Have you ever lost your key before? — Yes, twice! How long have you lived here? — We've lived here for five years, since 2021.", zh: "你以前也丢过钥匙吗？——丢过两次！你在这里住多久了？——我们在这里住了五年了，从 2021 年开始。" },
        { scene: "第 3 步 · 什么时候必须切回一般过去时？（U20）", text: "一旦聊到“具体哪一天丢的”，或者“以前住过但现在不住了”，立刻和现在断开，必须用一般过去时：", en: "I lived in Mexico for many years before, and I lost my key there yesterday! (不能说 have lost yesterday!)", zh: "我以前在墨西哥住过很多年（现在住纽约了），而且我昨天在那里丢了钥匙！" }
      ]
    },
    differences: [
      { title: "have gone to vs have been to", a: "He has gone to Beijing.（他去北京了，人还在那边或路上，没回来）", b: "He has been to Beijing.（他去过北京，是个经历，人现在已经回来了）" },
      { title: "for vs since vs ago", a: "for 3 days（一段长度）/ since Monday（一个起点）→ 配现在完成时", b: "3 days ago（几天前，具体过去时间）→ 只能配一般过去时（I arrived 3 days ago.）" }
    ]
  },
  {
    group: "被动语态",
    range: "Unit 21 – 22",
    core: "平时说话是“谁做了什么”（主动）；当你只想说“什么东西被怎么样了”，或者根本不知道谁干的，就把承受者放到最前面做主语，用「be + 过去分词」。",
    svg: `<svg viewBox="0 0 640 165" class="grammar-svg" role="img" aria-label="主动变被动与三种被动画面对比">
      <rect x="16" y="14" width="608" height="46" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="30" y="42" font-size="13" font-weight="700" fill="#1e293b">掉个头：主动 Somebody <tspan fill="#dc2626">stole</tspan> my phone.  →  被动 <tspan fill="#1d4ed8">My phone</tspan> <tspan fill="#b45309">was</tspan> <tspan fill="#15803d">stolen</tspan>.</text>

      <rect x="16" y="74" width="192" height="78" rx="10" fill="#fef3c7" stroke="#fcd34d"/>
      <text x="28" y="96" font-size="12" font-weight="700" fill="#b45309">正在被修 (is being)</text>
      <text x="28" y="116" font-size="12" fill="#0f172a">The car is being repaired.</text>
      <text x="28" y="136" font-size="11" fill="#64748b">工人此刻正拿着扳手修</text>

      <rect x="224" y="74" width="192" height="78" rx="10" fill="#dcfce7" stroke="#86efac"/>
      <text x="236" y="96" font-size="12" font-weight="700" fill="#15803d">已经修好 (has been)</text>
      <text x="236" y="116" font-size="12" fill="#0f172a">It has been repaired.</text>
      <text x="236" y="136" font-size="11" fill="#64748b">现在能直接开走了</text>

      <rect x="432" y="74" width="192" height="78" rx="10" fill="#fee2e2" stroke="#fca5a5"/>
      <text x="444" y="96" font-size="12" font-weight="700" fill="#b91c1c">昨天修的 (was)</text>
      <text x="444" y="116" font-size="12" fill="#0f172a">It was repaired yesterday.</text>
      <text x="444" y="136" font-size="11" fill="#64748b">看到昨天/上周只能用 was</text>
    </svg>`,
    story: {
      title: "一个故事串起全部被动语态：修车厂里的一天（彻底告别 Did / is been）",
      steps: [
        {
          scene: "为什么被动语态里绝不能用助动词 do / does / did？",
          text: "记住：被动语态的公式永远是 **be + 过去分词**。因为句子里已经自带了 **be 动词**（am/is/are/was/were），所以提问和否定全由 be 自己扛，根本轮不到 **do/does/did** 出场！[[绝不能说 Did you invited?]]，只能说 **Were you invited?**。",
          tokens: [["Were", "aux"], ["you", "s"], ["invited", "v"], ["to the party", "o"], ["last week?", "time"]],
          zh: "be 动词定时间与单复数，过去分词永远不变。"
        },
        {
          scene: "故事展开 · 从撞车、正在修到修好了（U21-22）",
          text: "上周我的车被撞坏了（**was damaged last week** — 有过去时间用 **was**，[[不能用 has been]]）。修车厂是修车的地方（**cars are repaired** — [[不能漏掉 are]]）。下午两点去看车，师傅正在修（**is being repaired at the moment**）。傍晚五点修好了（**It's OK now, it has been repaired!** — [[不存在 is been]]）。如果说明天跟朋友提“它是昨天下午修好的”，看到 **yesterday afternoon** 又得退回 **was repaired**！",
          tokens: [["It", "s"], ["is being", "aux"], ["repaired", "v"], ["at the moment.", "time"], ["It", "s"], ["has been", "aux"], ["repaired.", "v"]],
          zh: "此刻正在被修（is being repaired） → 现在已经修好（has been repaired）。"
        }
      ]
    },
    differences: [
      { title: "is being repaired vs has been repaired", a: "The car is being repaired.（人还在修，还没好）", b: "The car has been repaired.（已经修完，现在能开了）" },
      { title: "被动疑问句别用 Did", a: "Were you invited to the party? ✅（被动靠 be 动词提前）", b: "Did you invited to the party? ❌（被动绝不用 did）" }
    ]
  },
  {
    group: "动词形式",
    range: "Unit 23 – 24",
    core: "英语所有复杂句型的骨架，全靠三大助动词（be / have / do）撑起来。记住它们后面各跟谁，就再也不会把词形写错。",
    svg: `<svg viewBox="0 0 640 150" class="grammar-svg" role="img" aria-label="三大助动词搭配图">
      <rect x="16" y="16" width="192" height="118" rx="12" fill="#fef3c7" stroke="#f59e0b"/>
      <text x="32" y="44" font-size="14" font-weight="700" fill="#b45309">1. be 家族</text>
      <text x="32" y="68" font-size="12" fill="#334155">am / is / are / was / were</text>
      <text x="32" y="94" font-size="12" font-weight="700" fill="#0f172a">→ + V-ing（正在做）</text>
      <text x="32" y="114" font-size="12" font-weight="700" fill="#0f172a">→ + 过去分词（被做）</text>

      <rect x="224" y="16" width="192" height="118" rx="12" fill="#dcfce7" stroke="#22c55e"/>
      <text x="240" y="44" font-size="14" font-weight="700" fill="#15803d">2. have 家族</text>
      <text x="240" y="68" font-size="12" fill="#334155">have / has / had</text>
      <text x="240" y="94" font-size="12" font-weight="700" fill="#0f172a">→ + 过去分词（已完成）</text>
      <text x="240" y="114" font-size="11" fill="#64748b">I have broken it.</text>

      <rect x="432" y="16" width="192" height="118" rx="12" fill="#dbeafe" stroke="#3b82f6"/>
      <text x="448" y="44" font-size="14" font-weight="700" fill="#1d4ed8">3. do 家族</text>
      <text x="448" y="68" font-size="12" fill="#334155">do / does / did</text>
      <text x="448" y="94" font-size="12" font-weight="700" fill="#0f172a">→ + 动词原形（提问/否定）</text>
      <text x="448" y="114" font-size="11" fill="#64748b">Did you see it?</text>
    </svg>`,
    story: {
      title: "小故事：三个工具箱",
      steps: [
        { scene: "记住“买一送一”的固定搭档", text: "想象你手里有三个工具箱：打开 do/does/did 的箱子，里面永远只装“动词原形”；打开 have/has 的箱子，里面永远装第 3 栏“过去分词”；打开 be 的箱子，要么装 -ing（正在做），要么装过去分词（被做）：", en: "Did you steal it? (原形) / Have you stolen it? (分词) / Was it stolen? (被动分词)", zh: "是你偷的吗？/ 你已经偷了吗？/ 它是被偷的吗？" }
      ]
    },
    differences: [
      { title: "stole vs stolen（第 2 栏 vs 第 3 栏）", a: "Somebody stole my phone.（主动一般过去时，单独作谓语用第 2 栏）", b: "My phone was stolen. / Somebody has stolen it.（被动或完成时，必须配第 3 栏）" }
    ]
  },
  {
    group: "将来时",
    range: "Unit 25 – 28",
    core: "中文说“明天我要……”，英文却分三种心情：1）早就约好写进日历了（I'm doing）；2）心里早有打算或眼前快发生了（going to）；3）刚才临时决定或随便预测（will）。",
    svg: `<svg viewBox="0 0 640 155" class="grammar-svg" role="img" aria-label="三种将来时对比">
      <rect x="16" y="16" width="192" height="122" rx="12" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="30" y="42" font-size="13" font-weight="700" fill="#1d4ed8">1. 日历约好 (I'm doing)</text>
      <text x="30" y="68" font-size="12" fill="#334155">票已买好、时间已定</text>
      <text x="30" y="96" font-size="12" font-weight="700" fill="#0f172a">I'm flying to Paris</text>
      <text x="30" y="114" font-size="12" font-weight="700" fill="#0f172a">tomorrow.</text>

      <rect x="224" y="16" width="192" height="122" rx="12" fill="#fef3c7" stroke="#fcd34d"/>
      <text x="238" y="42" font-size="13" font-weight="700" fill="#b45309">2. 打算 / 迹象 (going to)</text>
      <text x="238" y="68" font-size="12" fill="#334155">心里想好 / 乌云密布</text>
      <text x="238" y="96" font-size="12" font-weight="700" fill="#0f172a">Look at the clouds!</text>
      <text x="238" y="114" font-size="12" font-weight="700" fill="#0f172a">It's going to rain.</text>

      <rect x="432" y="16" width="192" height="122" rx="12" fill="#dcfce7" stroke="#86efac"/>
      <text x="446" y="42" font-size="13" font-weight="700" fill="#15803d">3. 临时决定 (will)</text>
      <text x="446" y="68" font-size="12" fill="#334155">电话响了临时去接</text>
      <text x="446" y="96" font-size="12" font-weight="700" fill="#0f172a">The phone is ringing.</text>
      <text x="446" y="114" font-size="12" font-weight="700" fill="#0f172a">I'll answer it!</text>
    </svg>`,
    story: {
      title: "小故事：周末野餐计划",
      steps: [
        { scene: "从约好、打算到突发状况", text: "你上周就和朋友约好了周六去公园（已定日程 → I'm meeting Tom on Saturday），而且你打算买点水果带去（心里计划 → I'm going to buy some apples）。结果周六早上看到天上乌云密布（眼前迹象 → It's going to rain!）。这时电话响了，你临时决定：“我去接！”（临时决定 → I'll answer it!），然后顺便问一句：“要我带把伞吗？”（征求意见 → Shall I bring an umbrella?）。" }
      ]
    },
    differences: [
      { title: "I'm going to vs I'll", a: "I'm going to buy a car.（昨晚就想好了，不是刚才才决定）", b: "Oh, we have no milk! I'll go and buy some.（刚发现没牛奶，临时决定去买）" }
    ]
  },
  {
    group: "情态动词，祈使语气等",
    range: "Unit 29 – 36",
    core: "情态动词就是给动作加上“情绪和态度”：可能(might)、能(can)、应该(should)、必须(must)、不得不(have to)。它们不随主语加 -s，后面永远直接接动词原形。",
    story: {
      title: "小故事：博物馆里的一天",
      steps: [
        { scene: "把所有语气串进一次出门", text: "早上出门妈妈说：“今天可能下雨（It might rain），你应该带把伞（You should take an umbrella）。”到了博物馆，门口牌子写着：“禁止拍照（You mustn't take photos）”，但你不必买门票因为今天免费（You don't need to / don't have to pay）。管理员礼貌地问：“您需要帮忙吗？（Would you like some help?）”你感叹道：“我小时候经常来这里呢（I used to come here when I was a child）。”" }
      ]
    },
    differences: [
      { title: "mustn't（禁止） vs don't have to / don't need to（不必）", a: "You mustn't tell anyone.（千万别告诉任何人！绝对禁止！）", b: "You don't have to come early.（你不用早来，想早来也行，没必要而已。）" },
      { title: "Would you like...? vs Do you like...?", a: "Would you like a coffee?（礼貌邀请：现在要来一杯吗？）", b: "Do you like coffee?（问平时喜好：你喜欢喝咖啡吗？）" }
    ]
  },
  {
    group: "there 与 it",
    range: "Unit 37 – 39",
    core: "一句话分清：说“某个地方有某样东西”用 There is/are；谈论时间、天气、距离或“做某事很容易”用 It is。",
    story: {
      title: "小故事：去公园散步",
      steps: [
        { scene: "有东西 vs 谈天气距离", text: "今天天气不错（It's a nice day），从我家走到公园很近（It's easy to walk there）。公园里有一棵大树（There's a big tree in the park），而且昨天那里还办了一场音乐会（There was a concert there yesterday）。" }
      ]
    },
    differences: [
      { title: "There are vs They are", a: "There are 50 people in the room.（某地“有”50个人，后面接名词）", b: "These chairs aren't nice, but they are comfortable.（“它们”很舒服，不能写 there're comfortable）" }
    ]
  },
  {
    group: "助动词",
    range: "Unit 40 – 43",
    core: "老外说话最怕啰嗦：只要前面出现过动词，后面附和、反问、对比时，只留“第一个助动词”当代表就行。",
    story: {
      title: "小故事：咖啡馆闲聊",
      steps: [
        { scene: "一问一答不重复", text: "“Are you tired?” “Yes, I am.”（不重复 tired） “I love coffee.” “So do I!（我也是，用 do 代表 love） Wait, I haven't got any money.” “Haven't you?（真的吗？） Neither have I!（我也没有）”" }
      ]
    },
    differences: [
      { title: "So am I / So do I vs Neither am I / Neither do I", a: "肯定附和用 So（I'm hungry. → So am I. / I like tea. → So do I.）", b: "否定附和用 Neither（I'm not hungry. → Neither am I. / I don't like tea. → Neither do I.）" }
    ]
  },
  {
    group: "疑问句",
    range: "Unit 44 – 49",
    core: "疑问句只有三条铁律：1）直接提问要倒装（be/助动词放主语前）；2）Who/What 本身当主语时不倒装；3）前面加了 Do you know / I don't know 就变回正常语序！",
    svg: `<svg viewBox="0 0 640 140" class="grammar-svg" role="img" aria-label="直接问句与间接问句语序对比">
      <rect x="16" y="16" width="292" height="108" rx="12" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="32" y="42" font-size="13" font-weight="700" fill="#1d4ed8">直接问句（要倒装）</text>
      <text x="32" y="74" font-size="14" font-weight="700" fill="#0f172a">Where <tspan fill="#b45309">is</tspan> <tspan fill="#1d4ed8">the station</tspan>?</text>
      <text x="32" y="102" font-size="12" fill="#64748b">Why are you late? / Where does she live?</text>

      <rect x="332" y="16" width="292" height="108" rx="12" fill="#fef3c7" stroke="#fcd34d"/>
      <text x="348" y="42" font-size="13" font-weight="700" fill="#b45309">间接问句（变回陈述语序！）</text>
      <text x="348" y="74" font-size="14" font-weight="700" fill="#0f172a">Do you know where <tspan fill="#1d4ed8">the station</tspan> <tspan fill="#b45309">is</tspan>?</text>
      <text x="348" y="102" font-size="12" fill="#64748b">I don't know why you are late.</text>
    </svg>`,
    story: {
      title: "小故事：在街头问路",
      steps: [
        { scene: "三种问法一次分清", text: "你直接问路人：“车站怎么走？（Where is the station?）” 如果你想客气一点，加上了“请问您知道……吗”，后面立刻恢复正常语序：“Do you know where the station is?” 如果问“谁看见了小偷？”（谁是主语），也不用 do/did，直接说：“Who saw the thief?”" }
      ]
    },
    differences: [
      { title: "Who saw you? vs Who did you see?", a: "Who saw you?（Who 是发出动作的主语：谁看见了你？）", b: "Who did you see?（Who 是宾语：你看见了谁？）" }
    ]
  },
  {
    group: "间接引语",
    range: "Unit 50",
    core: "把别人刚才说的话转述给第三个人听：人称跟着改，而且因为说话是过去的事，原话里的 am/will/can 通常跟着变成 was/would/could。",
    story: {
      title: "小故事：传话筒",
      steps: [
        { scene: "转述汤姆的话", text: "汤姆早上对你说：“I am tired, and I will stay home.” 中午你告诉妈妈：“Tom said that he was tired, and he told me he would stay home.” 注意：say 后不直接加人，tell 后必须加人（told me）。" }
      ]
    },
    differences: [
      { title: "say vs tell", a: "He said (that) he was busy. / He said to me...（say 不直接跟人）", b: "He told me (that) he was busy.（tell 后面必须跟人）" }
    ]
  },
  {
    group: "动词 -ing 形式与不定式",
    range: "Unit 51 – 54",
    core: "两个动词碰头时怎么连接？往前看第一个动词的脾气：想去做某事(want/decide/hope)接 to do；享受/完成某事(enjoy/finish/mind)接 doing；表示“为了……”用 to do。",
    story: {
      title: "小故事：去超市买面包",
      steps: [
        { scene: "一句话用全三种形式", text: "我喜欢逛超市（I enjoy shopping），而且今天我想去买点面包（I went to the shop to buy some bread）。妈妈告诉我别忘了锁门（She told me to lock the door），弟弟让我帮他拿包（He let me carry his bag — let/make 后面不加 to）。" }
      ]
    },
    differences: [
      { title: "want somebody to do vs let/make somebody do", a: "I told him to wait. / Do you want me to help?（要加 to）", b: "Let me go! / That made me laugh.（let 和 make 后不加 to）" }
    ]
  },
  {
    group: "go, get, do, make 与 have",
    range: "Unit 55 – 58",
    core: "英语里最常用的五个“百搭动词”：记住它们的固定小短语，就能解决 80% 的日常表达。",
    story: {
      title: "小故事：周六的完美安排",
      steps: [
        { scene: "五个词串起一天", text: "周六早上我先在家吃早饭（have breakfast），做完家务（do the housework），然后去散步（go for a walk）或去购物（go shopping）。到家时天变黑了（It got dark），我煮了咖啡（made coffee），千万别犯错写成 do coffee！" }
      ]
    },
    differences: [
      { title: "do vs make", a: "do homework / do the dishes / do an exam（做任务、做活动）", b: "make a mistake / make coffee / make a noise（制造出某物或结果）" }
    ]
  },
  {
    group: "人称代词与所有格",
    range: "Unit 59 – 64",
    core: "四个位置记牢：动词前用 I，动词/介词后用 me，名词前用 my，独立用 mine；自己对自己用 myself；某人的东西加 's。",
    story: {
      title: "小故事：借自行车",
      steps: [
        { scene: "代词位置不出错", text: "“我（I）的自行车坏了，所以我向凯特（Kate's bike）借了她的（hers）。她对我（to me）很好，这都是我们自己（ourselves）的事。”" }
      ]
    },
    differences: [
      { title: "my vs mine", a: "This is my book.（后面必须有名词 book）", b: "This book is mine.（后面绝不能再加名词）" }
    ]
  },
  {
    group: "a/an 与 the",
    range: "Unit 65 – 73",
    core: "初学者最怕冠词：其实只需问自己三个问题——1）是第一次提到的单个东西吗？用 a/an；2）双方都知道是具体哪一个吗？用 the；3）是在泛指一类事物吗（音乐、钻石、猫）？什么都不加！",
    story: {
      title: "小故事：买外套与听音乐",
      steps: [
        { scene: "从 a 到 the 到零冠词", text: "“昨天我买了一件夹克（a jacket，首次提到）。这件夹克（The jacket，双方都知道是刚买的那件）很暖和。平时我喜欢音乐（I like music，泛指不加 the），但我不喜欢昨天派对上的音乐（the music at the party，特指加 the）。现在太晚了，我要回家了（go home，不加 to 也不加 the）。”" }
      ]
    },
    differences: [
      { title: "泛指不加 the vs 特指加 the", a: "Diamonds aren't cheap. / I like music.（指全世界所有钻石、所有音乐）", b: "The diamonds in this shop are expensive.（特指这家店里的那些）" }
    ]
  },
  {
    group: "限定词与代词",
    range: "Unit 74 – 84",
    core: "用来精准表达“多少”和“哪几个”：肯定用 some / 否定疑问用 any / 全无用 no·none；两者用 both·neither·either；可数用 many·a few / 不可数用 much·a little。",
    story: {
      title: "小故事：冰箱里还剩什么",
      steps: [
        { scene: "从多到少到全无", text: "你打开冰箱：“我们还有一些苹果（a few apples，几个够吃），但几乎没有牛奶了（little milk，快没了）。你想要点咖啡吗（Would you like some coffee? 客气提供用 some）？可惜我们一点糖都没有（We have no sugar = We don't have any sugar）。门口有人吗？（Is anybody there? 无人：Nobody is there.）”" }
      ]
    },
    differences: [
      { title: "a few / a little vs few / little", a: "a few friends / a little water（有几个 / 有一点，够用，偏积极）", b: "few friends / little water（几乎没有，快没了，偏消极）" }
    ]
  },
  {
    group: "形容词与副词",
    range: "Unit 85 – 92",
    core: "形容词贴在名词或感官词（look/smell）旁边描述“是什么样”；副词（-ly / well）描述动作“怎么做”；比较两者用 -er / more + than，三者以上用 the -est / the most。",
    story: {
      title: "小故事：挑酒店与买鞋",
      steps: [
        { scene: "对比与程度", text: "这家酒店看起来不错（looks nice），但比那家贵（more expensive than that one），而且那家是城里最老的（the oldest in the city）。这双鞋不够大（not big enough，enough 放形容词后面），对我来说太小了，走不动（too small to walk）。" }
      ]
    },
    differences: [
      { title: "enough 的位置", a: "enough money / enough time（放在名词前面）", b: "old enough / big enough（放在形容词、副词后面）" }
    ]
  },
  {
    group: "词序",
    range: "Unit 93 – 96",
    core: "英文句子像一列火车：车头“主语 + 动词 + 宾语”必须紧紧咬合，时间地点乖乖排在车尾（先地点、后时间）；频率副词遵循“be 情助之后，实义动词之前”。",
    story: {
      title: "小故事：火车车厢排排队",
      steps: [
        { scene: "别把宾语和动词拆开", text: "正确顺序：He speaks English very well.（不能把 very well 插到 speaks 和 English 中间）。我昨天去了银行：I went to the bank yesterday.（先地点 to the bank，后时间 yesterday）。如果是代词给别人：Give it to me!（it 必须夹在中间）。" }
      ]
    },
    differences: [
      { title: "Give me the book vs Give it to me", a: "名词可以放后面：Give me that book.", b: "代词 it / them 只能放前面：Give it to me.（Give me it ❌）" }
    ]
  },
  {
    group: "连词与从句",
    range: "Unit 97 – 102",
    core: "用连词和从句把短句拼成长句：1）because 和 so 不同时出现；2）when / if 引导真实条件“主将从现”；3）虚构假设用 if + 过去式, ... would；4）定语从句用 who/which/that 粘在名词后面。",
    story: {
      title: "小故事：如果明天下雨",
      steps: [
        { scene: "真实假设 vs 异想天开", text: "真实可能发生的事（主将从现）：“如果明天下雨，我们就待在家里（If it rains tomorrow, we'll stay at home — 不用 will rain）。” 异想天开的假设（虚拟语气）：“要是我有一百万，我就去环游世界（If I had a million dollars, I would travel around the world）。”" }
      ]
    },
    differences: [
      { title: "真实条件 (U99) vs 虚拟条件 (U100)", a: "If it rains tomorrow, I'll stay home.（明天真有可能下雨）", b: "If I were you, I wouldn't buy it.（我不可能变成你，纯假设）" }
    ]
  },
  {
    group: "介词",
    range: "Unit 103 – 113",
    core: "别死记硬背介词，用“空间画面”和“时间尺度”来记：at 是一个点，on 是一个面/具体某天，in 是一个大盒子/月份年份；介词后面如果跟动词，永远变成 V-ing。",
    svg: `<svg viewBox="0 0 640 165" class="grammar-svg" role="img" aria-label="at on in 空间与时间坐标图">
      <rect x="16" y="14" width="192" height="136" rx="12" fill="#eff6ff" stroke="#93c5fd"/>
      <circle cx="112" cy="56" r="8" fill="#2563eb"/>
      <text x="88" y="84" font-size="14" font-weight="700" fill="#1d4ed8">at · 点</text>
      <text x="32" y="108" font-size="12" fill="#334155">时刻：at 8 o'clock</text>
      <text x="32" y="128" font-size="12" fill="#334155">某点：at the door / bus stop</text>

      <rect x="224" y="14" width="192" height="136" rx="12" fill="#fef3c7" stroke="#fcd34d"/>
      <line x1="256" y1="62" x2="384" y2="62" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
      <circle cx="320" cy="50" r="7" fill="#d97706"/>
      <text x="288" y="84" font-size="14" font-weight="700" fill="#b45309">on · 线/面</text>
      <text x="240" y="108" font-size="12" fill="#334155">具体日：on Monday</text>
      <text x="240" y="128" font-size="12" fill="#334155">表面：on the table / wall</text>

      <rect x="432" y="14" width="192" height="136" rx="12" fill="#ecfdf5" stroke="#6ee7b7"/>
      <rect x="498" y="34" width="60" height="36" rx="4" fill="none" stroke="#16a34a" stroke-width="2.5"/>
      <circle cx="528" cy="52" r="6" fill="#16a34a"/>
      <text x="498" y="88" font-size="14" font-weight="700" fill="#15803d">in · 内部</text>
      <text x="448" y="108" font-size="12" fill="#334155">月/年：in April / in 2026</text>
      <text x="448" y="128" font-size="12" fill="#334155">内部：in a box / in London</text>
    </svg>`,
    story: {
      title: "小故事：周一早上的通勤路",
      steps: [
        { scene: "点·线·面一次用全", text: "周一（on Monday，具体一天）早上八点（at 8 o'clock，时刻点），我在公交站（at the bus stop）等车，上了公交车（on the bus）。车穿过隧道（through the tunnel，立体内部），在九点到达了伦敦（arrived in London）。我非常擅长游泳（good at swimming — 介词后用 -ing！）。" }
      ]
    },
    differences: [
      { title: "during vs while", a: "during the film / during my holiday（during 后面只能接名词）", b: "while we were watching TV（while 后面接主语+动词句子）" }
    ]
  },
  {
    group: "短语动词",
    range: "Unit 114 – 115",
    core: "「动词 + 小副词（on / off / up / down）」组合出新意思。带名词宾语放哪都行，但只要是代词 it / them，必须夹在正中间！",
    story: {
      title: "小故事：出门穿鞋与关灯",
      steps: [
        { scene: "代词怕冷，必须夹在中间", text: "你要出门了，你可以说 Put on your shoes，也可以说 Put your shoes on；但如果你指着鞋子说“把它们穿上”，就只能说 Put them on! 临走前别忘了关灯：Turn it off!（绝不能说 Turn off it）。" }
      ]
    },
    differences: [
      { title: "名词 vs 代词位置", a: "turn off the light = turn the light off（名词两边都能放）", b: "turn it off ✅（代词 it / them 必须放中间，turn off it ❌）" }
    ]
  }
);
