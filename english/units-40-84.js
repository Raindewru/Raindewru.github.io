window.ENGLISH_DATA.units.push(
  // ===== 助动词 (Units 40-43) =====
  {
    unit: 40, group: "助动词", title: "I am, I don't 等", subtitle: "简短回答与省力接话", status: "ready",
    coreIdea: "回答或对比时不必重复整句话，只保留主语 + 第一个助动词（am / can / have / do / did / will）即可。",
    formulas: [
      { label: "对比接话", tokens: [["She", "s"], ["likes", "v"], ["tea, but", "o"], ["I", "s"], ["don't.", "wh"]], coreSummary: "前半句没有 be/情态/have，后半句补出助动词 don't" }
    ],
    classics: [
      { zh: "你累了吗？是的，我累了。", tokens: [["Are", "aux"], ["you", "s"], ["tired?", "o"], ["Yes, I", "s"], ["am.", "aux"]], note: "肯定简短回答不能缩写（不能说 Yes, I'm）。" },
      { zh: "他们没有车，但我有。", tokens: [["They", "s"], ["haven't", "wh"], ["got a car, but", "o"], ["I", "s"], ["have.", "aux"]], note: "对应前句的 have。" }
    ],
    pitfalls: ["简短回答 Yes, I am. / Yes, she does. 末尾不能只留 Yes, I 或缩写。"]
  },
  {
    unit: 41, group: "助动词", title: "have you? / are you? / don't you? 等", subtitle: "反问与回应疑问", status: "ready",
    coreIdea: "听别人说完一句话后用「be/助动词 + 主语?」表示惊讶、感兴趣或核实（“真的吗？/ 是吗？/ 不是吗？”）。",
    formulas: [
      { label: "附加疑问", tokens: [["It's a nice day,", "o"], ["isn't", "wh"], ["it?", "s"]], coreSummary: "前肯后否，前否后肯；助动词和前面保持一致" }
    ],
    classics: [
      { zh: "我刚买了一辆新车。——真的吗？", tokens: [["I've bought a new car.", "o"], ["Have", "aux"], ["you?", "s"]], note: "前句用 've，回应就用 Have you?。" },
      { zh: "你不住在伦敦，对吧？", tokens: [["You don't live in London,", "o"], ["do", "aux"], ["you?", "s"]], note: "前句否定 don't，后面用肯定 do you?。" }
    ],
    pitfalls: ["前句是普通动词（You like...），反问必须用 do/does/did，不能用 are you?。"]
  },
  {
    unit: 42, group: "助动词", title: "too / either · so am I / neither do I", subtitle: "我也一样 / 我也不", status: "ready",
    coreIdea: "附和肯定句用「... too」或「So + 助动词 + 主语」；附和否定句用「... either」或「Neither + 助动词 + 主语」。",
    formulas: [
      { label: "So / Neither 倒装", tokens: [["So", "wh"], ["am", "aux"], ["I.", "s"]], coreSummary: "So am I = I am too ｜ Neither do I = I don't either" }
    ],
    classics: [
      { zh: "我喜欢音乐。——我也是。", tokens: [["I like music.", "o"], ["So", "wh"], ["do", "aux"], ["I.", "s"]], note: "前句是实义动词 like，用 do。" },
      { zh: "我不会开车。——我也不会。", tokens: [["I can't drive.", "o"], ["Neither", "wh"], ["can", "aux"], ["I.", "s"]], note: "Neither 本身已含否定，后面的 can 不再加 n't。" }
    ],
    pitfalls: ["Neither 后面要用肯定形式助动词（Neither do I ✅，Neither don't I ❌）。"]
  },
  {
    unit: 43, group: "助动词", title: "isn't, haven't, don't 等（否定句）", subtitle: "各类否定句总览", status: "ready",
    coreIdea: "否定词 not 永远加在第一个助动词/be动词/情态动词后面；如果没有助动词，就请出 don't / doesn't / didn't + 动词原形。",
    formulas: [
      { label: "否定位置", tokens: [["They", "s"], ["haven't", "wh"], ["finished", "v"], ["yet.", "time"]], coreSummary: "助动词 + not + 其余动词（或 don't/doesn't/didn't + 原形）" }
    ],
    classics: [
      { zh: "我不想出去。", tokens: [["I", "s"], ["don't", "wh"], ["want", "v"], ["to go out.", "o"]], note: "一般现在时实义动词用 don't。" },
      { zh: "昨天她没打电话。", tokens: [["She", "s"], ["didn't", "wh"], ["phone", "v"], ["yesterday.", "time"]], note: "didn't 后用原形 phone。" }
    ],
    pitfalls: ["绝不能把 isn't 和实义动词原形直接连用（不能写 She isn't work）。"]
  },

  // ===== 疑问句 (Units 44-49) =====
  {
    unit: 44, group: "疑问句", title: "is it ... ? / have you ... ? / do they ... ?", subtitle: "疑问句 1（基本倒装）", status: "ready",
    coreIdea: "提问永远把第一个助动词 / be 动词提到主语前面：疑问词 + 助动词/be + 主语 + 实义动词。",
    formulas: [
      { label: "疑问倒装", tokens: [["Where", "wh"], ["have", "aux"], ["they", "s"], ["gone?", "v"]], coreSummary: "只把第一个词 have 提到主语 they 前面" }
    ],
    classics: [
      { zh: "你平时什么时候吃晚饭？", tokens: [["When", "wh"], ["do", "aux"], ["you", "s"], ["usually", "time"], ["have", "v"], ["dinner?", "o"]], note: "实义动词提问请出 do。" },
      { zh: "他为什么生气？", tokens: [["Why", "wh"], ["is", "aux"], ["he", "s"], ["angry?", "o"]], note: "be 动词直接提前。" }
    ],
    pitfalls: ["绝对不要写 Why he is angry? 或 Where they have gone?。"]
  },
  {
    unit: 45, group: "疑问句", title: "Who saw you? / Who did you see?", subtitle: "疑问句 2（主语疑问句）", status: "ready",
    coreIdea: "当 Who / What 本身就是“做动作的主语”时，语序和陈述句一样，不加 do / does / did！当它们是“宾语”时才加 do / does / did。",
    formulas: [
      { label: "主语 vs 宾语", tokens: [["Who", "s"], ["saw", "v"], ["you?", "o"]], coreSummary: "Who saw you?（Who是主语：谁看见了你） vs Who did you see?（Who是宾语：你看见了谁）" }
    ],
    classics: [
      { zh: "刚才发生了什么？", tokens: [["What", "s"], ["happened?", "v"]], note: "What 是主语，直接接动词 happened，不写 What did happen?。" },
      { zh: "谁打的电话？", tokens: [["Who", "s"], ["phoned?", "v"]], note: "Who 是主语。" }
    ],
    pitfalls: ["主语疑问句后不加 do/did（Who lives here? ✅ / Who does live here? ❌）。"]
  },
  {
    unit: 46, group: "疑问句", title: "Who is she talking to? / What is it like?", subtitle: "疑问句 3（介词放句末）", status: "ready",
    coreIdea: "日常英语中，疑问句里的介词（to / for / at / with / about / like）通常留在句子的最末尾。",
    formulas: [
      { label: "介词留句末", tokens: [["Who", "wh"], ["is", "aux"], ["she", "s"], ["talking to?", "v"]], coreSummary: "把动词和介词连起来记：talk to / look at / wait for" }
    ],
    classics: [
      { zh: "今天天气怎么样？", tokens: [["What", "wh"], ["'s", "aux"], ["the weather", "s"], ["like", "o"], ["today?", "time"]], note: "What ... like? 用来问“……怎么样？”（不翻译成“喜欢”）。" },
      { zh: "你在等谁？", tokens: [["Who", "wh"], ["are", "aux"], ["you", "s"], ["waiting for?", "v"]], note: "for 留在句末。" }
    ],
    pitfalls: ["问“某人/某物怎么样”用 What is ... like?，不能用 How is ... like?。"]
  },
  {
    unit: 47, group: "疑问句", title: "What ... ? / Which ... ? / How ... ?", subtitle: "疑问句 4", status: "ready",
    coreIdea: "What 范围无限（泛问）；Which 范围有限（几选一）；How 问方式或程度（How old / How tall / How often）。",
    formulas: [
      { label: "有限选择用 Which", tokens: [["Which", "wh"], ["bus", "s"], ["goes", "v"], ["to the centre?", "o"]], coreSummary: "只有有限的几路车可选 → Which" }
    ],
    classics: [
      { zh: "你最喜欢哪种颜色？", tokens: [["What", "wh"], ["colour", "s"], ["do", "aux"], ["you", "s"], ["like best?", "v"]], note: "颜色很多，泛问用 What。" },
      { zh: "你多久游一次泳？", tokens: [["How often", "wh"], ["do", "aux"], ["you", "s"], ["go swimming?", "v"]], note: "问频率用 How often。" }
    ],
    pitfalls: ["人有限选也用 Which（Which of you...?），不用 Who。"]
  },
  {
    unit: 48, group: "疑问句", title: "How long does it take ... ?", subtitle: "花费时间句型", status: "ready",
    coreIdea: "问或说“做某事需要花多少时间”，固定用 It takes (+ 人) + 时间 + to do sth.。",
    formulas: [
      { label: "固定句型", tokens: [["How long", "wh"], ["does", "aux"], ["it", "s"], ["take", "v"], ["to get there?", "o"]], coreSummary: "主语永远是形式主语 it，动词永远是 take" }
    ],
    classics: [
      { zh: "乘火车到伦敦要两小时。", tokens: [["It", "s"], ["takes", "v"], ["two hours", "o"], ["to get to London", "o"], ["by train.", "o"]], note: "现在时单数用 takes。" },
      { zh: "我花了二十分钟走到学校。", tokens: [["It", "s"], ["took", "v"], ["me", "o"], ["20 minutes", "o"], ["to walk to school.", "o"]], note: "过去时用 took。" }
    ],
    pitfalls: ["用 It takes...，不要用 I spend... to do（spend 后用 -ing）。"]
  },
  {
    unit: 49, group: "疑问句", title: "Do you know where ... ?", subtitle: "间接问句（宾语从句语序）", status: "ready",
    coreIdea: "一旦前面加上了 Do you know / Can you tell me / I don't know，后面的疑问部分立刻变回“主语 + 动词”正常陈述语序！",
    formulas: [
      { label: "间接问句不倒装", tokens: [["Do you know", "o"], ["where", "wh"], ["she", "s"], ["lives?", "v"]], coreSummary: "不能写成 where does she live?，也不能写成 why are you late" }
    ],
    classics: [
      { zh: "我不知道她为什么迟到了。", tokens: [["I don't know", "o"], ["why", "wh"], ["she", "s"], ["was", "aux"], ["late.", "o"]], note: "she 在 was 前面。" },
      { zh: "你能告诉我几点了吗？", tokens: [["Can you tell me", "o"], ["what time", "wh"], ["it", "s"], ["is?", "aux"]], note: "it is，不是 is it。" }
    ],
    pitfalls: ["直接问句：Why are you late? ｜ 间接问句：I don't know why you are late.。"]
  },

  // ===== 间接引语 (Unit 50) =====
  {
    unit: 50, group: "间接引语", title: "She said that ... / He told me that ...", subtitle: "转述别人说的话", status: "ready",
    coreIdea: "转述别人的话时，say 后面不直接加人（said that...），tell 后面必须加人（told me that...）；主句是过去时，从句时态通常往后退一格。",
    formulas: [
      { label: "时态后退", tokens: [["He", "s"], ["told me", "v"], ["that he", "s"], ["was", "aux"], ["tired.", "o"]], coreSummary: "原话是 I am tired → 转述变成 he was tired" }
    ],
    classics: [
      { zh: "她说她以后再给我打电话。", tokens: [["She", "s"], ["said", "v"], ["she", "s"], ["would", "aux"], ["phone me later.", "v"]], note: "will → would，that 可省略。" },
      { zh: "别告诉任何人我说的。", tokens: [["Don't", "wh"], ["tell", "v"], ["anybody", "o"], ["what I said.", "o"]], note: "tell + 人。" }
    ],
    pitfalls: ["绝不能说 He said me...，只能说 He told me... 或 He said to me...。"]
  },

  // ===== 动词 -ing 形式与不定式 (Units 51-54) =====
  {
    unit: 51, group: "动词 -ing 形式与不定式", title: "work / working · go / going · do / doing", subtitle: "动词原形、to do 与 -ing", status: "ready",
    coreIdea: "情态动词（can/must/will）和助动词（do/does/did）后接原形；enjoy 等动词和介词后接 -ing；want 等动词后接 to do。",
    formulas: [
      { label: "三类接法", tokens: [["I", "s"], ["enjoy", "v"], ["reading.", "o"]], coreSummary: "must go（原形）｜ want to go（to do）｜ enjoy going（-ing）" }
    ],
    classics: [
      { zh: "我们必须走了。", tokens: [["We", "s"], ["must", "aux"], ["go.", "v"]], note: "情态动词后用原形。" },
      { zh: "你喜欢开车吗？", tokens: [["Do", "aux"], ["you", "s"], ["enjoy", "v"], ["driving?", "o"]], note: "enjoy 后用 -ing。" }
    ],
    pitfalls: ["不要混用 to do 和 -ing（不能写 enjoy to read）。"]
  },
  {
    unit: 52, group: "动词 -ing 形式与不定式", title: "I want to do 与 I enjoy doing 比较", subtitle: "不定式 vs 动名词", status: "ready",
    coreIdea: "want / decide / hope / forget / promise 等“指向未来/打算”的动词接 to do；enjoy / finish / mind / suggest 等接 doing。",
    formulas: [
      { label: "want to do vs enjoy doing", tokens: [["They", "s"], ["decided", "v"], ["to buy", "o"], ["a new house.", "o"]], coreSummary: "decide to do（决定去做）｜ finish doing（做完）" }
    ],
    classics: [
      { zh: "你介意我打开窗户吗？", tokens: [["Would you mind", "o"], ["opening", "v"], ["the window?", "o"]], note: "mind 后接 -ing。" },
      { zh: "我忘了锁门。", tokens: [["I", "s"], ["forgot", "v"], ["to lock", "o"], ["the door.", "o"]], note: "forget to do（忘记要去做）。" }
    ],
    pitfalls: ["like / love / start / try 两边都可以接，但 would like 只能接 to do。"]
  },
  {
    unit: 53, group: "动词 -ing 形式与不定式", title: "I want you to ... / I told you to ...", subtitle: "动词 + 宾语 + to do", status: "ready",
    coreIdea: "表达“想要/告诉/要求某人做某事”：动词 + 人 + to do；但 make / let 后面只接“人 + 动词原形”（不加 to）！",
    formulas: [
      { label: "带宾语的不定式", tokens: [["I", "s"], ["told", "v"], ["him", "o"], ["to wait", "o"], ["for me.", "o"]], coreSummary: "主干：I told him to wait ｜ 否定：told him not to wait" }
    ],
    classics: [
      { zh: "你想要我帮你吗？", tokens: [["Do you want", "o"], ["me", "o"], ["to help", "v"], ["you?", "o"]], note: "不能说 Do you want that I help。" },
      { zh: "让我来拿吧。", tokens: [["Let", "v"], ["me", "o"], ["carry", "v"], ["it.", "o"]], note: "let / make 后不加 to。" }
    ],
    pitfalls: ["英语里没有 want that somebody does，必须说 want somebody to do。"]
  },
  {
    unit: 54, group: "动词 -ing 形式与不定式", title: "I went to the shop to ...", subtitle: "不定式表目的", status: "ready",
    coreIdea: "说明“为什么做某事（为了……）”，直接用「to + 动词原形」；表达“为了某样东西（名词）”才用 for。",
    formulas: [
      { label: "to do 表目的", tokens: [["I", "s"], ["went", "v"], ["to the shop", "o"], ["to buy", "o"], ["some bread.", "o"]], coreSummary: "to + 动词（to buy）｜ for + 名词（for some bread）" }
    ],
    classics: [
      { zh: "我来这里是为了和你谈谈。", tokens: [["I", "s"], ["came", "v"], ["here", "o"], ["to talk", "v"], ["to you.", "o"]], note: "表示目的直接用 to talk。" },
      { zh: "我们需要点钱买吃的。", tokens: [["We", "s"], ["need", "v"], ["some money", "o"], ["to buy food.", "o"]], note: "修饰名词也可表用途。" }
    ],
    pitfalls: ["千万别写成 for buy 或 for to buy！"]
  },

  // ===== go, get, do, make 与 have (Units 55-58) =====
  {
    unit: 55, group: "go, get, do, make 与 have", title: "go to ... / go on ... / go for ... / go -ing", subtitle: "go 的四大高频搭配", status: "ready",
    coreIdea: "go to + 地点（go home 不加 to）；go on + 旅行/假期；go for + 散步/跑步/喝一杯；go + -ing（户外运动/购物）。",
    formulas: [
      { label: "go 搭配", tokens: [["Let's", "wh"], ["go", "v"], ["for a walk.", "o"]], coreSummary: "go to the bank ｜ go on holiday ｜ go for a walk ｜ go shopping" }
    ],
    classics: [
      { zh: "我们去游泳吧。", tokens: [["Let's", "wh"], ["go", "v"], ["swimming.", "o"]], note: "运动/休闲活动用 go + -ing。" },
      { zh: "我得回家了。", tokens: [["I", "s"], ["have to", "aux"], ["go", "v"], ["home.", "o"]], note: "home 前不加 to。" }
    ],
    pitfalls: ["go home ✅ / go to home ❌。"]
  },
  {
    unit: 56, group: "go, get, do, make 与 have", title: "get", subtitle: "得到、买到、变成、到达", status: "ready",
    coreIdea: "get 是口语万能词：get + 名词 = 收到/买到；get + 形容词 = 变得（get tired/hungry）；get to + 地点 = 到达（get home 不加 to）。",
    formulas: [
      { label: "get + 形容词（变化）", tokens: [["It", "s"], ["is getting", "v"], ["dark.", "o"]], coreSummary: "get + 形容词 = 变得……（get cold / get married / get lost）" }
    ],
    classics: [
      { zh: "你几点到家的？", tokens: [["What time", "wh"], ["did", "aux"], ["you", "s"], ["get home?", "v"]], note: "get home / get here / get there 不加 to。" },
      { zh: "我收到你的邮件了。", tokens: [["I", "s"], ["got", "v"], ["your email.", "o"]], note: "表示收到。" }
    ],
    pitfalls: ["get to London（加 to） vs get home（不加 to）。"]
  },
  {
    unit: 57, group: "go, get, do, make 与 have", title: "do 与 make 比较", subtitle: "常用固定搭配区分", status: "ready",
    coreIdea: "do 偏重“做某项工作、任务、日常活动”（do homework / do the dishes）；make 偏重“制造、创造出具体东西或结果”（make coffee / make a mistake）。",
    formulas: [
      { label: "高频搭配对比", tokens: [["Don't", "wh"], ["make", "v"], ["a noise.", "o"]], coreSummary: "do work / do an exam / do your best ｜ make a mistake / make a phone call / make the bed" }
    ],
    classics: [
      { zh: "我犯了个错误。", tokens: [["I", "s"], ["made", "v"], ["a mistake.", "o"]], note: "固定用 make a mistake。" },
      { zh: "你今晚要做什么？", tokens: [["What", "wh"], ["are", "aux"], ["you", "s"], ["doing", "v"], ["tonight?", "time"]], note: "泛指“做某事”用 do。" }
    ],
    pitfalls: ["做家务/作业用 do（do housework / do homework），不要用 make。"]
  },
  {
    unit: 58, group: "go, get, do, make 与 have", title: "have", subtitle: "have 的动作义搭配", status: "ready",
    coreIdea: "have 除了“拥有”，还常用来表示“吃、喝、洗澡、休息、玩得开心”（此时是实义动作，否定/疑问必须用 do/does/did）。",
    formulas: [
      { label: "动作义 have", tokens: [["He", "s"], ["doesn't", "wh"], ["have", "v"], ["breakfast", "o"], ["at home.", "o"]], coreSummary: "have a bath / have a shower / have a rest / have a good time" }
    ],
    classics: [
      { zh: "祝你旅途愉快！", tokens: [["Have", "v"], ["a nice trip!", "o"]], note: "祈使句祝福。" },
      { zh: "他每天洗一次澡。", tokens: [["He", "s"], ["has", "v"], ["a bath", "o"], ["every day.", "time"]], note: "否定是 He doesn't have a bath，不是 hasn't。" }
    ],
    pitfalls: ["动作义的 have 不能用 have got 替换，也不能用 hasn't 否定。"]
  },

  // ===== 人称代词与所有格 (Units 59-64) =====
  {
    unit: 59, group: "人称代词与所有格", title: "I / me · he / him · they / them 等", subtitle: "主格与宾格", status: "ready",
    coreIdea: "动词前面做主语用主格（I/he/she/we/they）；放在动词或介词后面做宾语用宾格（me/him/her/us/them）。",
    formulas: [
      { label: "主格 vs 宾格", tokens: [["She", "s"], ["knows", "v"], ["them,", "o"], ["but", "o"], ["they", "s"], ["don't know", "v"], ["her.", "o"]], coreSummary: "动词前用主格，动词/介词（for/with/to）后用宾格" }
    ],
    classics: [
      { zh: "请把那本书递给我。", tokens: [["Please", "o"], ["give", "v"], ["that book", "o"], ["to me.", "o"]], note: "介词 to 后用宾格 me。" },
      { zh: "我们都很喜欢他。", tokens: [["We", "s"], ["all like", "v"], ["him.", "o"]], note: "动词 like 后用宾格 him。" }
    ],
    pitfalls: ["介词后面永远用宾格（between you and me ✅，between you and I ❌）。"]
  },
  {
    unit: 60, group: "人称代词与所有格", title: "my / his / their 等", subtitle: "形容词性物主代词", status: "ready",
    coreIdea: "my / your / his / her / its / our / their 后面必须跟一个名词，用来说明“谁的……”。",
    formulas: [
      { label: "物主代词 + 名词", tokens: [["They", "s"], ["washed", "v"], ["their", "o"], ["hands.", "o"]], coreSummary: "英文里身体部位、衣服前通常要加 my/his/their（不像中文省略）" }
    ],
    classics: [
      { zh: "牛津以它的大学而闻名。", tokens: [["Oxford", "s"], ["is famous for", "v"], ["its", "o"], ["university.", "o"]], note: "its = 它的；it's = it is（完全不同！）。" },
      { zh: "她的名字叫莎莉。", tokens: [["Her", "s"], ["name", "s"], ["is", "aux"], ["Sally.", "o"]], note: "name 是单数，用 is。" }
    ],
    pitfalls: ["分清 its（它的）和 it's（它是）；their（他们的）和 there（那里）。"]
  },
  {
    unit: 61, group: "人称代词与所有格", title: "Whose is this? It's mine / yours / hers 等", subtitle: "名词性物主代词", status: "ready",
    coreIdea: "后面不跟名词、独立指代“我的/你的/他的（东西）”时，用 mine / yours / his / hers / ours / theirs。",
    formulas: [
      { label: "独立使用不加名词", tokens: [["This", "s"], ["isn't", "wh"], ["my phone.", "o"], ["Mine", "s"], ["is", "aux"], ["black.", "o"]], coreSummary: "my phone = mine（后面绝不再加名词）" }
    ],
    classics: [
      { zh: "这是谁的包？是我的。", tokens: [["Whose", "wh"], ["bag is this?", "s"], ["It's", "s"], ["mine.", "o"]], note: "mine 后面不再加 bag。" },
      { zh: "她是我的一个朋友。", tokens: [["She's", "s"], ["a friend of", "o"], ["mine.", "o"]], note: "固定双重所有格：a friend of mine（不能说 a friend of me）。" }
    ],
    pitfalls: ["Whose（谁的）≠ Who's（Who is / Who has）。"]
  },
  {
    unit: 62, group: "人称代词与所有格", title: "I / me / my / mine", subtitle: "四格综合对比", status: "ready",
    coreIdea: "一张口诀定位四个代词：主语用 I，宾语用 me，修饰名词用 my，单独指代用 mine。",
    formulas: [
      { label: "四格位置", tokens: [["I", "s"], ["gave", "v"], ["her", "o"], ["my", "o"], ["address, and she gave me", "o"], ["hers.", "o"]], coreSummary: "主语(I/she) ｜ 宾语(her/me) ｜ 定语(my) ｜ 独立(hers)" }
    ],
    classics: [
      { zh: "我借了他的自行车，因为我的坏了。", tokens: [["I", "s"], ["borrowed", "v"], ["his", "o"], ["bike because", "o"], ["mine", "s"], ["was", "aux"], ["broken.", "o"]], note: "his bike vs mine。" },
      { zh: "你可以用我们的车。", tokens: [["You", "s"], ["can use", "v"], ["ours.", "o"]], note: "ours = our car。" }
    ],
    pitfalls: ["his 既可以作形容词性（his car）也可以作名词性（It's his.）。"]
  },
  {
    unit: 63, group: "人称代词与所有格", title: "myself / yourself / themselves 等", subtitle: "反身代词", status: "ready",
    coreIdea: "当动作的发出者和承受者是“同一个人”时，宾语用反身代词（myself / yourself / himself / themselves）；by myself = 独自一人。",
    formulas: [
      { label: "自己对自己", tokens: [["He", "s"], ["looked at", "v"], ["himself", "o"], ["in the mirror.", "o"]], coreSummary: "主语 He 和宾语 himself 是同一个人" }
    ],
    classics: [
      { zh: "他们玩得很开心。", tokens: [["They", "s"], ["enjoyed", "v"], ["themselves.", "o"]], note: "enjoy oneself = 玩得开心。" },
      { zh: "我独自一个人去的。", tokens: [["I", "s"], ["went", "v"], ["by myself.", "o"]], note: "by myself = alone。" }
    ],
    pitfalls: ["复数反身代词结尾是 -ves（ourselves / yourselves / themselves），不是 -fs。"]
  },
  {
    unit: 64, group: "人称代词与所有格", title: "-'s (Kate's camera / my brother's car 等)", subtitle: "名词所有格", status: "ready",
    coreIdea: "表示“某人（或动物）的……”在名词后加 's；以 s 结尾的复数名词只加 '（my parents' car）；无生命事物常用 of（the door of the room）。",
    formulas: [
      { label: "单数 's vs 复数 s'", tokens: [["My", "o"], ["parents'", "o"], ["house", "s"], ["is", "aux"], ["very old.", "o"]], coreSummary: "one friend's car vs two friends' cars" }
    ],
    classics: [
      { zh: "这是凯特的相机。", tokens: [["This", "s"], ["is", "aux"], ["Kate's camera.", "o"]], note: "人名后直接加 's。" },
      { zh: "这家店叫什么名字？", tokens: [["What's", "wh"], ["the name of", "s"], ["the shop?", "o"]], note: "无生命的事物一般用 of。" }
    ],
    pitfalls: ["不规则复数（不以 s 结尾）仍然加 's，如 children's books。"]
  },

  // ===== a/an 与 the (Units 65-73) =====
  {
    unit: 65, group: "a/an 与 the", title: "a / an ...", subtitle: "不定冠词", status: "ready",
    coreIdea: "单数可数名词泛指“一个”时必须加 a/an（绝对不能裸奔！）。看读音不看字母：元音音素开头用 an，辅音音素开头用 a。",
    formulas: [
      { label: "职业与身份前必加 a/an", tokens: [["She", "s"], ["is", "aux"], ["a dentist.", "o"]], coreSummary: "英文说职业（She is a teacher / a dentist）前面必须加 a/an" }
    ],
    classics: [
      { zh: "请带把伞。", tokens: [["Take", "v"], ["an umbrella.", "o"]], note: "umbrella 发 /ʌ/ 元音开头 → an。" },
      { zh: "他在一所大学工作。", tokens: [["He", "s"], ["works", "v"], ["at a university.", "o"]], note: "university 发 /j/ 辅音开头 → a。" }
    ],
    pitfalls: ["an hour（h 不发音），a European country（Eu 发 /j/）。"]
  },
  {
    unit: 66, group: "a/an 与 the", title: "train(s) · bus(es)", subtitle: "名词单数与复数", status: "ready",
    coreIdea: "可数名词变复数一般加 -s；以 s/sh/ch/x 结尾加 -es；辅音+y 变 ies；记住常见不规则复数（children / people / men / women / teeth / feet）。",
    formulas: [
      { label: "不规则复数", tokens: [["A lot of", "o"], ["people", "s"], ["speak", "v"], ["English.", "o"]], coreSummary: "people / children / police 作主语，谓语动词永远用复数！" }
    ],
    classics: [
      { zh: "孩子们通常喜欢巧克力。", tokens: [["Children", "s"], ["usually", "time"], ["like", "v"], ["chocolate.", "o"]], note: "children 是复数，动词用 like。" },
      { zh: "我的新鞋子在哪里？", tokens: [["Where", "wh"], ["are", "aux"], ["my new shoes?", "s"]], note: "glasses / scissors / trousers / shoes 成双成对的词永远用复数。" }
    ],
    pitfalls: ["police 是复数概念，要说 The police are looking for him.。"]
  },
  {
    unit: 67, group: "a/an 与 the", title: "a bottle / some water", subtitle: "可数名词与不可数名词 1", status: "ready",
    coreIdea: "不可数名词（water / money / music / paper / weather / information / advice）不能加 a/an，也不能加 -s，作主语永远当单数！",
    formulas: [
      { label: "不可数用 some / 量词", tokens: [["Paper", "s"], ["is", "aux"], ["made", "v"], ["from wood.", "o"]], coreSummary: "Paper 不可数 → 用 is，不能写 a paper（指“一张纸”用 a piece of paper）" }
    ],
    classics: [
      { zh: "今天天气真好。", tokens: [["It's", "s"], ["nice weather", "o"], ["today.", "time"]], note: "weather 不可数，绝不能写 a nice weather。" },
      { zh: "我需要一些信息。", tokens: [["I", "s"], ["need", "v"], ["some information.", "o"]], note: "information / advice / news 都是不可数。" }
    ],
    pitfalls: ["news 虽然以 s 结尾，但它是不可数单数：The news is good.。"]
  },
  {
    unit: 68, group: "a/an 与 the", title: "a cake / some cake / some cakes", subtitle: "可数与不可数名词 2", status: "ready",
    coreIdea: "有些词既可数又不可数：指“完整的一个”用 a（a cake / a paper 一份报纸）；指“物质材料或切开的一块”不可数（some cake / some paper）。",
    formulas: [
      { label: "语境决定可数性", tokens: [["Would you like", "o"], ["some", "o"], ["coffee?", "o"]], coreSummary: "a coffee = 一杯咖啡 ｜ some coffee = 一些咖啡（液体）" }
    ],
    classics: [
      { zh: "我买了份报纸。", tokens: [["I", "s"], ["bought", "v"], ["a paper.", "o"]], note: "a paper = a newspaper（报纸，可数）。" },
      { zh: "她有一头漂亮的长发。", tokens: [["She", "s"], ["has got", "v"], ["beautiful hair.", "o"]], note: "头发整体不可数（不能写 hairs）。" }
    ],
    pitfalls: ["room 表示“空间”时不可数（There isn't enough room.），表示“房间”时可数。"]
  },
  {
    unit: 69, group: "a/an 与 the", title: "a/an 与 the 比较", subtitle: "泛指一个 vs 特指那个", status: "ready",
    coreIdea: "第一次提到、听者还不知道是哪一个用 a/an；双方都知道具体指哪一个（或前文已提过、世界上独一无二）用 the。",
    formulas: [
      { label: "首提用 a，再提用 the", tokens: [["I bought", "o"], ["a jacket.", "o"], ["The jacket", "s"], ["is", "aux"], ["black.", "o"]], coreSummary: "第一句新信息用 a，第二句回指用 the" }
    ],
    classics: [
      { zh: "请把门关上。", tokens: [["Please", "o"], ["shut", "v"], ["the door.", "o"]], note: "双方都知道是房间里那扇门，用 the。" },
      { zh: "太阳升起来了。", tokens: [["The sun", "s"], ["is", "aux"], ["shining.", "v"]], note: "独一无二的事物用 the（the sun / the moon / the sky）。" }
    ],
    pitfalls: ["泛指“一个”绝不乱加 the（Do you have a car? ✅）。"]
  },
  {
    unit: 70, group: "a/an 与 the", title: "the ...", subtitle: "the 的常见特指场景", status: "ready",
    coreIdea: "the 用于：双方明确所指、乐器（play the piano）、最高级（the best）、方位/唯一机构（the police / the bank / the cinema）。",
    formulas: [
      { label: "乐器加 the，球类不加 the", tokens: [["She", "s"], ["plays", "v"], ["the piano,", "o"], ["and I play", "o"], ["football.", "o"]], coreSummary: "play the piano ✅ ｜ play football ✅（球类不加 the）" }
    ],
    classics: [
      { zh: "收音机里在放什么？", tokens: [["What's", "wh"], ["on", "o"], ["the radio?", "o"]], note: "listen to the radio（加 the） vs watch TV（不加 the）。" },
      { zh: "他每天去邮局。", tokens: [["He", "s"], ["goes", "v"], ["to the post office.", "o"]], note: "城镇里的特定场所常加 the。" }
    ],
    pitfalls: ["watch television / on TV 通常不加 the。"]
  },
  {
    unit: 71, group: "a/an 与 the", title: "go to work / go home / go to the cinema", subtitle: "场所加不加 the", status: "ready",
    coreIdea: "去某个地方干它“本来的核心功能”（上学 go to school、上班 go to work、睡觉 go to bed、住院 in hospital）不加 the；去消费/看电影/去银行（go to the cinema / the bank）要加 the。",
    formulas: [
      { label: "功能场所不加 the", tokens: [["What time", "wh"], ["do", "aux"], ["you", "s"], ["go to bed?", "v"]], coreSummary: "go to work / school / bed / home 都不加 the" }
    ],
    classics: [
      { zh: "我们今晚去看电影吧。", tokens: [["Let's", "wh"], ["go", "v"], ["to the cinema", "o"], ["tonight.", "time"]], note: "cinema / theatre / bank 都要加 the。" },
      { zh: "他现在在工作。", tokens: [["He", "s"], ["is", "aux"], ["at work", "o"], ["now.", "time"]], note: "at work / at school / at home 不加 the。" }
    ],
    pitfalls: ["go home / at home 既不加 to 也不加 the。"]
  },
  {
    unit: 72, group: "a/an 与 the", title: "I like music / I hate exams", subtitle: "泛指一类事物不加 the", status: "ready",
    coreIdea: "谈论“一类事物整体”或抽象概念（喜欢音乐、怕考试、钻石很贵）时，复数名词和不可数名词前面绝不加 the！",
    formulas: [
      { label: "泛指不加 the", tokens: [["Diamonds", "s"], ["aren't", "wh"], ["cheap.", "o"]], coreSummary: "泛指所有的钻石 → Diamonds（不加 the）；特指桌上那几颗才加 the" }
    ],
    classics: [
      { zh: "我喜欢古典音乐。", tokens: [["I", "s"], ["like", "v"], ["classical music.", "o"]], note: "泛指音乐不加 the。" },
      { zh: "你喜欢昨天派对上的音乐吗？", tokens: [["Did you like", "o"], ["the music", "o"], ["at the party?", "o"]], note: "特指“昨晚派对上的音乐”，必须加 the。" }
    ],
    pitfalls: ["泛指“生活、工作、体育、水果”等全都不加 the（Life is short.）。"]
  },
  {
    unit: 73, group: "a/an 与 the", title: "the ...（地名）", subtitle: "专有名词与地名", status: "ready",
    coreIdea: "国家、城市、街道、大洲、单座山名通常不加 the（China / London / Mount Everest）；复数国家名、带 Republic/Kingdom/States 的国名、海洋江河山脉要加 the。",
    formulas: [
      { label: "the + 复数/联合体地名", tokens: [["She", "s"], ["comes from", "v"], ["the United States.", "o"]], coreSummary: "China / Japan（不加）｜ the USA / the UK / the Netherlands / the Pacific（加 the）" }
    ],
    classics: [
      { zh: "尼罗河是世界上最长的河。", tokens: [["The Nile", "s"], ["is", "aux"], ["the longest river", "o"], ["in the world.", "o"]], note: "河流、海洋加 the。" },
      { zh: "他们住在北京。", tokens: [["They", "s"], ["live", "v"], ["in Beijing.", "o"]], note: "城市名不加 the。" }
    ],
    pitfalls: ["“去美国/英国”别漏掉 the（the US / the UK）。"]
  },

  // ===== 限定词与代词 (Units 74-84) =====
  {
    unit: 74, group: "限定词与代词", title: "this / that / these / those", subtitle: "指示代词", status: "ready",
    coreIdea: "近处用 this（单）/ these（复）；远处或刚过去的事用 that（单）/ those（复）。接电话说“我是……”用 This is...，问对方是谁用 Who's that?。",
    formulas: [
      { label: "单复数对应", tokens: [["These", "s"], ["shoes", "s"], ["are", "aux"], ["too small.", "o"]], coreSummary: "this/that 配 is ｜ these/those 配 are" }
    ],
    classics: [
      { zh: "这花真漂亮。", tokens: [["These flowers", "s"], ["are", "aux"], ["lovely.", "o"]], note: "近处复数。" },
      { zh: "抱歉我迟到了。——没关系。", tokens: [["I'm sorry I'm late.", "o"], ["That's", "s"], ["all right.", "o"]], note: "指代刚才发生的事用 that。" }
    ],
    pitfalls: ["these（这些）配复数名词和 are，不要写成 this shoes。"]
  },
  {
    unit: 75, group: "限定词与代词", title: "one / ones", subtitle: "替代前面提过的可数名词", status: "ready",
    coreIdea: "为了不重复前面刚说过的可数名词，单数用 one 替代，复数用 ones 替代（不可数名词不能用 one 替代！）。",
    formulas: [
      { label: "避免名词重复", tokens: [["Which", "wh"], ["one", "s"], ["do", "aux"], ["you", "s"], ["want?", "v"]], coreSummary: "a new one（一个新某物）｜ the black ones（黑色的那些）" }
    ],
    classics: [
      { zh: "这支笔不好用，我有更好的那支。", tokens: [["I've got", "o"], ["a better one.", "o"]], note: "one 替代 pen。" },
      { zh: "我喜欢黑色的那些鞋。", tokens: [["I", "s"], ["like", "v"], ["the black ones.", "o"]], note: "复数用 ones。" }
    ],
    pitfalls: ["不能说 this one / that one 的时候要注意：形容词 + one 前面一般有 a 或 the（a red one ✅ / red one ❌）。"]
  },
  {
    unit: 76, group: "限定词与代词", title: "some 与 any 比较", subtitle: "肯定、否定与疑问中的“一些”", status: "ready",
    coreIdea: "肯定句用 some；否定句和一般疑问句用 any；但客气地“提供东西”或“请求别人”时（Would you like some...? / Can I have some...?），疑问句也用 some！",
    formulas: [
      { label: "肯定 some / 否定疑问 any", tokens: [["I", "s"], ["didn't", "wh"], ["buy", "v"], ["any", "o"], ["apples.", "o"]], coreSummary: "否定句用 any；主动提供或请求用 some" }
    ],
    classics: [
      { zh: "你要来点咖啡吗？", tokens: [["Would you like", "o"], ["some", "o"], ["coffee?", "o"]], note: "预期或希望对方回答 Yes 的客气提供，用 some。" },
      { zh: "屋里有任何牛奶吗？", tokens: [["Is there", "o"], ["any", "o"], ["milk?", "s"]], note: "普通询问用 any。" }
    ],
    pitfalls: ["记住两个例外：Would you like some...? 和 Can I have some...?。"]
  },
  {
    unit: 77, group: "限定词与代词", title: "not + any / no / none", subtitle: "全盘否定表达", status: "ready",
    coreIdea: "not + any = no（后面必须有名词）；none 单独使用，后面绝不加名词（How many? None.）。",
    formulas: [
      { label: "no vs none", tokens: [["There", "o"], ["is", "aux"], ["no", "wh"], ["sugar", "s"], ["in my coffee.", "o"]], coreSummary: "no + 名词 = not any + 名词 ｜ 单独回答“没有”用 None" }
    ],
    classics: [
      { zh: "我们一点钱都没有。", tokens: [["We", "s"], ["have", "v"], ["no money.", "o"]], note: "等价于 We don't have any money.。" },
      { zh: "你拍了多少张照片？——一张都没。", tokens: [["How many photos did you take?", "o"], ["None.", "o"]], note: "单独用 none，不能说 No.。" }
    ],
    pitfalls: ["不要双重否定：We don't have no money ❌ → We have no money ✅。"]
  },
  {
    unit: 78, group: "限定词与代词", title: "not + anybody/anyone/anything · nobody/no-one/nothing", subtitle: "复合不定代词的否定", status: "ready",
    coreIdea: "not ... anybody = nobody（没人）；not ... anything = nothing（没东西）。做主语时只能用 nobody / nothing，不能说 Anybody didn't...！",
    formulas: [
      { label: "作主语只能用 no- 开头", tokens: [["Nobody", "s"], ["knows", "v"], ["the answer.", "o"]], coreSummary: "Nobody knows ✅ ｜ Anybody doesn't know ❌" }
    ],
    classics: [
      { zh: "我什么都没看见。", tokens: [["I", "s"], ["didn't", "wh"], ["see", "v"], ["anything.", "o"]], note: "等价于 I saw nothing.。" },
      { zh: "房间里没有人。", tokens: [["There", "o"], ["is", "aux"], ["nobody", "s"], ["in the room.", "o"]], note: "nobody 作单数用 is。" }
    ],
    pitfalls: ["一个句子不能双重否定（I didn't see nothing ❌）。"]
  },
  {
    unit: 79, group: "限定词与代词", title: "somebody / anything / nowhere 等", subtitle: "人、物、地点复合代词", status: "ready",
    coreIdea: "-body/-one 指人，-thing 指物，-where 指地点。它们全部当成“第三人称单数”用，且形容词必须放在它们后面（something nice）！",
    formulas: [
      { label: "形容词后置", tokens: [["Let's", "wh"], ["do", "v"], ["something", "o"], ["interesting.", "o"]], coreSummary: "something + 形容词（interesting 放后面）｜ somebody + 单数动词" }
    ],
    classics: [
      { zh: "门外有人在等你。", tokens: [["Somebody", "s"], ["is", "aux"], ["waiting", "v"], ["for you.", "o"]], note: "somebody 当单数，配 is。" },
      { zh: "你有想去的地方吗？", tokens: [["Did", "aux"], ["you", "s"], ["go", "v"], ["anywhere?", "o"]], note: "疑问句地点用 anywhere。" }
    ],
    pitfalls: ["something good ✅ / good something ❌。"]
  },
  {
    unit: 80, group: "限定词与代词", title: "every 与 all 比较", subtitle: "“每一个”与“全部”", status: "ready",
    coreIdea: "every + 单数可数名词（动词也用单数！）；all + 复数名词或不可数名词；every day（每天） ≠ all day（一整天）。",
    formulas: [
      { label: "every + 单数", tokens: [["Every", "o"], ["country", "s"], ["has", "v"], ["a national flag.", "o"]], coreSummary: "every + 单数 + 单数动词(has) ｜ all + 复数 + 复数动词" }
    ],
    classics: [
      { zh: "每个人都喜欢他。", tokens: [["Everybody", "s"], ["likes", "v"], ["him.", "o"]], note: "everybody 永远当单数，动词加 -s。" },
      { zh: "昨天我工作了一整天。", tokens: [["I", "s"], ["worked", "v"], ["all day", "time"], ["yesterday.", "time"]], note: "一整天用 all day。" }
    ],
    pitfalls: ["不能说 every countries，只能说 every country 或 all countries。"]
  },
  {
    unit: 81, group: "限定词与代词", title: "all / most / some / any / no / none", subtitle: "范围词与 of 的搭配", status: "ready",
    coreIdea: "泛指直接加名词（Most people...）；特指某些人/物（后面有 the / these / my / 代词）时，中间必须加 of（most of the people / some of us）。",
    formulas: [
      { label: "泛指无 of / 特指加 of", tokens: [["Most of", "o"], ["my friends", "s"], ["live", "v"], ["in Beijing.", "o"]], coreSummary: "Most people（泛指） vs Most of the people here（特指）" }
    ],
    classics: [
      { zh: "大多数学生都通过了考试。", tokens: [["Most", "o"], ["students", "s"], ["passed", "v"], ["the exam.", "o"]], note: "泛指大多数学生不加 of。" },
      { zh: "我们中的一些人会说英语。", tokens: [["Some of", "o"], ["us", "s"], ["speak", "v"], ["English.", "o"]], note: "代词前必须加 of（some of us / all of them）。" }
    ],
    pitfalls: ["不能说 most of people（没加 the），要说 most people 或 most of the people。"]
  },
  {
    unit: 82, group: "限定词与代词", title: "both / either / neither", subtitle: "两者之间的关系", status: "ready",
    coreIdea: "只用于“两个人或两件事”：both（两个都，配复数）；either（两者中任一个，配单数）；neither（两个都不，配单数）。",
    formulas: [
      { label: "both 复数 / neither 单数", tokens: [["Both", "o"], ["windows", "s"], ["are", "aux"], ["open.", "o"]], coreSummary: "both + 复数(are) ｜ neither / either + 单数(is)" }
    ],
    classics: [
      { zh: "两个答案都不对。", tokens: [["Neither", "o"], ["answer", "s"], ["is", "aux"], ["right.", "o"]], note: "neither 表示否定，动词用单数 is。" },
      { zh: "你俩谁去都行。", tokens: [["Either of", "o"], ["you", "s"], ["can", "aux"], ["go.", "v"]], note: "两者之一。" }
    ],
    pitfalls: ["both of them ✅，但三个人以上要用 all of them。"]
  },
  {
    unit: 83, group: "限定词与代词", title: "a lot / much / many", subtitle: "“许多”的用法", status: "ready",
    coreIdea: "a lot of 万能（可数不可数、肯定否定都能用）；many 配复数可数名词；much 配不可数名词（much 和 many 在肯定句中偏正式，日常肯定句多用 a lot of）。",
    formulas: [
      { label: "肯定用 a lot of / 疑问否定用 much·many", tokens: [["We", "s"], ["don't", "wh"], ["have", "v"], ["much time.", "o"]], coreSummary: "many + 复数(books) ｜ much + 不可数(time/money)" }
    ],
    classics: [
      { zh: "你喝了很多咖啡吗？", tokens: [["Do", "aux"], ["you", "s"], ["drink", "v"], ["much coffee?", "o"]], note: "coffee 不可数用 much。" },
      { zh: "他有很多朋友。", tokens: [["He", "s"], ["has", "v"], ["a lot of", "o"], ["friends.", "o"]], note: "肯定句最自然的表达。" }
    ],
    pitfalls: ["a lot 单独放句末不加 of（I like it a lot. ✅ / a lot of ❌）。"]
  },
  {
    unit: 84, group: "限定词与代词", title: "(a) little · (a) few", subtitle: "“一点点 / 几个”与“几乎没有”", status: "ready",
    coreIdea: "a little / a few = 有几个/有一点（肯定够用）；去掉 a 变成 little / few = 几乎没有（偏否定，快没了）。little 配不可数，few 配复数可数。",
    formulas: [
      { label: "有 a 偏肯定，无 a 偏否定", tokens: [["I", "s"], ["have", "v"], ["a few", "o"], ["friends", "o"], ["here.", "o"]], coreSummary: "a few + 复数（几个）｜ a little + 不可数（一点）" }
    ],
    classics: [
      { zh: "我会说一点英语。", tokens: [["I", "s"], ["speak", "v"], ["a little", "o"], ["English.", "o"]], note: "肯定会一点用 a little。" },
      { zh: "快点，我们几乎没时间了。", tokens: [["Hurry up! We've got", "o"], ["little", "o"], ["time.", "o"]], note: "没时间了用 little（不含 a）。" }
    ],
    pitfalls: ["few 后接可数复数，little 后接不可数名词。"]
  }
);
