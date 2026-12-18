/**
 * 长文完整中文译文库（按 data/items.js 中的条目 id 索引）
 * 原则：逐段忠实完整翻译原文，不删减、不改写成摘要。
 *
 * 支持块类型：
 *   - { type: "cover", title, subtitle }
 *   - { type: "h2", id, text }
 *   - { type: "p", text }              // 支持行内 **加粗**、`代码`、[链接文本](https://...)
 *   - { type: "quote", text }
 *   - { type: "ul", items: [...] }
 *   - { type: "table", headers: [...], rows: [[...], ...] }
 *   - { type: "diagram", kind, caption }
 *   - { type: "prompt", label, text }
 *   - { type: "note_box", text }
 */
window.SITE_ARTICLES = {
  "addy-ambition-agent-bottleneck": {
    originalTitle: "Your Ambition is your Agent's Bottleneck.",
    author: "Addy Osmani (@addyosmani)",
    publishedAt: "2026-12-02 15:19",
    readingTime: "全文完整译文 · 约 16 分钟阅读",
    sourceUrl: "https://x.com/addyosmani/status/2128026328871952420",
    blocks: [
      {
        type: "cover",
        image: "./assets/articles/addy-ambition-agent-bottleneck/cover.jpg",
        title: "你的野心，才是 Agent 的瓶颈",
        subtitle: "2x · 5x · 10x · 100x — 每多一个零，都是一个新瓶颈"
      },
      {
        type: "p",
        text: "以今天的模型能力来看，把你的目标放大 10 到 100 倍后的更具野心的版本，可能比你想象中更容易实现。拖住你的，很可能是你自己。这是因为你不仅需要克服自己对模型能力的保守估计，还需要克服模型对自身能力的保守估计。只要你跨过了这两道门槛，你很少会被“它能不能把活干完”卡住；真正会卡住你的，是验证产出、围绕产出做决策，以及在必要时果断砍掉它的需要。所以，这篇文章主要讲的正是这几件事。"
      },

      { type: "h2", id: "engine-and-motor", text: "蒸汽机与电动机" },
      {
        type: "p",
        text: "大约从 1900 年开始，美国的工厂陆续开始把蒸汽机换成电动机。但很多工厂保留了旧厂房的布局——贯穿整栋建筑的主传动轴和皮带，以及为了让每台机器都能尽量靠近传动轴而建的多层楼结构。生产率并没有发生多大变化！"
      },
      {
        type: "p",
        text: "直到 1920 年代，工厂才开始普遍围绕电动机来重新建造（每台机器配一台独立电机）、采用单层厂房，并按照实际工作流来规划车间布局。经济史学家 Paul David 在他 1990 年的论文《发电机与计算机》（The Dynamo and the Computer）中，正是用这个例子来解释为什么计算机在很长一段时间里也没能在宏观生产率统计中显现出效果。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-01-factory.jpg",
        alt: "1900 年前后工厂只换电动机不改厂房结构示意图",
        caption: "原图 1 · 1900 年前后：蒸汽机被拆走了，换上了电动机，但主传动轴、皮带和多层厂房依然原封不动。"
      },
      {
        type: "quote",
        text: "如果你把一台新电动机装进原来为蒸汽机建造的旧厂房里，你得到的还是和从前一样的结果。"
      },
      {
        type: "p",
        text: "人们通常把这件事解读为流程问题。Paul David 的解释部分也是出于经济考量：把一座还能正常运转的工厂推倒重建，往往并不划算。当年的厂长们并不愚蠢。但我认为，这里面有一堂关于“勇气”的课值得今天的我们吸取，因为现在尝试一种全新设计方式的成本，远远低于重建一座工厂。尽管如此，“只换发动机”看起来依然是顺理成章的选择，而“彻底换一种全新设计”听起来依然显得不合常理。每个星期，我都能看到团队用同样的方式对待 Agent：“我们能拿到 3 倍提速，这件事以前要 90 天，现在只要 30 天。”他们沿用着同一份计划、同样的三个功能，只是做得更快；他们把原本交给实习生的小任务分给 Agent，再根据它做小任务的表现来评判它的能力。"
      },
      {
        type: "p",
        text: "负责 Alphabet 登月工厂 X 的 Astro Teller 多年来一直在说：实现 10 倍改进，往往比实现 10% 的改进更容易。10% 的改进仍然待在同一个框架里，而 10 倍改进则需要换一个完全不同的框架。曾经，这只是写给少数登月团队的建议；现在，它成了任何打造产品的团队的常态。因此，这篇文章直截了当地提出一个主张：在使用 Agent 时，请把野心放得比你觉得“合理”的程度更大一些。很多时候，借助今天的模型，你已经能够拿到目标的 10 倍甚至 100 倍版本，只是你和模型双方都觉得这行不通。接下来我们会一起探讨背后的原因，以及你必须搭建什么机制，才能确保它最后不会变成规模化制造的垃圾（scaled-up slop）。"
      },
      {
        type: "p",
        text: "如今，实现 10 倍产出已经很容易，但我会说，现在的真正目标是“10 倍经过验证的产出（10x validated production）”。所谓验证，是指在三件事上做到位：核实工作成果是对的、判断它值不值得发布，以及在不值得的时候果断砍掉它。（本文也参考了同事 Felix Rieseberg 的文章：[《如何更有野心：人类与模型协作教程》](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/)）"
      },

      { type: "h2", id: "limiting-factor", text: "通常情况下，限制因素就是你自己" },
      {
        type: "p",
        text: "有一种模式我已经见过几十次了。有人让 Agent 去做一件很小、无害、边界清晰的任务。Agent 完成得不错，于是他们心情很好，又让它去做另一件同样小而无害的任务。六个月后，他们这样评价这个 Agent：“挺适合干点小活的。”你的 Agent 之所以“只适合干小活”，只是因为你从来就只让它干过小活。"
      },
      {
        type: "p",
        text: "我们常常因为派发的任务不够有野心，而亲手束缚了自己的 Agent。我们交给 Agent 的任务，就是我们能够发现它能力上限的天花板。如果我们永远只让它做小事，我们就永远不会发现它有能力构建更具野心的功能或完整产品。而只要我们不去试着发现那种能力，它看起来就仿佛根本不存在。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-02-ceiling.png",
        alt: "我们交给 Agent 的任务就是发现其能力上限的天花板",
        caption: "原图 2 · 我们交给 Agent 的任务，就是我们能发现其能力上限的天花板（“只适合干小活” vs “超级智能版本”）。"
      },
      {
        type: "p",
        text: "不妨假装你的 Agent 是一个超级智能。你内心信不信这件事并不重要，直接去跑那个“超级智能版本”的任务。只要你假设它们拥有超级智能（不管你真信还是假信），它们完成的结果往往都会让你大吃一惊。"
      },
      {
        type: "p",
        text: "另一件需要注意的事，是模型自己的估算。模型是从人类那里学到“工作是什么样”的，所以很多时候它们只是在复述人类记忆里“做某件事通常需要多长时间”。同样的继承习惯，也会让模型在对任务范围的评估上显得过分谦虚。有时这确实是明智之举，但很多时候，这只是它模仿了那些写下训练语料的谨慎人类的条件反射。你应该把模型往更远处推，甚至超过它们自己建议能做到的程度。因此，这里有两套估算需要突破——你自己的，以及模型自己的。把更大的目标、明确的护栏（guardrails）以及清晰的完成定义（definition of done）交给 Agent。不要替它写死每一步的脚本，而是让一套经过深思熟虑的验收检查来帮助做判断。"
      },

      { type: "h2", id: "slop-scales", text: "垃圾（Slop）同样会规模化" },
      {
        type: "p",
        text: "这个话题有一种令人尴尬的对称性：任何能降低“把事情做对的成本”的因素，同时也在降低“把事情做错的成本”——实际上，后者降得还要更狠，因为根本没有人在做验证。现在到处都是证据：制造垃圾内容的成本，已经比两年前便宜了 1000 倍。"
      },
      {
        type: "quote",
        text: "野心设定了你要追逐的目标，而验证则帮助 Agent 知道自己离达成目标有多近。"
      },
      {
        type: "p",
        text: "事实上，我们在历史上早就见过这一幕。印刷术发明后短短几十年，印书就变得很便宜；但几乎在同样短的时间里，印制“一本正经的胡说八道”也变得同样便宜。而之后，人类又花了整整一两个世纪，才建立起筛选和验证好书的基础设施（编辑、值得信赖的出版社，最终发展出同行评审的科学出版物）——瓶颈从生产彻底转移到了验证。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-03-press.jpg",
        alt: "印刷术到验证体系的时间线",
        caption: "原图 3 · 印刷术出现几十年后，印书就变得廉价；但建立验证好书的体系，又多花了几个世纪。"
      },
      {
        type: "p",
        text: "对于产品团队来说，验证远不止“测试跑通了”这么简单："
      },
      {
        type: "table",
        headers: ["层级", "具体表现"],
        rows: [
          ["自动拦截（Automated rejection）", "单元测试、Evals 评估、类型系统、视觉回归对比（visual diffs）、性能预算"],
          ["安全暴露（Safe exposure）", "预览环境、功能开关（feature flags）、分阶段灰度发布、一键熔断开关（kill switch）"],
          ["真实信号（Real signal）", "你真正信任的遥测监控（telemetry）、直达真实用户的极短反馈闭环"],
          ["事先写下来的规格（A spec written down first）", "在动手构建任何东西之前，先就什么叫“好”达成书面共识（这也是团队最常跳过的一环）"]
        ]
      },
      {
        type: "p",
        text: "我听到的许多关于“AI 只会产出垃圾”的抱怨，其实来自那些根本没有为“什么是好”定下规格标准的组织——于是没有任何东西可以拿来核验结果，模型只能靠猜。"
      },
      {
        type: "p",
        text: "如果一个 Agent 帮你的产品写了五十个看起来像模像样的功能，这周五你能真正发到生产环境、并且坦然说出“这就是我的产品，我为它背书”的有几个？绝不是五十个。那个数字，才是你真正的速度。"
      },

      { type: "h2", id: "the-ladder", text: "阶梯：2x、5x、10x、100x" },
      {
        type: "p",
        text: "每当有人问我怎么才能更有野心时，我都会让对方选一个倍数。不是作为一句生产力宣言，而是作为一个问题：如果把这件事做出来的成本便宜 2 倍、5 倍、10 倍或 100 倍，我会怎么做？用倍数思考的妙处在于，它们各自会在完全不同的地方撞上瓶颈。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-04-ladder.jpg",
        alt: "2x、5x、10x、100x 每一层最先断裂的瓶颈",
        caption: "原图 4 · 每一个倍数台阶上最先断裂的瓶颈：2x 卡在工具、5x 卡在流程、10x 卡在验证、100x 卡在决策。"
      },
      {
        type: "p",
        text: "光靠把 2x 的做法加倍用力，你到不了 5x。你必须改变某个东西。而那个必须被改变的东西，正是真正瓶颈所在位置的信号。"
      },
      {
        type: "table",
        headers: ["倍数", "你真正在做什么", "必须改变什么", "瓶颈转移到了哪里", "该问自己的问题"],
        rows: [
          ["2x", "做同样的事，只是更快。Agent 替你完成你原本要亲手做的工作。", "你的工具", "从敲代码 → 审代码（Review）", "“哪些事我可以委派出去？”"],
          ["5x", "用不同的方式做事。多条工作流并行推进，不再等待交接。", "你的流程", "从审代码 → 统筹协调", "“我现在到底在等什么？”"],
          ["10x", "开始做不一样的事。一次推接下来的十个功能而不是三个；几周跑完一个季度的路线图。", "你的验证体系", "从统筹协调 → 检查核验", "“如果开发成本降到十分之一，我们会做什么？”"],
          ["100x", "提出不一样的问题。跑二十场实验代替一场争论；做那个你原本拿不准的产品；甚至打造下一个产品。", "你的决策方式", "从检查核验 → 判断力与品味", "“如果尝试几乎免费，我们会试什么？”"]
        ]
      },
      {
        type: "p",
        text: "上面这张表里的“瓶颈转移”一列，其实就是未来几年软件工程的演进图谱。其中有两行与 Felix 的框架不谋而合：2x（把同样的事做得更快）对应他说的“速度（Speed）”，而 100x（提出不一样的问题）则接近他说的“射程（Range）”。"
      },
      {
        type: "quote",
        text: "每多加一个零，就有一个新的瓶颈等着你去猎杀。野心，就是主动寻找下一个瓶颈的习惯。"
      },
      {
        type: "p",
        text: "从上面这张表中，有几点值得格外留意："
      },
      {
        type: "ul",
        items: [
          "我交流过的大多数人其实处在 2x，但他们以为自己在 10x。我这么说并不是批评。2x 非常真实也很重要，而且每个人都是从这里起步的。但如果一个团队明明在 2x 却以为自己在 10x，他们就永远不会去搭建 10x 所必需的验证体系，最后只能得出“AI 只会产出垃圾”的结论。",
          "从“你能检查得住的最难版本”开始。台阶可以跳过，但验证检查绝对不能跳过。一个直接跳去做二十场实验、却没有协调机制的团队，会被协作问题生吞活剥；一个直接冲向 10x、却没有自动化验证的团队，会被 Review 积压生吞活剥。",
          "最上面两行属于产品世界。2x 和 5x 只是多了一双更快的手。到了 10x，计划变了。到了 100x，公司本身都变了。这是产品问题，而不只是工程问题。"
        ]
      },

      { type: "h2", id: "why-not-tomorrow", text: "为什么不能是明天？" },
      {
        type: "p",
        text: "当人们谈起“做点有野心的事”时，通常会把它翻译成一个“体面的折扣”：“用上 AI，我们可以用 30 天做完，而不是 90 天。”大家都点头赞同。听起来很有野心，但它本质上仍然只是沿用“人类手动写代码”那套思路拿到的 3 倍提速，没有人追问过一句：为什么不能在三天内完成？"
      },
      {
        type: "p",
        text: "估算，本质上是对过去的回忆。你这辈子听过的所有关于“一件事要花多久”的说法，本质上都是一连串基于“以前做类似的事花了几个 Sprint”的故事，而那些 Sprint 又是基于人类敲键盘的速度算出来的。当实现成本暴跌时，你的估算直觉不会自动更新；它只会被打个折。"
      },
      {
        type: "p",
        text: "这里有一个你可以用在任何单个估算上的练习：把当前估算直接除以 30——三个月变成三天，三周变成明天。不要对这个时间做承诺，而是问自己：“要想在（那一天）之前把这件事做成，必须满足哪些条件？”把所有答案写下来，你会注意到它们全都落进三类里："
      },
      {
        type: "table",
        headers: ["类别", "听起来像什么", "该如何处理"],
        rows: [
          ["真实约束（Real constraints）", "“法务必须审核。”“数据迁移跑完就需要 40 小时。”“企业客户需要提前两周通知。”", "这才是你真正的计划。今天就并行启动这些事，不要等任何代码写完。"],
          ["历史惯性约束（Inherited constraints）", "“我们一直要先做设计评审。”“QA 需要一周。”“这差不多是一个 Sprint 的工作量。”“Agent 说这需要一周。”", "逐条质疑。其中许多都是按人类速度定下的规矩，问清楚就会悄悄消失。"],
          ["验证约束（Verification constraints）", "“我们没法确定它是不是真的能用。”“一天产出这么多，没人 Review 得过来。”", "往这里重仓投入。这才是决定你能跑多快的真正天花板。"]
        ]
      },
      {
        type: "p",
        text: "举一个非常枯燥的例子：为了支持企业客户而接入 SSO 单点登录。这个项目原本被排了一整个季度。除以 30 之后马上就能看清楚，开发本身根本不是约束——Agent 一天之内就能用测试 IdP 跑通一个可用的集成。真正的约束是安全评审，以及和企业客户 IT 管理员的协调配合。你今天就可以启动这些事。而那些想当然的约束，是一套两轮设计文档评审流程——它原本是为“根本做不出原型”的功能设计的。真正缺失的验证，则是针对真实 IdP 沙盒环境的自动化测试。最后它也许需要两周而不是三天，但绝不需要一个季度，而且现在你清清楚楚地知道原因。"
      },
      {
        type: "p",
        text: "帝国大厦的建造只花了大约十三个月。事实上，它的钢结构骨架是以每周好几层的速度往上搭的。这并不是因为某种超人般的工程壮举，而是因为整个项目从头到尾就是为速度而设计的：材料被精确排程，在需要的那一刻准时运抵工地；构件提前切割妥当，便于快速组装；各道工序严密协调，让工人彼此不用干等。速度是计划的属性，而不是人的属性。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-05-empire-state.png",
        alt: "帝国大厦建造速度与材料排程示意图",
        caption: "原图 5 · 帝国大厦建了大约十三个月，钢材总是在需要的那一刻准时运抵工地，每周搭起好几层。"
      },
      {
        type: "p",
        text: "补充几条提醒。第一，别把这当成承诺，把它当成一次实验。在低调不张扬的情况下私下试试那个“明天交付”的版本。哪怕什么都没发成，它至少也能向你揭示，原本那三周的工作量到底耗在了哪里——这已经比绝大多数估算能给你的信息多得多了。第二，请记住速度之所以重要，是因为它所代表的含义：如果你能用一天而不是一个月上线，你换来的就是一个月的真实用户反馈，而不是一个月闭门造车的揣测。"
      },
      {
        type: "quote",
        text: "速度本身不是目的。它让你更早拿到证据，从而更早决定该保留什么、该砍掉什么。"
      },

      { type: "h2", id: "ambition-1-backlog", text: "产品野心 1：清空你早已达成共识的 Backlog" },
      {
        type: "p",
        text: "所有产品团队都有一份 Backlog。Backlog 是一张已经写过规格、做过估算、并且达成共识的优先级清单。换句话说，你的 Backlog 是一张“你早就决定值得做、却一直没做”的清单。过去没做是因为产能问题，而现在产能已经变了。"
      },
      {
        type: "p",
        text: "与其再问“接下来我们挑哪三个做？”，不如问一个更有野心的问题：“要想在一个月内把 Backlog 排名前五十的项目全发上线，会需要什么？”只要你认真思考这个问题，马上就会看到挡在下个月这五十件事面前的真正障碍：五十次代码评审、含糊不清的需求规格（比如“优化新手引导”）、彼此冲突的需求、以及消化不了五十次改动的客户——这其中没有一条是“把代码写出来”。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-06-backlog-matrix.png",
        alt: "按风险高低和验证难易划分 Backlog 的四象限",
        caption: "原图 6 · 按风险高低与验证难易程度，把 Backlog 分成“批量推进 / 小范围观察 / 审查证据 / 投入人类时间”四个象限。"
      },
      {
        type: "p",
        text: "试着在优先级之外，同时也按风险和验证难度来整理你的 Backlog："
      },
      {
        type: "table",
        headers: ["风险 \\ 验证难度", "容易验证（Easy to verify）", "难以验证（Hard to verify）"],
        rows: [
          ["低风险（Low risk）", "批量处理。体验小毛刺（papercuts）、文案修改、无障碍问题、小幅性能优化。交给 Agent 构建，用自动检查把关，藏在功能开关后发布。不开会。", "小范围发布给一部分用户，观察效果，决定保留还是回滚。"],
          ["高风险（High risk）", "交给 Agent 构建，然后由你亲自审查证据（测试结果、影子运行、核心指标）。", "真正的核心产品工作：定价、核心用户体验，以及任何用户托付给你的关键信任点。把你作为人的时间花在这里。"]
        ]
      },
      {
        type: "p",
        text: "Backlog 里有极其庞大的比例都落在左上角。团队往往好几年都不碰它们，因为每一条都显得太小，不好意思在迭代规划会上提出来。许多公司试图靠一年一度的“集中修复周（fixit week）”来补债。但有了 Agent 加上完善的验证机制，你完全可以把这件事变成每晚自动进行的习惯。重点并不在于为了发而发五十个改动，而在于让靠谱的验证去扛走那四十五件常规事务，把你的判断力完整留给最需要它的那五件事。"
      },

      { type: "h2", id: "ambition-2-experiments", text: "产品野心 2：实验 20 次，而不是争论 1 次" },
      {
        type: "p",
        text: "我们都经历过这样的场面：开会讨论新版新手引导体验，摆在桌上有三个想法。设计师画了两套线框图，一位资深领导对第三个想法深信不疑。三周里开了四场会，最后拍板上线三个方案中的一个。接下来的一个迭代用来把它开发出来，而另外两个想法到底会不会更好，我们永远无从得知。"
      },
      {
        type: "p",
        text: "在做出一个方案变体就要耗掉整个迭代的年代，这种做法是合理的。但在只需要一个下午就能做出来的今天，这就说不通了。当构建时间小于开会时间时，就别开会了。"
      },
      {
        type: "p",
        text: "知道这个事实会让人有点尴尬，但曾在亚马逊和微软负责个性化实验的 Ronny Kohavi 说过：亚马逊测试过的改动中，超过一半都没能撬动它们原本想撬动的指标——而且这些都已经是经过优先级筛选才立项的改动。[Booking.com](https://booking.com/) 把这种谦卑深深植入了他们的产品文化。据他们的工程师描述，在任意时刻，他们线上都同时跑着超过一千个实验。"
      },
      {
        type: "p",
        text: "但我们并不都是 [Booking.com](https://booking.com/)。在过去，这已经是一个足够充分的理由。但如今既然开发耗时不再是瓶颈，唯一站得住脚的反驳只剩下“可我们大概率没有足够流量来同时跑二十个不同的 A/B 测试”。这确实是真的。那就别全上 A/B 测试，而是用漏斗来测，在每一层用更便宜的测试手段："
      },
      {
        type: "ul",
        items: [
          "做出十个真实原型，而不是静态线框图。它们应该是真代码，有可操作的界面、真实的后端交互，跑在沙盒环境里。",
          "自己内部试用（Dogfood）这十个原型一整天。十有八九你会当场砍掉其中五个，而且砍掉的理由往往是看线框图时根本想不到的。",
          "对剩下的每个方案找五位真实用户做测试。Jakob Nielsen 那句经典智慧——测五个用户就能发现绝大多数可用性问题——今天依然成立，尽管他本人一直更强调低成本迭代，而不是死盯“五”这个数字。",
          "对最后留下的两三个方案用假门测试（fake-door）或小群组测试，追踪早期指标。",
          "把最终胜出的那一个方案，拿你现有的流量和当前线上版本做正式 A/B 测试。"
        ]
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-07-funnel.png",
        alt: "10 个原型到 1 个 A/B 测试的实验漏斗",
        caption: "原图 7 · 实验漏斗（10 个真实原型 → 内部试用剩 5 个 → 小样本 2–3 个 → 正式 A/B 测试 1 个）：绝大多数想法都在顶部被淘汰。"
      },
      {
        type: "p",
        text: "绝大多数想法都会在漏斗顶部——内部试用和五人用户测试阶段——被筛掉。你不再只是一个写规格说明书的人。你现在设计的是整套测试漏斗，设定门槛和成功标准。原型本身就是你的规格，实验学习日志成了你的 PRD。"
      },

      { type: "h2", id: "ambition-3-unknowns", text: "产品野心 3：把你还不确定的东西做出来" },
      {
        type: "p",
        text: "产品团队的规划文档里，往往躺着一张“未来也许会做的功能”清单：我们应该开放公共 API 吗？我们应该做移动 App 吗？三个竞争对手都做了 Slack 集成，所以我们也该做吗？"
      },
      {
        type: "p",
        text: "它们在规划文档里一躺就是好几个月甚至好几年。过去，探索求证的成本几乎等同于长期承诺的成本。所以我们只能靠争论和类比来做决策：“竞品 X 有这个，所以我们也该做。”靠类比，而不是靠数据——仿佛竞品是在替你的用户全押注一样。但现在，探索求证的成本几乎为零。直接做出一个像样的假设版本、挂上开关、拿给当初提过需求的用户用，一周之后你就知道答案了。"
      },
      {
        type: "p",
        text: "构建便宜，意味着求证便宜。现在来说真正的反论——以及反论的反论：构建便宜，并不意味着维护便宜。你每多建一个功能，都在同时增加客服工单量、文档维护、边界情况、安全暴露面，以及又一件用户会视而不见的东西。很少有产品是因为“造价太贵”而失败，但因“维护太贵”而垮掉的产品比比皆是。这意味着，任何只要“便宜就全做出来”的组织，很快就会留下一堆功能、一团混乱，和一个谁也看不懂的产品。"
      },
      {
        type: "quote",
        text: "代码很便宜，但承诺并不便宜。"
      },
      {
        type: "p",
        text: "下面这条路径，把“为学习而构建”与“为长期维护而构建”清清楚楚地区分开来："
      },
      {
        type: "ul",
        items: [
          "把指标写在前面：“如果 30 天后，当初提出需求的客户中有 15% 每周活跃使用它，我们就保留它。”把指标写进文档、标上日期，必须在上线之前定好。",
          "给它定一个处决日期（kill date）：“如果在 [某日期] 之前我们没有决定保留它，它就会被砍掉。”而且默认结果就是被砍掉。如果你提前为撤退做好了设计，砍掉它也会很便宜。",
          "最小化爆炸半径：做好标记、放进实验群组、明确标注“实验性（experimental）”，把预期摊在明面上。",
          "公开庆祝果断砍项目：Astro Teller 的 X 实验室以激励员工尽早亲手砍掉自己的想法而闻名，这与大多数公司私下里对砍项目皱眉头的常态正好相反。如果砍掉一个实验会对职业发展造成负面影响，那就不会有任何人愿意真正去做实验。"
        ]
      },

      { type: "h2", id: "ambition-4-next-business", text: "产品野心 4：下一个产品，下一门生意" },
      {
        type: "p",
        text: "1985 年，英特尔陷入了深渊。他们起家的核心业务——存储芯片市场——正在沦为大宗商品，跌入无利可图的死亡螺旋。于是 Andy Grove 问了 Gordon Moore 那个如今已成为管理学传奇的问题：“如果我们被解雇了，董事会请来一位新 CEO，你觉得他会做什么？”Moore 毫不犹豫地回答：“他会退出存储芯片业务。”Grove 接着大致说了这么一句话：“那我们为什么不现在就从办公桌前站起来，走出这间屋子，再走回来，自己把这件事干了？”"
      },
      {
        type: "p",
        text: "英特尔正是这样转型成为了一家微处理器公司。这就是 100x 级别的问题：如果一支全新团队今天进入你的市场，他们会造什么？不是再多加一个功能，而是如果今天从头开始，会造出一个怎样的新产品？"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-08-walk-out.png",
        alt: "走出房间再走回来：100x 灵魂拷问",
        caption: "原图 8 · 走出房间，再走回来，然后问自己：一支全新团队今天会造出什么？"
      },
      {
        type: "p",
        text: "去看看你们内部那些偷偷其实是产品的工具（Slack 最初是一家失败游戏工作室的内部聊天工具，Basecamp 最初是一家网页设计公司的项目管理工具），也去看看你的客户正在围绕你的产品搭起哪些变通土办法：每周一手动导出的 CSV、缠在一起的 Zapier 自动化，或是实习生在你的产品和另一个系统之间手动搬运数据。每一个变通的土办法，都是某个客户真正急需、但只做到一半的产品。"
      },
      {
        type: "p",
        text: "再看看那家可能会把你淘汰出局的创业公司。想象一下，如果今天你是一家创业公司，你会怎样推介那家能把你现在公司干掉的产品？想象那家创业公司只有一支很小的团队，并且把 AI Agent 原生构建在了核心之中。现在再想象一下，那家创业公司的早期原型会长什么样——不是一份战略演示文稿，而是由一两位工程师花几周写出来的一段真代码。拿它和你们现有的产品正面交锋，看看你能学到什么。如果你发现别人确实能做出一个更好的产品，那将会是你今年学到的最重要的一件事。自己先发现这件事，远比眼睁睁看着别家发新品发布会好得多。在别人替代你之前，先造出那家会替代你的公司。"
      },
      {
        type: "p",
        text: "显然，你也不能在这里自我陶醉。那些昂贵的部分依然很难做：分发渠道、建立信任、销售、客户支持，以及围绕“什么不该做”的成千上万次判断。“把产品造出来”从来就不是唯一困难的事，只不过现在它占的比重小得多了。现在，你不需要先去融资或者专门拉起一个事业部，才能探索一个新点子到底值不值得投入那些昂贵的部分。"
      },

      { type: "h2", id: "what-stops-you", text: "在 10x 和 100x 阶段，真正拦住你的是什么" },
      {
        type: "p",
        text: "随着构建变得越来越便宜，约束会转移到三件事上：验证工作成果、决定什么值得发布，以及砍掉不值得留下的东西。Agent 在这三件事上都能帮上忙，但最终的判断权依然属于人类。这就回到了我们开头提到的工厂车间：把电动机转起来，却不改造车间布局，下面就是你会一头撞上的几堵墙："
      },
      {
        type: "table",
        headers: ["约束", "为什么 Agent 解决不了它", "该如何应对"],
        rows: [
          ["客户注意力", "用户能够消化的信息是有限的。十倍多的功能并不等于十倍的价值，往往反而价值更低。", "以连贯一致的版本节奏发布，而不是永不停歇地往外倒东西。用 Agent 去打磨和做减法，而不只是拼命生产。"],
          ["决策节奏", "如果你的组织还是按季度拍板，开发变快只会意味着更多已经做完的工作堆积在审批队列里干等。", "把决策权下沉到离一线工作更近的地方。提前约定淘汰标准，让实验结果直接做决定。"],
          ["公司其他部门", "工程团队跑在 10x，但客服、文档、销售和法务还在 1x，这只是把瓶颈往流水线后面推了一步。", "把这些职能一起带上。让 Agent 随着功能开发同步起草文档、客服话术与内部赋能材料。"],
          ["改动冲突（Collisions）", "二十条并行工作流同时改在同一块产品表面上，彼此一定会互相踩脚。", "明确模块归属和接口边界。持续不断地跑集成检查，不要等到最后才做集成。"],
          ["品味（Taste）", "“知道什么不该做”并不会变得更简单，反而变得空前值钱。", "把省下来的时间，花在只有人类才能做出的关键判断与决策上。"]
        ]
      },
      {
        type: "p",
        text: "精益制造里有一个绝妙的词来形容第二行，叫“库存（inventory）”——那些已经做好、却还没有交付出去的东西。把它们堆在那里动弹不得，直到过期作废，绝对不是什么好事。许多走上这条路的团队很快就会发现，自己其实正在经营一座仓库。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-09-inventory.png",
        alt: "已做完但未发布的工作就是库存",
        caption: "原图 9 · 已经做完、但尚未交付给用户的工作，就是积压库存（Inventory）。"
      },
      {
        type: "p",
        text: "上面表格里我思考最多的是最后一行。过去开发很昂贵，“稀缺”替我们完成了大量的决策工作——我们没把所有想法都做出来，显得顺理成章。现在我们再也不能指望稀缺来替我们把关了。我们需要新的方式来倒逼纪律，而这些方式全都根植于拥有判断力、且有胆量行使这种判断力的人类。"
      },
      {
        type: "quote",
        text: "那些你选择不去做的东西，共同定义了你的产品。"
      },

      { type: "h2", id: "earning-each-zero", text: "挣来每一个零" },
      {
        type: "table",
        headers: ["下一个台阶", "前置条件", "你已经站稳的标志"],
        rows: [
          ["2x", "你能写出定义清晰的任务、在本地测试，并审阅 Diff。", "对于定义明确、简单的任务，你信任 Agent 交出来的 Diff。"],
          ["5x", "每个 Agent 分支都跑 CI、每次改动都有预览环境、小 PR、多套并行环境，且基于证据（测试输出、截图、数据）而非逐行读代码做 Review。", "你能从容地同时构建三到五件事，而且事后几乎没有改动需要回滚。"],
          ["10x", "自动化评估与护栏（evals、视觉回归、性能预算、契约测试）、功能开关与分阶段灰度发布，以及成文的产品质量成功标准。", "绝大多数改动无需任何人逐行审阅就能合并，而且你的回滚率没有上升。"],
          ["100x", "成体系的实验流程（开关、人群分桶、可信指标、提前定好的阈值与处决日期）、周级而非季级决策，以及把砍掉未达标功能变成日常惯例。", "实验触达预设阈值，没有人再围绕结果争论不休。"]
        ]
      },
      {
        type: "p",
        text: "为每一类约束追踪一个核心信号：用**回滚率（revert rate）**来衡量验证，用**从拿到证据到做出决策的耗时**来衡量决策，用**未达标实验按期被砍掉的比例**来衡量止损。"
      },
      {
        type: "quote",
        text: "回滚率（Revert rate）就是你的“垃圾浓度表（slop meter）”，第一时间盯住它。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-10-revert-rate.jpg",
        alt: "2x 到 100x 不同倍数下的回滚率变化曲线",
        caption: "原图 10 · 一次只加一个零，并紧盯回滚率（Revert Rate）：跳过验证检查会让回滚率陡增，补齐验证则保持平稳。"
      },
      {
        type: "p",
        text: "如果你在往后多加一个零的时候，发现回滚率开始爬升，立刻退回上一个台阶，把你跳过的检查补齐。你增加零的速度，只能快到你的验证检查能够跟上的程度。"
      },

      { type: "h2", id: "impossible-list", text: "维护一份“不可能清单”（IMPOSSIBLE.md）" },
      {
        type: "p",
        text: "在你的代码仓库里维护一份 `IMPOSSIBLE.md`：记录你的 Agent 尝试过却失败了的事情，连同当时的任务、提示词、上下文以及没通过的那项检查一起写进去。当有人问你“但 AI 真的能实现这种飞跃吗？”的时候，你能拿出的最好回答，就是你的“不可能清单”，以及这份清单随着时间推移是如何演变的。模型每隔几个月就在变化。如果有人今天信誓旦旦地说“这个 Agent 绝对做不到 X”，很可能三个月后他就是错的。下一次当你重新跑这份不可能清单时，试着给出更好的输入和更好的检查——因为很多所谓“不可能”的事，其实只是当初没有把要求说清楚。"
      },
      {
        type: "p",
        text: "你的不可能清单会把两套估算——你自己的和模型自己的——一并放到真实结果面前检验。随着模型和你的验证检查不断进步，定期重跑这份清单，让你的野心随着真实结果水涨船高。"
      },
      {
        type: "p",
        text: "下面是我自己会用来推动一份产品计划升级的提示词（附完整中文译文与英文原文，均可直接复制）："
      },
      {
        type: "prompt",
        label: "实战提示词 · 中文完整译文",
        text: "这是我们下个季度的路线图：[roadmap]。这是我们排好优先级的 Backlog：[backlog]。\n\n请认真假设：现在构建功能的成本便宜了 10 倍，但我们仍然只有相同的评审人力、相同的用户注意力以及相同的决策流程。请严肃对待这个前提：你会如何重写这份路线图？有哪些目前不在表上、但我们可以尝试的事？把每一项估算除以 30。要按这个日期达成，必须满足哪些前提？请按“真实约束、历史惯性约束、验证缺口”三类归类。我们正在开会争论的决策里，有哪些其实应该改用测试来验证？最便宜的测试方案是什么？请附上成功标准和处决日期（kill dates）。要按这个节奏安全发布，我们需要什么？我们应该停止做什么？请不要为了迎合我们当前的节奏而把答案打折扣。\n\n如果你是一家今天刚成立、手握最新 AI 工具、瞄准我们产品客户的两人创业公司，你会从哪里起步？你会刻意不做什么？我们的用户今天被迫忍受的哪些东西是你会直接干掉的？其中哪些是我们自己两周就能做出来的，又是什么在拦着我们？"
      },
      {
        type: "prompt",
        label: "原版英文提示词（Original Prompt）",
        text: "Here's our roadmap for next quarter: [roadmap]. Here's our prioritized backlog: [backlog].\n\nAssume it's now 10x cheaper to build things, but we have the same review capacity, the same amount of user attention and the same decision-making process. Taking that seriously, how would you rewrite the roadmap? What could we try that isn't on it? Divide each estimate by 30. What would have to be true to hit that, sorted into real constraints, inherited constraints and verification gaps? Which decisions are we debating that we should test instead, and what's the cheapest test, with success criteria and kill dates? What would we need to ship safely at this pace? What should we stop doing? Don't water the answer down to fit our current pace.\n\nIf you were a two-person startup starting today with the latest AI tools, going after our product's customers, where would you start, what would you deliberately not build, and what do our users put up with today that you'd get rid of? Which of those could we build ourselves in two weeks, and what would stop us?"
      },

      { type: "h2", id: "move-the-machines", text: "去挪动车间里的机器" },
      {
        type: "p",
        text: "尽快挑一个项目——最好是那个你一直拖着、因为它看起来太庞大的项目。把原本的估算除以一个类似 30 的数字。然后问自己：要想在那个日期之前达成，必须满足什么条件？把挡在路上的所有东西写下来。"
      },
      {
        type: "p",
        text: "今天就着手处理这些阻力。其中一部分之所以存在，仅仅是因为过去开发太慢。试着在不走那些步骤的情况下推进这个项目。剩下的部分，则是你还没有搭建起来的检查机制——先把这些检查建起来。然后，把目标、护栏、清晰的完成定义，以及一套检验成果的方法交给 Agent。看看它能走到哪一步。"
      },
      {
        type: "p",
        text: "如果跑通了，就去试一个更大的！如果没跑通，就弄清楚原因。"
      },
      {
        type: "p",
        text: "也许是目标太模糊，也许是检查缺失，或者确实是模型目前还做不到。能修的部分立刻修掉，剩下的写进 `IMPOSSIBLE.md`，等下一代模型发布时再试一次。盯紧你的回滚率、做决策花了多长时间，以及你是否按期砍掉了该砍的东西。一旦回滚率开始上升，先补齐检查，再去加下一个零。"
      },
      {
        type: "p",
        text: "电动机帮了工厂大忙，但许多工厂最初依然沿用围绕旧传动轴搭建的布局。为了从电动机身上榨出更多价值，他们必须亲手挪动车间里的机器。"
      },
      {
        type: "p",
        text: "你现在的计划，大概率是在“构建非常昂贵”的时代制定的。在你让 Agent 帮你更快执行它之前，先问一句：如果放到今天，你还会制定同一份计划吗？如果不会，就从那里开始。"
      },
      {
        type: "p",
        text: "我也知道，我是站在一家 AI 实验室的视角写下这篇文章的，而大多数人都得精打细算自己的 Token 预算。我并不是建议你去疯狂烧掉这些预算。只要从你现有的计划里挑出一个最有野心、最能让你看清 Agent 真正实力的任务，就从那一个开始。"
      },
      {
        type: "image",
        src: "./assets/articles/addy-ambition-agent-bottleneck/img-11-human-badge.png",
        alt: "Pangram 纯人类撰写检测徽章（Human 99% / AI 1%）",
        caption: "原图 11 · 原文末尾附带的 Pangram 检测徽章：纯人类撰写（Human 99% / AI 1%）。"
      },
      {
        type: "note_box",
        text: "收录说明：本页为 Addy Osmani《Your Ambition is your Agent's Bottleneck.》逐段完整中文译文，完整保留全部 12 张作者原版封面、手绘概念图与徽章，以及全部 6 张中文化结构表格与中英双版提示词（点击任意图片可放大查看）。"
      }
    ]
  },

  "beamnxw-astra-dev-team": {
    originalTitle: "GPT-6.3 Astra Agent Engineering: Build Your Own AI Development Team (Full Course)",
    author: "beamnxw (@beamnxw)",
    publishedAt: "2026-12-15 07:30",
    readingTime: "全文完整译文 · 约 7 分钟阅读",
    sourceUrl: "https://x.com/beamnxw/status/2132619201038680210",
    blocks: [
      {
        type: "cover",
        image: "./assets/articles/beamnxw-astra-dev-team/cover.jpg",
        title: "GPT-6.3 Astra Agent 工程实战：搭建你自己的 AI 研发团队（完整教程）",
        subtitle: "9 步实战指南 · 7 文件团队架构 · 4 角色分工 · 3 车道配额路由 · 24 小时 Persistent 过夜冲刺"
      },
      {
        type: "quote",
        text: "原帖导语（@beamnxw）：GPT-6.3 Astra 直接把独立开发者变成了整支研发团队。求你把这篇文章直接粘贴进 Codex，看着它自动帮你把整套系统搭起来……"
      },
      {
        type: "p",
        text: "**12 月 11 日，OpenAI 发布了 GPT-6.3 Astra，用 AI 构建软件的工作流瞬间换进了完全不同的档位。**"
      },
      {
        type: "p",
        text: "OpenAI 甚至直接用这个模型制作了它自己的发布宣传片，把付费套餐的使用额度直接翻了三倍，并带来了 1,050,000 Token 上下文窗口、原生音频与视频审查能力，以及 Codex 内部最长可跑 24 小时的 Persistent（持久）模式。"
      },
      {
        type: "tweet_quote",
        author: "OpenAI (@OpenAI)",
        date: "12月12日",
        url: "https://x.com/OpenAI/status/2131466959531442389",
        text: "GPT-6.3 Astra 能够端到端构建出此前没有任何模型能做到的作品——包括这支发布视频本身。\n它在编程、视觉设计与专业工作领域都树立了新前沿，同时也是一位更好的协作伙伴。\n今天起全面推送，与同档位方案下的 GPT-6.2 Astra 相比，Plus、Pro 和 Business 用户额度提升 3 倍。"
      },
      {
        type: "p",
        text: "Sam Altman 在发布夜用一句罕见直白的话开了场：“GPT-6.3 Astra 来了！请原谅我们上一个模型。我们彻底回来了。团队这次真的干得太漂亮了。”"
      },
      {
        type: "tweet_quote",
        author: "Sam Altman (@sama)",
        date: "12月12日",
        url: "https://x.com/sama/status/2131470192236515461",
        text: "GPT-6.3 Astra 来了！\n请原谅我们上一个模型。我们彻底回来了。团队这次真的太猛了。\n它甚至自己做出了自己的发布宣传片，我太喜欢了。"
      },
      {
        type: "p",
        text: "90% 的人现在依然在打开空白对话框、把以前老模型的旧规则粘进去，然后二十分钟就把整周额度烧光。"
      },
      {
        type: "p",
        text: "但只要把 Codex 正确接好线，GPT-6.3 Astra 就能直接在你的代码仓库里运转起一支分工明确的 **4 角色研发团队**：负责拆解里程碑的 **Architect（架构师）**、交付干净 Diff 的 **Builder（构建者）**、在真实 Chromium 浏览器里检查桌面端和移动端截图的 **UI Reviewer（UI 审查员）**，以及在交付前把住每一道测试门禁的 **QA Verifier（QA 验收员）**。"
      },
      {
        type: "p",
        text: "你今晚花 15 分钟就能搭好整套 7 文件目录结构，在睡觉前启动你的第一次过夜冲刺。"
      },
      {
        type: "p",
        text: "在开始之前，如果想看完整视频演示和每周 Agent 工程实战手册，可以关注作者："
      },
      {
        type: "ul",
        items: [
          "YouTube：[https://www.youtube.com/@beamnxw](https://www.youtube.com/@beamnxw)",
          "Substack：[https://substack.com/@beamnxw](https://substack.com/@beamnxw)"
        ]
      },
      {
        type: "p",
        text: "先收藏这篇文章，或者把链接直接粘贴进 Codex。下面是完整的 9 步教程目录："
      },
      {
        type: "ul",
        items: [
          "**Step 01**：更新 Codex，确认你真的在用 `gpt-6.3-astra`",
          "**Step 02**：搭建 3 车道模型路由，让每周额度够用一整周",
          "**Step 03**：写一份精炼的 `AGENTS.md`，嵌入 OpenAI 官方 3 条 Codex 规则",
          "**Step 04**：设计你的 4 角色 AI 研发团队架构",
          "**Step 05**：90 秒一键脚手架提示词，自动生成全部 7 个文件",
          "**Step 06**：用 Playwright MCP 与音视频能力给团队装上真正的“眼睛”",
          "**Step 07**：在 Persistent 模式（∞）中启动你的第一次过夜冲刺",
          "**Step 08**：今晚就能直接复制开跑的 3 套团队任务模板",
          "**Step 09（进阶加餐）**：通过 OpenAI Responses API 无人值守运行 24 小时团队"
        ]
      },

      { type: "h2", id: "step-01", text: "Step 01：更新工具链并切换到 GPT-6.3 Astra" },
      {
        type: "p",
        text: "在折腾任何提示词或 Skill 之前，先确认你跑的确实是新模型。旧的 ChatGPT 和 Codex 对话线程可能会一直锁定在 `gpt-6.2-astra`。"
      },
      {
        type: "p",
        text: "OpenAI Codex 负责人 Thibault Sottiaux 确认：只要更新桌面端应用或 CLI，付费套餐（Plus、Pro、Business）在发布时即享有相比之前 Astra 模型 3 倍的使用额度。"
      },
      {
        type: "tweet_quote",
        author: "Tibo (@thsottiaux)",
        date: "12月12日",
        url: "https://x.com/thsottiaux/status/2131473806346813510",
        text: "我们发布 GPT-6.3 Astra 时，为付费套餐提供了相比先前 Astra 模型 3 倍的使用额度。\n更新桌面端应用或 CLI 即可获取。同时新增 Persistent（持久）模式，GPT-6.3 Astra 会走得更深、探索更多，在你最难的任务上甚至能持续工作数天。"
      },
      {
        type: "p",
        text: "依次完成以下 4 项检查："
      },
      {
        type: "ul",
        items: [
          "**更新 Codex CLI**：执行 `npm i -g @openai/codex`（需 `0.177.1` 或更新版本）。Homebrew 或源码安装方式见 [openai/codex 仓库](https://github.com/openai/codex)。",
          "**开启全新线程**：确认模型选择器显示的是 **GPT-6.3 Astra**。",
          "**核对准确规格**：根据 [GPT-6.3 Astra 模型文档](https://developers.openai.com/api/docs/models/gpt-6.3-astra) 与 [官方发布文章](https://openai.com/index/introducing-gpt-6-3-astra/)，`gpt-6.3-astra` 拥有 **1,050,000 Token 上下文窗口**（最高 922,000 输入）、**128,000 最大输出 Token**、**2026 年 5 月 18 日**知识截止日期，以及原生音频与代理式视频输入能力。",
          "**迁移现有项目**：执行 OpenAI [迁移指南](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra) 中的官方迁移命令："
        ]
      },
      {
        type: "code",
        label: "Codex 官方迁移命令",
        text: "$openai-docs migrate this project to gpt-6.3-astra"
      },
      {
        type: "tweet_quote",
        author: "OpenAI Developers (@OpenAIDevs)",
        date: "12月12日",
        url: "https://x.com/OpenAIDevs/status/2131467777986945381",
        text: "GPT-6.3 Astra 是我们面向编程、专业工作与设计的新一代旗舰模型。\n它更擅长理解你的真实意图、遵循你的指令，并清楚地解释自己的工作。同时原生支持理解音频与视频。\nGPT-6.3 Astra 是我们迄今为止最快的前沿模型，今日起在 Codex 与 API 中上线。"
      },

      { type: "h2", id: "step-02", text: "Step 02：把团队路由到 3 条车道，让每周额度够用" },
      {
        type: "p",
        text: "拿 `max` 推理力度去改小东西，很快就会把整周配额烧干。OpenAI 的 [模型选择指南（Model Selection Guide）](https://developers.openai.com/api/docs/guides/model-selection) 刚好可以映射成一套清晰的 **3 车道分工**："
      },
      {
        type: "ul",
        items: [
          "**车道 1：高频日常杂活（`gpt-6.2-sol`）**——处理代码格式化、样板脚本和小型 PR 修复。",
          "**车道 2：日常主力开发（`gpt-6.3-astra` + `medium` 力度）**——处理多文件功能开发、调试、UI 构建与代码审查。",
          "**车道 3：过夜长时冲刺（`gpt-6.3-astra Persistent ∞`）**——处理耗时数小时的迁移、大型重构与完整应用端到端构建。"
        ]
      },
      {
        type: "p",
        text: "发布周的真实用户实测已经证明了 `medium` 力度有多能打：`@shownotover` 在 $20 的 Codex 套餐上用 `medium` 力度实测 `gpt-6.3-astra`，一口气跑出 340 万 Token；`@TokenGremlin` 用 $200 Pro 套餐仅 2% 的额度，50 分钟就做出了一个可玩的 3D 游戏。"
      },
      {
        type: "tweet_quote",
        author: "shownotover (@shownotover)",
        date: "12月12日",
        url: "https://x.com/shownotover/status/2131498659296825561",
        text: "我在 $20 的 Codex 套餐上实测了 GPT-6.3 Astra，选的 medium 力度，本来以为只能用 20 分钟左右。结果拿到了：\n- 340 万 Token！\n- 只用了周限额的 3%！\n- 折合 $2 API 用量\n- 连续干了 40 分钟！\n这彻底改写游戏规则了，连续跑满 5 小时都不会烧穿 5 小时限额，而且质量达到 Fable 5.2 级别（甚至更好）。"
      },
      {
        type: "tweet_quote",
        author: "Token Gremlin (@TokenGremlin)",
        date: "12月12日",
        url: "https://x.com/TokenGremlin/status/2131546330287784256",
        text: "彻底说不出话了。GPT-6.3 Astra 花了 50 分钟、只消耗了 $200 Pro 套餐 2% 的额度，就做出了这个游戏：\n风暴中的战火欧洲城市、燃烧的车辆、体积雾、实时反射，以及带有 19 根骨骼程序化动画的丧尸潮。"
      },
      {
        type: "p",
        text: "把 `medium` 设为你的默认档位。把 `high`、`xhigh`、`max` 和 `Persistent ∞` 留给边界明确、配有自动化测试兜底的核心里程碑。"
      },

      { type: "h2", id: "step-03", text: "Step 03：用 OpenAI 官方 3 条规则写一份精炼的 AGENTS.md" },
      {
        type: "p",
        text: "如果你从旧模型时期复制了一份长达 400 行的 `AGENTS.md`，今天就给它瘦身。"
      },
      {
        type: "p",
        text: "OpenAI 工程师 Eric Lim（`@ericlim`）在发布日结合 [提示词最佳实践（Prompting Best Practices）](https://developers.openai.com/api/docs/guides/latest-model#prompting-best-practices) 与 [《为 GPT-6 Astra 重构 Skills 与提示词》](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) 分享了 4 条建议："
      },
      {
        type: "ul",
        items: [
          "剥离旧模型时代攒下来的历史冗余指令，同时保留架构约定与安全红线。",
          "聚焦期望的结果、约束条件和验收标准，把具体实现步骤留给 Codex 自己决定。",
          "鼓励 Astra 质疑不合理的假设、深入调查报错，并在任务范围内测试替代方案。",
          "从 `medium` 力度起步，只在任务复杂度真正需要时再往上调。"
        ]
      },
      {
        type: "tweet_quote",
        author: "eric (@ericlim)",
        date: "12月12日",
        url: "https://x.com/ericlim/status/2131515954270236760",
        text: "充分榨干 6.3 Astra 实力的几条建议：\n- 重新审视你的 AGENTS.md 和现有提示词，删掉旧模型遗留的非必要指令，保留关键架构约定与安全边界。\n- 聚焦期望的结果与相关验收标准，而不是手把手替它写死每一步。"
      },
      {
        type: "p",
        text: "根据 [ChatGPT AGENTS.md 文档](https://learn.chatgpt.com/docs/agent-configuration/agents-md) 和 [agentsmd/agents.md](https://github.com/agentsmd/agents.md)，Codex 在启动时会自上而下合并指令（上限 32 KiB）：`~/.codex/AGENTS.md`（全局）→ `<repo-root>/AGENTS.md`（仓库根目录）→ 嵌套子目录 `AGENTS.md`。"
      },
      {
        type: "p",
        text: "把发布周公开的 OpenAI 官方 Codex 系统提示词中的这 3 条原话规则直接加进去："
      },
      {
        type: "tweet_quote",
        author: "Vox (@Voxyz_ai)",
        date: "12月12日",
        url: "https://x.com/Voxyz_ai/status/2131539538401255699",
        text: "强烈建议把 OpenAI 自家 Codex 系统提示词里的这 3 条规则写进你的 AGENTS.md——专门治 Agent 一被质疑就盲目认错、遇到小障碍就卡停、以及长跑中途一言不发的毛病。"
      },
      {
        type: "p",
        text: "直接把下面这份干净的 `AGENTS.md` 模板放进你的仓库根目录："
      },
      {
        type: "code",
        label: "AGENTS.md 完整模板（可直接复制到仓库根目录）",
        text: "# Project AGENTS.md\n\n## Stack & Commands\n- Package manager: pnpm (never use npm or yarn)\n- Dev server: pnpm dev\n- Lint & typecheck: pnpm lint && pnpm typecheck\n- Tests: pnpm test\n- Build: pnpm build\n\n## Team Execution Rules (OpenAI Codex Core)\n1. On pushback: When the user challenges your work, evaluate the feedback on its merits. If your reasoning still holds, defend it. If you're unsure, investigate further. If you were wrong, acknowledge the specific mistake and correct it.\n2. On blockers: If your chosen approach creates an obstacle causing you to stop or pause work, change your approach within the task scope and continue unless the user's instructions, an applicable policy, or a genuine technical dependency independently requires that condition.\n3. On long runs: During ongoing work, aim to send a brief commentary update roughly every 60 seconds. Send the update at a natural time after the step you are working on. Then carry on with the task.\n\n## Hard Boundaries\n- Never read or print .env files, API keys, or credentials.\n- Never run destructive database resets, force pushes, or external deploys without user confirmation.\n- Stay inside repo scope. If an external call fails twice, log it in PROGRESS.md and use a testable mock.\n- Leave lint, typecheck, and relevant tests green before handoff."
      },
      {
        type: "p",
        text: "（上述 3 条核心规则中文对照：1. **面对质疑**：按事实与道理评估用户反馈——若你的推导站得住脚就据理力争；若不确定就继续调查；若确实错了就明确承认具体错误并修正。2. **遇到阻碍**：若当前方案遇到障碍导致工作暂停，在任务范围内切换方案继续推进，除非用户明确要求、政策约束或真实硬技术依赖不可绕过。3. **长时运行**：持续执行期间，大约每 60 秒在完成某个自然步骤后发一条简短进度说明，然后继续手头任务。）"
      },
      {
        type: "p",
        text: "如果你想清理现有的旧 `AGENTS.md`，直接在 Codex 里运行下面这段审计提示词："
      },
      {
        type: "prompt",
        label: "现有 AGENTS.md 瘦身审计提示词（直接粘进 Codex）",
        text: "Audit AGENTS.md and .agents/skills/ against OpenAI's GPT-6.3 Astra guidance:\n- shorten skill triggers so each loads only when strictly relevant\n- remove redundant reminders to run tests or read docs before every edit\n- replace vague rules with explicit forbidden actions and exact verify commands\nPropose a minimal diff and ask before deleting any security rule."
      },

      { type: "h2", id: "step-04", text: "Step 04：设计你的 4 角色 AI 研发团队架构" },
      {
        type: "p",
        text: "把规划、写代码、UI 视觉审查和最终 QA 验收全塞进一段巨型提示词里，会把多小时长跑拖得很慢。用 Codex Skills 和 `/subagents` 把仓库拆成 **4 个职责聚焦的角色**："
      },
      {
        type: "image",
        src: "./assets/articles/beamnxw-astra-dev-team/fig-01-arch.jpg",
        alt: "Figure 01：4 角色 AI 研发团队 + 3 车道配额路由架构图",
        caption: "原图 01 · 系统架构与路由：3 车道配额路由（gpt-6.2-sol / gpt-6.3-astra medium / Persistent ∞ 24h）+ 4 角色 AI 研发团队（Architect → Builder → UI Reviewer → QA Verifier）"
      },
      {
        type: "p",
        text: "在你的项目根目录创建如下精准的 **7 文件结构**："
      },
      {
        type: "code",
        label: "7 文件项目团队目录结构",
        text: "your-project/\n  AGENTS.md\n  DONE.md\n  PROGRESS.md\n  .agents/\n    skills/\n      architect/SKILL.md\n      builder/SKILL.md\n      ui-reviewer/SKILL.md\n      qa-verifier/SKILL.md"
      },
      {
        type: "image",
        src: "./assets/articles/beamnxw-astra-dev-team/fig-02-blueprint.jpg",
        alt: "Figure 02：7 文件团队目录结构 + Codex 合并优先级 + OpenAI 3 条核心规则",
        caption: "原图 02 · 仓库蓝图与 Codex 优先级：7 文件团队目录结构 + 自上而下合并规则（上限 32 KiB）+ OpenAI 3 条核心 Codex 系统规则"
      },
      {
        type: "p",
        text: "参照 OpenAI 官方 [openai/skills 目录规范](https://github.com/openai/skills)，每个 `SKILL.md` 都只写极其精准的触发描述，让 Codex 只加载当前活跃角色的规则："
      },
      { type: "h3", text: "角色 1：架构师 Architect（`.agents/skills/architect/SKILL.md`）" },
      {
        type: "code",
        label: ".agents/skills/architect/SKILL.md",
        text: "name: architect\ndescription: Trigger when scoping a feature, refactoring modules, or writing DONE.md before code edits begin.\n\n# Architect\nRead entry points, types, and existing tests before proposing edits.\nBreak work into testable milestones and write measurable checks into DONE.md.\nDefine file ownership boundaries for Builder and list edge cases."
      },
      { type: "h3", text: "角色 2：构建者 Builder（`.agents/skills/builder/SKILL.md`）" },
      {
        type: "code",
        label: ".agents/skills/builder/SKILL.md",
        text: "name: builder\ndescription: Trigger when writing code, fixing bugs, or executing milestones defined in DONE.md.\n\n# Builder\nFollow AGENTS.md commands and Architect boundaries strictly.\nShip minimal, clean diffs and reuse existing project helpers.\nRun unit tests and typecheck per milestone; log updates to PROGRESS.md every 30m."
      },
      { type: "h3", text: "角色 3：UI 审查员 UI Reviewer（`.agents/skills/ui-reviewer/SKILL.md`）" },
      {
        type: "code",
        label: ".agents/skills/ui-reviewer/SKILL.md",
        text: "name: ui-reviewer\ndescription: Trigger after frontend edits to inspect live desktop/mobile screenshots and browser console logs.\n\n# UI Reviewer\nOpen target routes in Playwright MCP at 1440x900 (desktop) and 390x844 (mobile).\nCapture screenshots, inspect console errors, spacing, contrast, and overflow.\nFix visual bugs directly and capture fresh verification screenshots."
      },
      { type: "h3", text: "角色 4：QA 验收员 QA Verifier（`.agents/skills/qa-verifier/SKILL.md`）" },
      {
        type: "code",
        label: ".agents/skills/qa-verifier/SKILL.md",
        text: "name: qa-verifier\ndescription: Trigger before final handoff to verify every DONE.md check, run full suites, and audit git diff.\n\n# QA Verifier\nAudit git status and git diff against AGENTS.md boundaries.\nRun lint, typecheck, build, and full tests from scratch.\nMark DONE.md items PASS only with observed command output; log failures with exact repro steps."
      },
      { type: "h3", text: "使用 `/subagents` 进行并行对比测试" },
      {
        type: "p",
        text: "Codex 支持并行拉起多个隔离的子代理（subagents），跑完后再汇报回你的主线程。在 Codex CLI 里输入 `/subagents` 就能查看或切换子线程。"
      },
      {
        type: "p",
        text: "如果你在两套设计或架构方案之间犹豫不决，可以直接抄 `@p_rabtsevich` 单周跑了 617 个子代理的打法：把方案 A 和方案 B 分别派给两个独立子代理，把两个可运行的真实版本并排摆在一起挑。"
      },
      {
        type: "tweet_quote",
        author: "Pavel Rabtsevich (@p_rabtsevich)",
        date: "12月12日",
        url: "https://x.com/p_rabtsevich/status/2131502813192888633",
        text: "我那一周跑了 617 个子代理。\n如果你在两个点子之间拿不定主意，可以直接让 Astra 把两个点子分别交给不同的 Agent，然后把两个版本并排展示给你看。\n一旦真的亲眼看见做出来的东西，做选择会轻松得多。（2/5）"
      },

      { type: "h2", id: "step-05", text: "Step 05：一键自动搭建脚手架（90 秒就绪）" },
      {
        type: "p",
        text: "在你的仓库根目录打开 Codex，选中 **GPT-6.3 Astra（`medium` 力度）**，把下面这段提示词直接粘进去，就能自动为你量身生成全部 7 个文件："
      },
      {
        type: "prompt",
        label: "Step 05 一键搭建 4 角色团队提示词（直接粘进 Codex）",
        text: "Set up a 4-role AI development team in this repo for GPT-6.3 Astra.\n\nFirst inspect the repo files (package.json, pyproject.toml, Cargo.toml, or config) to detect the stack. Then ask me 3 short questions in one message and wait:\n1. Main goal for this repo over the next 7 days?\n2. Exact build, lint, and test commands that must pass before handoff?\n3. Any protected files, folders, or actions never to run automatically?\n\nAfter I reply, create these files tailored to my repo:\n- AGENTS.md (include OpenAI's 3 core Codex rules: On pushback, On blockers, On long runs, plus stack commands and boundaries)\n- DONE.md (template with Outcome, Automated Checks, Visual Checks, Out of Scope)\n- PROGRESS.md (table with Timestamp, Milestone, Status, Next Step)\n- .agents/skills/architect/SKILL.md\n- .agents/skills/builder/SKILL.md\n- .agents/skills/ui-reviewer/SKILL.md\n- .agents/skills/qa-verifier/SKILL.md\n\nKeep every file concise and show me the final tree and wired commands."
      },
      {
        type: "p",
        text: "（说明：提示词会让 Codex 先自动探测你项目的技术栈，只问 3 个极短问题——未来 7 天核心目标、必须通过的构建/检查/测试命令、禁止自动触碰的敏感文件或操作——你回复后它就会自动生成全套 7 个定制文件。）"
      },

      { type: "h2", id: "step-06", text: "Step 06：给团队装上真正的眼睛（Playwright MCP + 音视频理解）" },
      {
        type: "p",
        text: "像 `@theo` 这样的开发者纷纷惊叹 GPT-6.3 Astra 做出来的 UI 极其干净，核心原因就在于模型会亲眼用视觉去检验自己的产出。"
      },
      {
        type: "tweet_quote",
        author: "Theo - t3.gg (@theo)",
        date: "12月12日",
        url: "https://x.com/theo/status/2131472070806810693",
        text: "我至今无法理解这个模型为什么在设计上能强到这种地步。（引用自评：它在设计上简直是屠杀级别。）"
      },
      {
        type: "p",
        text: "OpenAI 开发者体验工程师 Dominik Kundel（`@dkundel`）仅凭一条 6 小时预算的 Persistent 提示词，就从零造出了一套完整自定义渲染器——秘诀就是让 Astra 自己逐帧检查渲染画面并自主修复视觉 Bug。"
      },
      {
        type: "tweet_quote",
        author: "dominik kundel (@dkundel)",
        date: "12月12日",
        url: "https://x.com/dkundel/status/2131537806073684464",
        text: "这是用 GPT-6.3 Astra 开启 Persistent 模式、给 6 小时预算，单条提示词跑出来的成果。整套渲染器完全从零手写。\n提示词开头：你能渲染一段 40 秒的驾车穿越稀疏森林的视频吗，机位在车内驾驶员第一视角……"
      },
      {
        type: "p",
        text: "用微软开源的 [playwright-mcp](https://github.com/microsoft/playwright-mcp)，一条命令就能给你的 UI Reviewer 装上实时浏览器视觉："
      },
      {
        type: "code",
        label: "一键安装 Playwright MCP",
        text: "codex mcp add playwright -- npx @playwright/mcp@latest"
      },
      {
        type: "p",
        text: "装好之后，UI Reviewer 就会在真实的 Chromium 浏览器里打开你的应用，检查控制台报错，分别截取桌面端（`1440×900`）和移动端（`390×844`）页面截图，并在交给你之前就把错位和溢出修干净。"
      },
      {
        type: "p",
        text: "针对录屏 Bug 报告或用户访谈录音，GPT-6.3 Astra 还原生支持视频与音频处理（`video_read` 与 `input_audio`，详见 [视频理解指南 Video Understanding Guide](https://developers.openai.com/api/docs/guides/tools-video-understanding)）。直接把一段 `.mp4` 录屏拖进 Codex，就能让 Builder 精准定位出错的秒数并复现问题。"
      },

      { type: "h2", id: "step-07", text: "Step 07：在 Persistent 模式（∞）启动你的第一次过夜冲刺" },
      {
        type: "p",
        text: "在 Codex 桌面端或 ChatGPT 桌面端里，点击推理力度滑块旁边的无穷大按钮（`∞`），或者输入 `/persistent`。正如 `@OpenAIDevs` 与 Codex 工程师 Eric Provencher（`@pvncher`）在发布日介绍的，Persistent 模式可以不间断连续运行长达 24 小时，自主验证假设并自我修正，直到你的所有验收检查全部通过。"
      },
      {
        type: "tweet_quote",
        author: "OpenAI Developers (@OpenAIDevs)",
        date: "12月12日",
        url: "https://x.com/OpenAIDevs/status/2131467829304320247",
        text: "借助 Codex 与 API 中全新的 Persistent 模式，设定一个截止时间，或者让 GPT-6.3 Astra 不间断工作直到任务彻底完成。\n拿它去迁移大型代码库、模拟成千上万种真实用户使用路径，或者接手那些原本得让你通宵守着发提示词的大工程，而且不再需要 /goal。"
      },
      {
        type: "tweet_quote",
        author: "eric provencher (@pvncher)",
        date: "12月12日",
        url: "https://x.com/pvncher/status/2131470647322911217",
        text: "在拿 Astra 6.3 试 Persistent 模式之前一定要读一下指南！这是一种取代 goal 模式的全新工作方式——面对开放式任务，它可以一直持续做下去！\n拿去挑战你最有野心或最有创意的任务吧！"
      },
      {
        type: "p",
        text: "遵循 OpenAI [长时运行文档（Long-Running Work docs）](https://learn.chatgpt.com/docs/long-running-work) 中的这 4 条铁律，确保你第二天一觉醒来收到的是能直接用的成品代码："
      },
      {
        type: "image",
        src: "./assets/articles/beamnxw-astra-dev-team/fig-03-persistent.jpg",
        alt: "Figure 03：24 小时 Persistent (∞) 过夜冲刺闭环图",
        caption: "原图 03 · 24 小时过夜 Persistent (∞) 执行闭环、4 条过夜护栏与 Responses API 避坑速查"
      },
      {
        type: "ol",
        items: [
          "**先把硬检查写进 `DONE.md`**：把含糊的指令（比如“优化一下仪表盘”）换成可验证的门禁（比如“4 个路由全部返回 200、390px 宽度下零横向滚动、`pnpm test` 退出码为 0”）。",
          "**每 30 分钟记录一次 `PROGRESS.md`**：即便半夜撞到用量限额暂停了，早上醒来也能一眼看清已经完成了哪几个里程碑。",
          "**设定有边界的时间预算**：先从 4 到 8 小时起步，参考 `@dkundel` 的 6 小时渲染器构建或 `@clairevo` 的 12 小时清理 25 万行代码。",
          "**中途纠偏而不重置**：随时用笔记本或手机扫一眼 `PROGRESS.md`，针对当前正在做的里程碑发一句简短纠偏指令即可，完全不用推倒重来。"
        ]
      },
      {
        type: "tweet_quote",
        author: "claire vo (@clairevo)",
        date: "12月12日",
        url: "https://x.com/clairevo/status/2131489547473310050",
        text: "当然，我也用它干了非常硬核的真工程活——让 gpt-6.3 加上 codex persistent 模式连跑了 12 个小时，直接从我的代码库里干净清掉了 250,000 行冗余代码。"
      },

      { type: "h2", id: "step-08", text: "Step 08：今晚就能直接复制开跑的 3 套团队任务" },
      { type: "h3", text: "任务 1：端到端上线一个 MVP 新功能或落地页" },
      {
        type: "prompt",
        label: "Mission 1 提示词模板（端到端构建功能 / 页面）",
        text: "Run our 4-role team (Architect -> Builder -> UI Reviewer -> QA Verifier) to ship [FEATURE OR PAGE].\n\nOutcome:\n- [User flow, routes, and visual layout]\n- Responsive at 1440px desktop and 390px mobile\n\nConstraints:\n- Follow AGENTS.md inside [target directories]. Do not alter DB schemas or auth routes without asking.\n\nVerification (write to DONE.md first):\n- pnpm lint, pnpm typecheck, and pnpm build exit 0\n- Playwright MCP screenshots show 0 console errors on desktop and mobile\n- Regression tests cover the happy path and 2 edge cases\n\nLog PROGRESS.md every 30 minutes. Report exact command outputs and screenshot paths when all checks pass."
      },
      { type: "h3", text: "任务 2：过夜清理仓库与清除死代码" },
      {
        type: "prompt",
        label: "Mission 2 提示词模板（过夜重构与清理死代码）",
        text: "Run Architect, Builder, and QA Verifier on a [6-hour] budget.\n\nOutcome:\n- Find unused files, dead exports, duplicate helpers, and outdated packages across [src/].\n- Remove dead code safely in staged batches, running tests after each module.\n\nConstraints:\n- Verify dynamic imports, CI scripts, and config references before deleting anything. Never touch .env files.\n\nVerification:\n- Full test suite passes after every batch and at final handoff\n- Removed line count and build delta logged in PROGRESS.md"
      },
      { type: "h3", text: "任务 3：并行 A/B 双原型正面 PK" },
      {
        type: "prompt",
        label: "Mission 3 提示词模板（/subagents 并行双方案对比）",
        text: "Use Codex subagents to build two competing implementations for [COMPONENT OR FLOW] side by side.\n\nSubagent A (route /preview-a): [Minimal fast server-rendered version]\nSubagent B (route /preview-b): [Interactive client-rich version]\n\nRules:\n- Both must pass typecheck and render cleanly.\n- UI Reviewer captures Playwright screenshots of both at 1440x900 and 390x844.\n- Return a side-by-side summary (tradeoffs, bundle impact, screenshot paths) so I can pick the winner."
      },

      { type: "h2", id: "step-09", text: "Step 09（进阶加餐）：用 OpenAI Responses API 自动化运行 24 小时团队" },
      {
        type: "p",
        text: "如果想从 CI/CD 或 Python 脚本里无人值守触发 24 小时任务，可以使用 [Persistent Reasoning API](https://developers.openai.com/api/docs/guides/persistent-reasoning) 与 [推理指南（Reasoning Guide）](https://developers.openai.com/api/docs/guides/reasoning)。Persistent 模式要求同时开启 `background=True`、挂载 `tools=[{\"type\": \"clock\"}]`，并且**省略固定的 `reasoning.effort` 参数**："
      },
      {
        type: "code",
        label: "Python · OpenAI Responses API 24 小时 Persistent 调用示例",
        text: "from openai import OpenAI\n\nclient = OpenAI()\n\nresponse = client.responses.create(\n    model=\"gpt-6.3-astra\",\n    background=True,\n    tools=[{\"type\": \"clock\"}],\n    reasoning={\"experimental\": {\"persistent\": {\"deadline\": \"24h\"}}},\n    input=(\n        \"Follow AGENTS.md and DONE.md in this repo. \"\n        \"Refactor the billing webhook handler, add regression tests, \"\n        \"and log milestones to PROGRESS.md.\"\n    ),\n)\n\nprint(response.id, response.status)"
      },
      {
        type: "p",
        text: "根据 [GPT-6.3 Astra 迁移文档](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra) 与 [API 更新日志（Changelog）](https://developers.openai.com/api/docs/changelog)，务必避开下面 **3 个隐蔽 API 坑**："
      },
      {
        type: "ul",
        items: [
          "**绝不要传 `effort: \"none\"`**：合法挡位只有 `low`、`medium`、`high`、`xhigh`、`max`，传 `\"none\"` 会直接报 HTTP 400。",
          "**绝不要把 `reasoning.effort` 和 `persistent` 混着传**：调用 persistent 模式时必须省略固定 effort 字段。",
          "**删掉 `mode: \"pro\"` 和 `service_tier: \"ultrafast\"`**：`mode` 参数已移除，且 `\"ultrafast\"` 不受支持（请改用 `\"fast\"` 或直接省略）。"
        ]
      },
      {
        type: "p",
        text: "如果你还想在同一条流水线里自动审计音视频，可以对照 [音频理解指南（Audio Understanding Guide）](https://developers.openai.com/api/docs/guides/audio-understanding) 为 `gpt-6.3-astra` 接入原生 `input_audio`。"
      },

      { type: "h2", id: "evening-checklist", text: "今晚 15 分钟上线检查清单" },
      {
        type: "ul",
        items: [
          "运行 `npm i -g @openai/codex`，开启一个全新的 GPT-6.3 Astra 会话（默认选 `medium`）。",
          "安装 Playwright MCP：`codex mcp add playwright -- npx @playwright/mcp@latest`。",
          "粘贴 Step 05 的一键脚手架提示词，自动生成全部 7 个团队文件。",
          "从 Step 08 里挑一个任务，在 `DONE.md` 里写清 3 条硬核验收标准，点下 `∞`，让你的 AI 研发团队通宵帮你把活干完。"
        ]
      },
      {
        type: "p",
        text: "收藏这篇指南，让所有模板和提示词触手可及；或者直接把这篇文章链接粘进 Codex，今晚就帮你把仓库配好。"
      },
      {
        type: "image",
        src: "./assets/articles/beamnxw-astra-dev-team/banner-end.png",
        alt: "beamnxw 文末插画：overthinker in AI space",
        caption: "原帖文末作者插画 · beamnxw — overthinker in AI space"
      },
      {
        type: "note_box",
        text: "作者原帖渠道：YouTube（[youtube.com/@beamnxw](https://www.youtube.com/@beamnxw)） · Substack（[substack.com/@beamnxw](https://substack.com/@beamnxw)） · X（`@beamnxw`）。本页为原文逐段完整中文译文，保留全部 9 步实战内容、全部 5 张原帖高清封面/架构蓝图/文末插画、14 条引用推文与所有可一键复制的模板。"
      }
    ]
  }
};
