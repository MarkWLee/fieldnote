/**
 * 完整中文译文：gatsby (@0xg4tsby) — Motion Engineering: Stop Prompting Videos. Start Proving Them.
 * 原文链接：https://x.com/0xg4tsby/status/2113326419535409623
 */
window.SITE_ARTICLES = window.SITE_ARTICLES || {};
window.SITE_ARTICLES["gatsby-motion-engineering"] = {
  originalTitle: "Motion Engineering: Stop Prompting Videos. Start Proving Them.",
  author: "gatsby (@0xg4tsby)",
  publishedAt: "2026-10-23 01:47",
  readingTime: "全文完整译文 · 12 节代码渲染视频工程手册（含 12 张架构图）",
  sourceUrl: "https://x.com/0xg4tsby/status/2113326419535409623",
  blocks: [
    {
      type: "cover",
      image: "./assets/articles/gatsby-motion-engineering/cover.jpg",
      title: "动态影像工程：别再靠提示词赌视频，开始用工程方法验证它",
      subtitle: "基于 Claude Opus 5.5 的代码渲染视频工程体系：契约、数字、仪表、变异测试、黄金帧与状态机门禁"
    },
    {
      type: "p",
      text: "让 Opus 5.5 跑出第一版渲染成片，如今早已不是难事。它一个下午就能写完一整段动态影像：分镜、缓动曲线、字体排版、代码合成配乐、连同最终转码命令。"
    },
    {
      type: "p",
      text: "**它自己一个人做不到的，是知道这部片子什么时候才算真的“对”。** 这种判断力不存在于模型内部，而存在于它读取的规格文件、渲染必须遵守的契约，以及用来裁决成品的测量仪表里。"
    },
    {
      type: "p",
      text: "关于 AI 视频的大多数建议，都止步于“写一份更好的 Brief”。那确实是正确的第一步；而这篇文章要讲的，是 Brief 底下真正起决定作用的工程底座——那些让代码渲染视频变得**可复现、可审查、且能放心交给长时 Agent 无人值守运行**的契约、数字与门禁。"
    },
    {
      type: "p",
      text: "Anthropic 于 9 月 22 日发布了 Opus 5.5（[anthropic.com/claude-opus-5-5](https://www.anthropic.com/claude-opus-5-5)）。它的编程能力与视觉判断力让这套做法真正落地，但决定产出是否稳定一致的，是包裹在模型外面的工程系统。"
    },
    {
      type: "tweet_quote",
      author: "Claude (@claudeai)",
      date: "2026年9月23日",
      url: "https://x.com/claudeai/status/2102435511222890900",
      text: "正式推出 Claude Opus 5.5，全新 Claude 5.5 家族的首款模型。它在绝大多数任务上达到 Claude Fable 5.1 级别的表现，同时运行成本比 Opus 5 降低 40%。"
    },

    { type: "h2", id: "three-objects", text: "一部短片是三个独立对象，而不是一个" },
    {
      type: "p",
      text: "人们通常把代码渲染短片当成一坨东西：叫“这个项目”。但在实际工程里，它必须拆成**三个归属不同、规则也完全不同的独立对象**："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-02-three-objects.png",
      alt: "FIG 02：一部短片拆分为 SPEC、COMPOSITION、EVIDENCE 三个独立对象",
      caption: "原图 FIG 02 · 一部短片是三个对象：01 SPEC（归属人）→ 02 COMPOSITION（归属模型，只读不写 SPEC）→ 03 EVIDENCE（归属自动化仪表，有边界地回流修复）。"
    },
    {
      type: "code",
      label: "三个核心对象的职责边界",
      text: "SPEC          什么是事实、已经定下哪些决策          归属：你（人类）\nCOMPOSITION   如何依据 SPEC 绘制每一帧画面          归属：模型\nEVIDENCE      渲染出来的成品实际证明了什么          归属：测量仪表"
    },
    {
      type: "p",
      text: "几乎所有翻车，都源自把这三者混为一谈：模型擅自篡改规格好让画面更容易写、合成代码凭空捏造规格里从未存在过的产品事实、或者拿模型自己口头写的“我打算画什么”冒充验收证据。把三者彻底放进不同文件里，大多数故障甚至在按下渲染键之前就会暴露出来。"
    },

    { type: "h2", id: "sec-1-facts-vs-choices", text: "1. 把“事实”与“选择”彻底拆开" },
    {
      type: "p",
      text: "用散文写出来的 Brief 往往混杂着两类完全不同的陈述：**事实**（Logo、真实产品界面、合规的产品宣称、审核通过的文案）绝不能被改动；**选择**（配色、节奏、机位、开场创意）应该低成本高频迭代。因此它们必须分文件存放："
    },
    {
      type: "code",
      label: "facts.json（只读事实锁定）与 tokens.json（可自由迭代的设计选择）",
      text: "// facts.json — 锁定不可篡改，每条都标明出处\n{\n  \"logo\":     { \"file\": \"assets/logo.svg\",      \"source\": \"brand kit v3\" },\n  \"screen_1\": { \"file\": \"assets/ui/search.png\", \"source\": \"prod, 2026-10-14\" },\n  \"claim\":    { \"text\": \"Setup in under 5 minutes\", \"source\": \"approved by PM\" },\n  \"cta\":      { \"text\": \"Start free\",           \"source\": \"site header\" }\n}\n\n// tokens.json — 设计选择，可随时迭代\n{\n  \"color\":  { \"bg\": \"#0E0E0C\", \"ink\": \"#EDEAE3\", \"accent\": \"#D97757\" },\n  \"type\":   { \"display\": \"Inter Tight 700\", \"body\": \"Inter 400\", \"min_px_phone\": 28 },\n  \"motion\": { \"micro_ms\": 180, \"panel_ms\": 420, \"hold_min_ms\": 900 }\n}"
    },
    {
      type: "p",
      text: "让这套拆分真正起效的铁律只有一句话：**合成代码只能读取事实，绝不允许改写事实。** 如果某个分镜需要一个 `facts.json` 里没有的界面截图，该分镜必须立刻标记阻塞——绝不近似、绝不凭记忆重画。一个“看起来很逼真的假产品界面”是产品宣传片里代价最昂贵的缺陷，因为它能轻松骗过每一道常规视觉检查。"
    },

    { type: "h2", id: "sec-2-references-to-tokens", text: "2. 把参考样片翻译成数值 Token，而不是形容词" },
    {
      type: "p",
      text: "“高级感”“干净”“有动感”都不是指令，而是邀请模型套用它的平庸默认模板。一份参考样片只有在被翻译成精确数值后，才真正具备约束力："
    },
    {
      type: "table",
      headers: ["参考位置", "客观观察", "转译出的数值 Token"],
      rows: [
        ["frame 03", "背景从不用纯黑", "`bg #0E0E0C`"],
        ["frame 03", "只用一种点缀色，面积占比低于 5%", "`accent #D97757, cap 5%`"],
        ["clip 01", "每 1.1–1.4 秒切一次镜", "`beat 1.25 s`"],
        ["clip 01", "面板稳稳落定，绝不回弹", "`panel overshoot 0`"],
        ["clip 02", "标题快速入场、长时间停留供阅读", "`enter 240 ms, hold ≥ 900 ms`"]
      ]
    },
    {
      type: "p",
      text: "在 Opus 动笔写任何场景代码之前，先让它产出这张对照表，并亲眼审查。如果“观察”那一栏就看错了，整部片子就会以一种极其精致专业的方式一路错下去——这比显眼的低级 Bug 难发现得多。同时附上一份**禁止照抄清单**（主体、Logo、文案、可辨认的构图）：参考样片应该传递方法，绝不是照搬剧情。"
    },

    { type: "h2", id: "sec-3-render-contract", text: "3. 时间是唯一的输入（渲染契约）" },
    {
      type: "p",
      text: "这是整套工程体系的心脏，也是绝大多数 Demo 翻车的地方："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-03-render-contract.png",
      alt: "FIG 03：确定性纯函数渲染契约 render(t, spec, tokens, assets, seed)",
      caption: "原图 FIG 03 · 渲染契约（The Render Contract）：每一帧必须是时间 t 与固定输入的纯函数，冷渲染第 731 帧与完整播放到第 731 帧的像素哈希必须完全一致。"
    },
    {
      type: "code",
      label: "纯函数渲染契约与确定性自检断言",
      text: "frame = render(t, spec, tokens, assets, seed)\n\n# 破坏契约的常见元凶 -> 正确替代方式：\n# Date.now()                    -> 只接受外部传入的时间 t\n# Math.random()                 -> 固定种子的伪随机数（seeded PRNG）\n# x += v * dt 跨帧累积状态       -> 解析式公式 p(t) = p0 + v*a - g*a^2\n# setTimeout / CSS transitions  -> 所有状态由事件表每帧重新推导\n# 循环里 frame += 1             -> 仅由 t 换算一次帧号 n = round(t * fps)\n# 截屏时字体还没加载完           -> 等待字体与素材就绪后显式置 ready 标志\n\n// 像测接口契约一样测它：\nconst a = await capture(731);   // 冷跳帧\nawait playThrough(0, 731);\nconst b = await capture(731);   // 顺序播放后\nassert(hash(a) === hash(b), \"frame 731 depends on history\");"
    },
    {
      type: "p",
      text: "只要这条契约成立，你直接冷跳到第 731 帧渲染出的像素，就和从第 0 帧一路播放到第 731 帧一模一样。每次改完结构后跑几帧校验只需几秒，但它是让后面全部质检有意义的唯一前提。"
    },

    { type: "h2", id: "sec-4-time-grid", text: "4. 把时间钉在网格上" },
    {
      type: "p",
      text: "可随机定位的帧解决了“东西在哪儿”，时间网格解决了“动作何时发生”。尽量选让每拍帧数为整数的帧率与 BPM；如果每拍是小数帧也无妨，**只要绝不做累加，永远从时间直接算出并只取整一次**："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-04-time-grid.png",
      alt: "FIG 04：时间网格与舍入漂移对比（120 BPM @ 30fps vs 128 BPM @ 60fps）",
      caption: "原图 FIG 04 · 时间网格（Time on a Grid）：按 cue_frame = round(时间 × fps) 一次取整，绝不写“上一拍 + 28 帧”，避免 8 小节后累计漂移 4 帧。"
    },
    {
      type: "code",
      label: "唯一时间真相源 events.json（画面、声音与验收共读同一数字）",
      text: "cue_frame = round((bar * beats_per_bar + beat) * 60 / BPM * fps)\n\n// events.json — 画面、音频与质检共同读取\n[\n  { \"t\": 1.00, \"id\": \"reveal\", \"picture\": \"panel_in\",   \"sound\": \"whoosh_in\" },\n  { \"t\": 1.50, \"id\": \"click\",  \"picture\": \"btn_press\",  \"sound\": \"click\" },\n  { \"t\": 2.00, \"id\": \"payoff\", \"picture\": \"chart_grow\", \"sound\": \"hit\" }\n]"
    },
    {
      type: "p",
      text: "画面和声音并不是互相去对齐，而是**两者同时读取同一个时间戳**。每个音效必须落在视觉接触的那一帧上（绝不能早于画面）——现实世界里光速快于声速，声音比画面早一拍立刻就会让人觉得假。"
    },

    { type: "h2", id: "sec-5-motion-classes", text: "5. 给每一类运动元素定下数值规范" },
    {
      type: "p",
      text: "“让它显得有分量”是一种模糊情绪，运动分类表才是真正的规格书："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-05-motion-classes.png",
      alt: "FIG 05：五类运动元素的时长、缓动曲线与过冲规范表",
      caption: "原图 FIG 05 · 运动分类（Motion Classes）：每个画面元素只归属一个类别——微交互 UI（120–200ms）、面板（320–480ms，0% 过冲）、标题（200–300ms + 长停留）、机位（1.5–4s 极柔和）、角色（预备+跟随）。"
    },
    {
      type: "p",
      text: "再加两条让画面始终清晰可读的规矩：**每一拍只安排一个主角动作；次要元素滞后主角 80–150 ms 跟进。** 如果两个同等分量的元素在同一帧同时动起来，观众的眼睛谁也抓不住。"
    },

    { type: "h2", id: "sec-6-evidence-ladder", text: "6. 顺着证据阶梯逐级攀登" },
    {
      type: "p",
      text: "跑完一次全片渲染才发现某一行标题在某一帧被截断，是最昂贵的排错方式。验收应该永远从**能回答当前问题的最便宜那一阶**起步，下一阶不通过绝不往上爬："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-06-evidence-ladder.png",
      alt: "FIG 06：6 级成本递增的证据阶梯（单静帧 → 接触表 → 转场连帧条 → 片段渲染 → 全片渲染 → 解码成片）",
      caption: "原图 FIG 06 · 证据阶梯（The Evidence Ladder）：01 单静帧（秒级）→ 02 接触表 → 03 转场 3–5 帧连拍条（专抓过渡丑态）→ 04 片段渲染 → 05 全片渲染 → 06 解码后的最终交付文件。"
    },
    {
      type: "p",
      text: "最顶上那一阶（**解码后的最终导出文件**）比大多数人以为的重要得多：编码器会重采样色彩、填充音频帧并抬高音量峰值——务必检测你真正上传交付的那个解码文件，而不是渲染前的源素材。"
    },

    { type: "h2", id: "sec-7-instruments", text: "7. 凡是能测量的，一律装上仪表" },
    {
      type: "p",
      text: "纯文本 Agent 只会描述它“原本想画什么”，渲染成片才展示了它“实际画了什么”，而测量仪表负责把这条鸿沟彻底合上："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-07-instruments.png",
      alt: "FIG 07：8 项自动化视频质量测量仪表清单（品牌色、字号可读性、对比度、安全区、连贯性、循环接缝、音画同步、响度）",
      caption: "原图 FIG 07 · 8 项自动化仪表（Instruments）：品牌色 ΔE2000、手机端字高可读性、对比度 ≥ 4.5:1、安全区不越界、帧差连贯性、循环接缝、解码后音画同步（±1 帧内）、综合响度与真峰值。"
    },
    {
      type: "p",
      text: "故事好不好看、品味对不对、笑点有没有响，依然需要人的眼睛。但**凡是能写成 Token 的东西，都配得上一台自动化仪表**——把“这个橙色看着有点怪”变成带数值与方向的 `ΔE2000`，你才能明确知道修复有没有矫枉过正。"
    },

    { type: "h2", id: "sec-8-critique-labels", text: "8. 给每一条审查意见贴上证据标签" },
    {
      type: "p",
      text: "模型审查画面时，编出自信解释的速度远快于获得真正确定性的速度。因此每一条发现都必须带标签：`OBSERVED`（在具体帧里亲眼看到或像素测出）、`INFERRED`（多项观察指向某个原因，但尚无单帧实锤）、`UNKNOWN`（尚未检查或证据冲突）。以及一条压在所有标签之上的铁律：**模型绝不自己给自己打分，裁判永远是渲染帧、参考样片或仪表读数。**"
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-08-review-loop.png",
      alt: "FIG 08：带 OBSERVED/INFERRED/UNKNOWN 标签与局部重渲闭环的审查工作流",
      caption: "原图 FIG 08 · 审查闭环（The Review Loop）：渲染 → 客观观察 → 打证据标签 → 划定范围修复 → 仅重渲局部范围 + 黄金帧防回归。"
    },
    {
      type: "code",
      label: "可执行的缺陷工单格式 + 审查提示词",
      text: "- id: D-07\n  frame: 412-418\n  class: legibility           # 分类：product truth / legibility / continuity / timing / sync / format\n  label: observed\n  evidence: cap height 19 px at 1080x1920, token min 28 px\n  cause: headline scale shared with 16:9 layout   # inferred\n  fix: per-format headline scale, 9:16 only\n  scope: scene_04\n  verify: re-render 405-425 + golden set\n\n# 审查提示词：\nJudge only the rendered frames and the measurements attached\nDo not describe what the code was meant to do\nReport the three highest-impact defects\nFor each: frame range, class, label, evidence, likely cause,\nsmallest local fix, scope\nDo not propose fixes outside the stated scope"
    },

    { type: "h2", id: "sec-9-check-checker", text: "9. 检验你的检验器（视频管线的变异测试）" },
    {
      type: "p",
      text: "一片绿灯只证明你跑过的检查通过了，并不代表没有缺陷。如果审查流程抓不住某类缺陷，它就会给那个缺陷签发“合格证”。**主动埋进 5 个故意制造的缺陷**（品牌色偏移 8%、某音效晚 3 帧、标题超出安全区 40px、假界面占位灰条、叠化里藏 2 帧闪跳），再跑一遍常规审查——漏网之鱼会精准告诉你还缺哪台仪表："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-09-check-checker.png",
      alt: "FIG 09：故意埋入 5 类缺陷测试视频审查体系，揪出漏检的叠化 2 帧闪跳",
      caption: "原图 FIG 09 · 检验检验器（Check the Checker）：视频管线的变异测试——故意植入 5 种缺陷，一眼看出“叠化中的 2 帧跳变”被现有仪表漏检。"
    },

    { type: "h2", id: "sec-10-protect-working", text: "10. 保护已经做好的部分（局部补丁 + 黄金帧）" },
    {
      type: "p",
      text: "修 Bug 时顺手改坏别处，比没修好本身更常见。靠两个习惯彻底兜住：① **有边界补丁（Bounded patches）**：每次修复写明作用域，绝不越界；若必须修改共享 Token，就自动扩大审查到所有用到该 Token 的场景。② **黄金帧集合（Golden frames）**：固定保存每拍 1 帧加封面帧作为基准；每次修完后同时重渲修改范围 + 黄金帧，任何作用域之外的黄金帧发生像素变动立刻停机报警。"
    },
    {
      type: "code",
      label: "黄金帧回归防护流",
      text: "fix D-07  ->  re-render 405-425      (scope)\n          ->  re-render golden set   (12 frames)\n          ->  diff against approved  (unexpected change = stop)"
    },

    { type: "h2", id: "sec-11-formats", text: "11. 把画幅比例当成构图约束，而不是硬裁切" },
    {
      type: "p",
      text: "竖屏 `9:16` 版本是同一个故事的**另一套构图**——它共享规格、事件表和设计 Token，但不共享布局。把不同画幅写成同一场景图上的布局规则，而不是另起一个新项目；每个画幅都必须各自跑接触表与仪表验收："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-10-formats.png",
      alt: "FIG 10：同一套 Spec 与事件表派生出 16:9、9:16、1:1 三种独立构图规则",
      caption: "原图 FIG 10 · 一份故事，三种构图（16:9 / 9:16 / 1:1）：竖屏缩减为每拍 1–2 个元素、字号 ×1.4、停留时长 +15%、独立适配平台安全边距。"
    },

    { type: "h2", id: "sec-12-state-machine", text: "12. 把长时运行做成一个状态机" },
    {
      type: "p",
      text: "Opus 承诺你可以把大任务丢给它就离开，但这只有在整场运行拥有**明确状态、退出产物与停机上限**时才成立："
    },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-11-gates.png",
      alt: "FIG 11：G1 到 G6 六道门禁状态机、最多 5 轮修复上限、阻塞停机条件与 manifest.json",
      caption: "原图 FIG 11 · 六道门禁状态机（G1–G6）：每过一关落盘产物并写入 manifest.json（续跑读清单而非读聊天记录），设定最多 5 轮修复硬上限，遇到缺素材/确定性失败/黄金帧越界立刻停机请示。"
    },
    {
      type: "p",
      text: "有些条件属于硬阻塞，不是让模型自由发挥的判断题：`facts.json` 要求的素材缺失、确定性测试失败、作用域外的黄金帧被改动——遇到阻塞立刻停手发问。**把错的东西精修 900 帧，远不如先拿 1 张测试静帧停下来问一句。**"
    },

    { type: "h2", id: "studio-on-disk", text: "整座制片厂落盘目录 + 给 Opus 的完整实战提示词" },
    {
      type: "code",
      label: "motion-studio/ 标准磁盘目录（第一部片建厂，之后每部片只换故事）",
      text: "motion-studio/\n  spec/\n    facts.json      locked facts with sources\n    tokens.json     colour, type, motion, layout values\n    shotlist.md     beats, states, purpose\n    events.json     the single timing source\n  assets/           approved files only\n  src/              the composition: render(t, ...)\n  checks/           determinism, probes, safe area, sync, seam\n  golden/           approved frames per format\n  reviews/          r1.md, r2.md ... with defect records\n  manifest.json     gate status, resumable\n  out/              exports per format + delivery note"
    },
    {
      type: "prompt",
      label: "给 Opus 的完整五阶段门禁制片厂提示词（直接可复制开跑）",
      text: "You are directing and engineering a code-rendered film. Work in gates.\n\nSPEC\nRead spec/facts.json. These are locked. Never add, change or redraw a fact.\nIf a scene needs a fact that is not there, stop and list it.\nFrom the references, write an observation -> token table into\nspec/tokens.json, plus a do-not-copy list. Show it to me before\nwriting scene code.\n\nPLAN\nWrite spec/shotlist.md: each beat with timestamp, entry state,\nexit state, purpose.\nWrite spec/events.json as the only source of timing for picture and sound.\nChoose fps and tempo so cues are computed from time and rounded once.\n\nBUILD\nImplement render(t, spec, tokens, assets, seed) as a pure function.\nNo wall clock, no unseeded randomness, no state carried between frames,\nno timers or CSS transitions in the choreography. Wait for fonts and assets.\nWrite checks/determinism and run it on 5 frames after every\nstructural change.\n\nREVIEW\nRender stills per beat and 3-5 frame strips around every transition.\nRun the instruments in checks/. Label every finding observed,\ninferred or unknown.\nYou do not grade your own intent: judge only frames and measurements.\nReport the 3 highest-impact defects as records with scope and verify steps.\nFix only within scope. Re-render the scope and the golden set.\nStop on any out-of-scope change.\n\nDELIVER\nSeparate compositions for 16:9, 9:16 and 1:1, each measured on the\ndecoded file.\nUpdate manifest.json at every gate. Stop after 5 repair rounds at most.\nEnd with a delivery note: what passed, what was measured, and what\nstill needs a human eye or ear."
    },
    {
      type: "p",
      text: "这段提示词确实很长，但长度不是重点——里面的每一行，要么是一条决策、一件产物、一项检查，要么是一条停机条件。这正是一次能够放心撒手的无人值守长跑所必需的一切。"
    },

    { type: "h2", id: "real-shift", text: "真正的范式转移：从“抽一条片子”到“经营一座制片厂”" },
    {
      type: "image",
      src: "./assets/articles/gatsby-motion-engineering/fig-12-real-shift.png",
      alt: "FIG 12：从 PROMPT -> CLIP 跃迁为 SPEC -> CONTRACT -> RENDER -> EVIDENCE -> BOUNDED FIX -> BETTER STUDIO",
      caption: "原图 FIG 12 · 真正的范式转移：一条提示词出片展示的是模型“能做什么”，一套工程系统展示的是你能“保证什么”。"
    },
    {
      type: "quote",
      text: "模型给你速度；规格让它保持诚实；契约让每一帧皆可核验；仪表在有数字的地方把品味量化；门禁决定何时停手。第一版渲染只证明代码能跑通，而证据才证明这部片子真正成立。"
    },
    {
      type: "note_box",
      text: "收录说明：本页为 gatsby (@0xg4tsby)《Motion Engineering: Stop Prompting Videos. Start Proving Them.》逐段完整中文译文，完整保留全部 12 节正文、全部 12 张原版系统架构图（FIG 01–FIG 12）、磁盘目录与可一键复制的 Opus 门禁制片厂总提示词（点击任意架构图可放大细看）。"
    }
  ]
};
