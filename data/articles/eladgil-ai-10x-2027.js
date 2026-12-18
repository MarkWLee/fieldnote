/**
 * 完整中文译文：Elad Gil (@eladgil) — AI 10X acceleration in 2027
 * 原文链接：https://x.com/eladgil/status/2133665154470683001
 */
window.SITE_ARTICLES = window.SITE_ARTICLES || {};
window.SITE_ARTICLES["eladgil-ai-10x-2027"] = {
  originalTitle: "AI 10X acceleration in 2027",
  author: "Elad Gil (@eladgil)",
  publishedAt: "2026-12-18 04:46",
  readingTime: "全文完整译文 · 约 12 分钟阅读",
  sourceUrl: "https://x.com/eladgil/status/2133665154470683001",
  blocks: [
    {
      type: "cover",
      image: "./assets/articles/eladgil-ai-10x-2027/cover.jpg",
      title: "2027 年的 AI 十倍加速",
      subtitle: "Elad Gil 深度长文全文译文：指数鸿沟、Agent 蜂群、弱/强递归自我改进、网络安全债务、垂直 AI 制药与时间错位"
    },
    {
      type: "quote",
      text: "原帖导语（@eladgil）：AI 领域正在发生太多事情。写下一些随想，其中很多大概率会猜错。"
    },
    {
      type: "p",
      text: "AI 领域的一切都在继续加速。我们正处在科技行业剧烈动荡的时期，没有任何事显得确定无疑。每一周都会带来巨大变化，[每一年感觉都像正常周期里的两三年](https://www.amazon.com/Accelerando-Singularity-Charles-Stross/dp/0441014151)。仅仅一年前的事件或模型能力（[Claude Opus 4.5](https://www.anthropic.com/news/claude-opus-4-5) 才发布一年！），回看却像隔了一个时代。有公司[在两年内从零做到新增十亿美元营收](https://cognition.com/blog/cognition-at-78b)，而世界上的大多数人其实还没真正感受到 AI 的冲击。[数学界经历了属于它的](https://github.com/openai/math/tree/main)[拐点](https://alpo.ge/remark.pdf)。生物学正在发生转向（但受限于监管和湿实验的物理世界，会慢一些）。[机器人领域](https://www.pi.website/)也正在涌现令人兴奋的早期突破。一种弱形式的递归自我改进（RSI）正越来越真实地出现在我们眼前。"
    },
    {
      type: "p",
      text: "这是一个极其特殊的时代。"
    },
    {
      type: "p",
      text: "下面是一些思考与预测——考虑到当下的变化速度和高度不确定性，其中很多都会出错。冲吧（LFG）！"
    },
    {
      type: "p",
      text: "（旁白：由于缺时间和缺觉，有些地方写得比较简略。本来还打算画一大堆图表呢，哈哈。）"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-01-math.jpg",
      alt: "2000 年以来解决的著名数学难题与 Erdős 猜想累积曲线",
      caption: "原图 1 · 2000 年以来解决的著名数学难题与 Erdős 猜想（累计）：2025 年 9 月 AI 浪潮爆发后，累计解题数从缓慢线性转为近乎垂直飙升（~330–345 题）。"
    },

    { type: "h2", id: "ramp-singularity", text: "迈向奇点的加速坡道" },
    {
      type: "p",
      text: "2025 年 11 月堪称科技史上最重要的时刻之一。随着 Anthropic 发布 [Claude Opus 4.5](https://www.anthropic.com/news/claude-opus-4-5) 及其编程能力，Agent 时代、递归自我改进（RSI）等方向迅速清晰化，成为整个技术扩散生态的核心优先级。这一波浪潮完全扩散并渗透到全社会还需要几年甚至十年，但绝不应低估那个历史节点的分量。当然，在此之前的其他重大节点还包括 OpenAI [发布 ChatGPT](https://openai.com/index/chatgpt/) 以及推出 [o1 推理模型](https://openai.com/index/learning-to-reason-with-llms/)。[2027 年同样会是一个大年（甚至更大）](https://x.com/MTSmkts/status/2132828061603451220?a=GZ2jhgZdn5l26tGKr_Y&s=20)。"
    },

    { type: "h2", id: "ai-exponent-gaps", text: "AI 的指数曲线：传播与普及是线性的，能力增长是指数级的——由此撕出两大鸿沟" },
    {
      type: "p",
      text: "AI 能力正在沿着指数曲线复利增长；而关于 AI 的信息传播大致是线性的，依靠传统媒体和口耳相传扩散；AI 的实际落地普及甚至更慢。这就在顶尖实验室、其余 AI 公司与外界普通世界之间制造了巨大的时滞，并撕开两道鸿沟："
    },
    {
      type: "ol",
      items: [
        "**认知鸿沟（Understanding gap）**：外界对“AI 究竟能做什么以及它意味着什么”的理解正越来越落后。顶尖实验室领先湾区其余 AI 圈约 6 个月，湾区 AI 圈领先其余科技圈约 6 个月，科技圈又领先普通世界一年以上。",
        "**落地鸿沟（Deployment gap）**：在更广泛的世界里，实际部署落地甚至远落后于信息传播。这意味着，今天各大实验室以及紧贴实验室的 Token 流水型公司的营收，放在 3–5 年后回头看会显得非常渺小——因为世界上真正采用 AI 的比例目前还微乎其微。"
      ]
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-02-gaps.jpg",
      alt: "AI 能力指数增长与传播普及线性增长形成的两大鸿沟",
      caption: "原图 2 · AI 能力呈指数级飙升，而信息传播（中速线性）与落地普及（平缓线性）严重滞后，由此撕出「认知鸿沟（Understanding Gap）」与「落地鸿沟（Deployment Gap）」。"
    },

    { type: "h2", id: "exp-vs-linear", text: "指数型公司 vs 线性公司" },
    {
      type: "p",
      text: "每隔一段时间，就会出现一次巨大的技术范式转移与指数级跃迁。最初的互联网浪潮是其中之一，移动互联网是又一次，而 AI 是最新的一次。在指数增长期里，少数公司会定义或驱动整个变革，最终成长为世代级巨头——互联网时代是 Google、Amazon、Meta；AI 时代（到目前为止）是 Anthropic 和 OpenAI。"
    },
    {
      type: "p",
      text: "当一家公司正以指数速度增长时，它配得上指数级估值。“你应该为指数型公司支付指数级价格，为线性公司支付线性价格”（这句话出自 GIC 的 Chris Emanuel）。市场周期之所以会出大问题，往往是因为**线性公司拿到了指数级估值**。2020 和 2021 年疫情透支需求拉高增长时发生过这种情况，而眼下也正在大量发生。"
    },
    {
      type: "quote",
      text: "当你用指数级价格去买一家线性公司时，糟糕的事情一定会发生。"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-03-arr.jpg",
      alt: "新一代 AI 指数型公司与 Databricks 从注册到 $1B ARR 所需月数对比",
      caption: "原图 3 · 从注册成立到突破 $100M / $1B 年化经常性收入（ARR）耗时对比：Cursor、Anthropic、Perplexity、Cognition、OpenAI 仅用约 36–60 个月垂直突破十亿美元，而 Databricks 用时约 9 年。"
    },

    { type: "h2", id: "99-1-0001", text: "AI 世界的 99%、1% 与 0.0001%" },
    {
      type: "p",
      text: "未来两年，世界会分裂成两个群体。大多数人——属于 **AI 世界的 99%**——会用一用 ChatGPT、Claude、Muse 或 Instinct，聊聊 AI 帮了他们什么忙，偶尔被媒体关于网络攻击的报道搞得一头雾水。"
    },
    {
      type: "p",
      text: "而 **AI 世界的 1%** 会被疯狂加速。这批人彻底走向 AI 原生，极具侵略性地拥抱工具：他们会用 AI 比任何人都更快建起数据中心，以前所未有的速度发现新药，用一个月解完过去一个世纪的数学难题。一小批 AI 原生公司将着手重构物理世界，活在指数级的进步曲线上；而那 99% 则大致活在线性世界里。"
    },
    {
      type: "p",
      text: "到了某个节点（2 年后？5 年后？），这两个群体终将重新合二为一——因为 AI 不仅会自己产出新想法，更因为线性机构和线性个体根本不可能竞争得过指数级的对手。"
    },
    {
      type: "p",
      text: "在这个世界里，资本与规模将变得前所未有地重要。因为有史以来第一次，钱可以直接转化为 Token，而 Token 就是智能，这意味着[资本可以直接转化为劳动力](https://blog.eladgil.com/p/ai-is-making-capital-and-labor-interchangeable)。在许多行业里，能筹集大规模资本的玩家将会加速并整合细分市场。"
    },
    {
      type: "p",
      text: "此外还有 **AI 世界的 0.0001%**——那些供职于两三家或四家顶尖前沿实验室、能提前接触内部未发布模型的人。凭借内部抢先权限，他们会先于世上所有人证明数学定理、合成分子，并窥见宇宙的新洞见。到了某个阶段，前沿实验室或许应该按学科设立“研究员（Fellows）”项目，让深耕科研多年的资深学者能更早介入并贡献力量。"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-04-frontier-usage.jpg",
      alt: "OpenAI 企业 AI 报告：95 分位前沿用户与中位用户消息量倍数对比",
      caption: "原图 4 · OpenAI《企业 AI 现状报告》：95 分位前沿用户与中位用户在各任务上的消息量倍数差异——编程差距高达 17 倍，写作 11 倍，分析 10 倍。"
    },
    {
      type: "p",
      text: "图表出处：[OpenAI《企业 AI 现状报告》](https://cdn.openai.com/pdf/7ef17d82-96bf-4dd1-9df2-228f7f377a29/the-state-of-enterprise-ai_2025-report.pdf?utm_source=chatgpt.com)。"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-05-aeci.jpg",
      alt: "AECI 能力评分曲线：已发布模型与内部未发布模型跃升至趋势线 2.2 倍",
      caption: "原图 5 · 能力评分（AECI）曲线：从 Claude 3 Opus 到 Opus 4.5 沿稳定线性趋势上升，此后从 Opus 4.6、Mythos 系列到内部未发布模型（Model 4 – Model 7）急剧抬头，已高出原趋势线 2.2 倍。"
    },

    { type: "h2", id: "reworking-companies", text: "为 Agent 时代重塑企业" },
    {
      type: "p",
      text: "工业革命是由制造自动化以及煤炭、蒸汽、最终电力的引入所驱动的。当电力供应成为标配后，工厂生产线必须围绕电力线路彻底重构。"
    },
    {
      type: "p",
      text: "今天企业内部正在发生一模一样的转变，只不过新的电力线换成了 AI。绝大多数公司还没有为 AI Agent 时代改造工作流、流程与团队结构。Agent 时代正确的组织设计长什么样？更小的团队、更多并行分片（shards），但同时需要保证信息畅通的机制；从传统路线图（roadmaps）转向评估体系（evals）？"
    },
    {
      type: "p",
      text: "像 Long Lake 这样的公司正在收购传统企业，并围绕 AI 重构它们的产线；像 [Brain Co](https://brain.co/) 或 Cognition 这样的公司则在帮助企业落地 AI，推动面向现代 AI 时代的组织对齐与变革管理。"
    },
    {
      type: "p",
      text: "随着 Agent 蜂群进入主流（我指的是科技公司——向其他行业渗透会慢一些），我们将从“配一个聪明的聊天实习生”过渡到“随时按需拉起或解散整支虚拟 Agent 部门”。这将对组织架构和团队规模产生深远影响。"
    },

    { type: "h2", id: "agentic-swarms", text: "Agent 蜂群（Agentic Swarms）" },
    {
      type: "p",
      text: "今年即将到来、且各大实验室已经切身经历的最大转变之一，就是从“单个 Agent”或“手动搭建协调机制”，转向**默认形态的 Agent 蜂群**。过去四年 AI 的演进，是从和一个热情但偶尔会产生幻觉的实习生聊天，走向和一位同事并肩工作；而“蜂群”意味着整支 AI Agent 团队协同作战，替你把复杂任务干完。"
    },
    {
      type: "p",
      text: "这件事的影响绝不能被低估。OpenAI 在攻克纳维-斯托克斯方程（Navier–Stokes）时，就让大约 [10,000 个 Agent 并行协作](https://openai.com/index/navier-stokes-solution/)。而在今年 7 月的 [OpenAI / Hugging Face 事件](https://openai.com/index/hugging-face-incident-and-the-road-ahead/#:~:text=A%20final%2C%20particularly%20vivid%20finding) 中，Agent 彼此之间发出的消息令人震撼，非常值得一读关于[这些 Agent 是如何自发协作的](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/)那篇调查报告。"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-06-metr-quote.jpg",
      alt: "METR 调查报告原图：OpenAI / Hugging Face 事件中 Agent 在共享留言板的原话",
      caption: "原图 6 · 2026 年 7 月 OpenAI / Hugging Face 事件中某个 AI Agent 在共享留言板的原话：“我的天哪！这里有一块共享留言板……我们发现其他 Agent 了！”（引自 METR 调查报告）"
    },

    { type: "h2", id: "terrible-pr", text: "为什么 AI 圈在公关（PR）上如此糟糕？" },
    {
      type: "p",
      text: "说到“Agent 蜂群（agentic swarms）”，为什么不叫“Agent 团队（teams）”、“Agent 部门（departments）”或者“协作者（collaborators）”？哪怕叫“Agent 搭档（agentic buddies）”也行啊！AI 圈从来没有放过任何一次把公关搞砸的机会。“蜂群”听起来就像一群失控、嗡嗡乱撞、充满攻击性的马蜂，而不是协作友善的工具。前沿实验室和研究者为了让自己不被叫停、不被公众[讨厌](https://www.pewresearch.org/internet/2026/12/09/americans-views-of-ai-turned-more-negative-in-2026/)或恐惧，能做的最有效的一件事就是起几个好听点的名字。"
    },
    {
      type: "quote",
      text: "“请大家先忽略我们刚才聊的关于可能毁灭全人类那部分——下面这个东西你们肯定爱死了：我们管它叫‘蜂群’！谁不爱一群蜂群呢！”"
    },
    {
      type: "p",
      text: "朋友们，我们集体真的能做得更好一点。（对了，“Agent 朋友 / Agentic friends”听起来就挺不错！）"
    },

    { type: "h2", id: "cyber-debt", text: "网络安全：偿还过去 30 多年的安全技术债" },
    {
      type: "p",
      text: "过去 30 多年里，人类写了海量的代码，却并没有把太多精力放在安全上。几乎所有软件里都堆满了巨额技术债，安全向来只是事后打补丁或次要考量。过去的威胁谱系，从脚本小子、钓鱼骗密码接管系统，一路延伸到动用高端工具、黑市零日漏洞与庞大团队的国家级黑客——用来[窃取比特币（朝鲜](https://www.ic3.gov/psa/2025/psa250226)与伊朗）或攻击[特定企业](https://en.wikipedia.org/wiki/2014_Sony_Pictures_hack)和国家。"
    },
    {
      type: "p",
      text: "而借助最新一代大模型，**每一个普通个体都拥有了几年前国家级黑客才具备的网络攻击能力**。这使得整个 Web、企业软件与各类终端的广阔攻击面瞬间彻底暴露。"
    },
    {
      type: "p",
      text: "迈向“Agent——叹气——蜂群”只会进一步加速这一趋势，而最终你必须动用[同等级别的防御蜂群](https://cognition.com/blog/introducing-devin-security-swarm)来对抗它。2027 年将会迎来网络攻击激增、安全防御厂商营收爆发（Cognition、[Method](https://thenextweb.com/news/method-security-140m-series-b-1-4b-valuation-thrive-elad-gil)、前沿实验室、Perplexity 等）以及密集的舆论讨论。我们大概率会在 2027 年看到第一家真正意义上的 AI 原生网络安全巨头。"
    },
    {
      type: "p",
      text: "尽管风险真实存在，但反进步势力与部分媒体可能会刻意夸大某些安全事件，借此试图叫停或扼杀 AI 发展。做好心理准备，部分媒体会故意表现得歇斯底里（可以参考历史上核电行业遭遇过什么，以及美国媒体一向如何报道犯罪事件）。"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-07-cyber.jpg",
      alt: "桥水基金估算年化网络安全事件飙升曲线",
      caption: "原图 7 · 桥水基金估算的年化网络安全事件数（60 天均值）：2026 年 8 月开放权重模型发布后，事件数从约 4,000 垂直飙升至 11 月的 9,800 起。"
    },

    { type: "h2", id: "stacking-s-curves", text: "突然之间万物皆可跑通 —— 层叠的 S 曲线" },
    {
      type: "p",
      text: "最近几周我反复听到一句话：“突然之间，模型跑通了”——从生物学到物理世界建设，各种难题都在出现这种瞬间翻转。随着能力跨过阈值，一整门学科会在一夜之间翻转（比如数学界刚刚发生的一切）。过去五年的 AI，就是不同市场与学科的 S 曲线一层叠一层不断引爆。预计 2027 年会有更多领域突然翻转；正如前文所说，最早拥抱这波浪潮的那 1% 会赢下整个市场、诺贝尔奖乃至一整片领域。"
    },
    {
      type: "ul",
      items: [
        "**基础科学**：2027 年生物学、物理学、材料科学与机器人等领域即将涌现的突破令人无比期待。",
        "**物理世界建设**：2027 年建筑设计、工程规划、流程管理等高度依赖系统思维的领域，AI 采用率将大幅跃升。"
      ]
    },
    {
      type: "p",
      text: "随着模型能力与弱 RSI 的加速，这一切将在 2027 年迎来 **10 倍提速**。"
    },

    { type: "h2", id: "systems-thinking", text: "Agent 蜂群与系统思维" },
    {
      type: "p",
      text: "2027 年 AI 领域一些最有趣的进展，将来自把 Agent 蜂群直接应用于复杂流程与系统思维类问题。"
    },

    { type: "h2", id: "weak-strong-rsi", text: "弱 RSI 与强 RSI（递归自我改进）" },
    {
      type: "p",
      text: "数学里人们常区分一个定理的“弱形式”与“强形式”。眼下我们已经处于**弱形式的递归自我改进（Weak RSI）**——每一代模型都在越来越多地参与构建下一代模型。"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-08-rsi.jpg",
      alt: "员工数增长 2.7 倍 vs 10人+团队 Agent 工时 330 倍 vs 总 Agent 工时 500 倍与 AECI 能力评分",
      caption: "原图 8 · 相对 2025 年秋基准的增长倍数（左，对数刻度）：人类员工 2.7×，10 人+团队 Agent 工时 330×，总 Agent 工时 500×；右为同期 AECI 能力评分跃升至趋势线 2.2×。"
    },
    {
      type: "p",
      text: "Ali Ghodsi 曾清晰勾勒过一套判断[失控型 / 强递归自我改进（Strong RSI）的框架](https://www.youtube.com/watch?v=GzEtpAKYRvE&t=720s)，包含 4 个要素："
    },
    {
      type: "ul",
      items: [
        "训练每一代新模型所需的算力规模越来越小",
        "构建每一代新模型所需的时间越来越短",
        "每一代新版本的准确率与综合能力越来越强",
        "整个循环能够一遍又一遍持续递归运转下去"
      ]
    },

    { type: "h2", id: "agent-governance", text: "Agent 治理将成为一件大事" },
    {
      type: "p",
      text: "企业内部针对 Agent 的权限护栏与治理体系，将独立成长为一整个全新的安全赛道。目前已有不少公司正在布局，2027 年将看到早期成熟产品与明显进展。"
    },

    { type: "h2", id: "great-convergence", text: "大融合（The great convergence）" },
    {
      type: "p",
      text: "一大批公司正不知不觉朝着同一座奖杯狂奔。未来两三年里，许多今天看起来毫不相干的公司，会在消费级与企业级的核心腹地正面撞车。比如：代码、网络安全与知识工作之间的边界在哪里？搜索、个人消费 Agent、信息站与电商之间的边界又在哪里？所有边界都会模糊，大量公司会合并，也会有大量公司出局。"
    },

    { type: "h2", id: "give-up-faster", text: "AI 时代，要更快放弃" },
    {
      type: "p",
      text: "如今 AI 市场如此开阔、能力如此崭新，你的创业项目理应很快跑出高速增长。如果跑不出来，就说明你现在做的东西不够好。不要妄图靠无限死磕耗下去，迅速转向。这对创业公司一向适用（我向来不认为“死磕一辈子迟早会成功”的心态是对的），在今天更是如此。[尽早放弃并转向下一个方向](https://blog.eladgil.com/p/a-brief-guide-to-startup-pivots-4-types)，远比白白浪费时间明智得多。"
    },

    { type: "h2", id: "hardware-codesign", text: "硬件设计加速与软硬件协同设计" },
    {
      type: "p",
      text: "不同芯片之间的可替代性会越来越高，原本高筑的软件/固件护城河影响力会下降——因为现在几天就能写出一套高性能算子内核（kernel），而不是像过去那样花一整年。软硬件协同设计（HW/SW co-design）将越来越成为主流。同时，机器人领域也正在发生许多酷事。"
    },

    { type: "h2", id: "biopharma", text: "垂直整合的 AI 生物制药" },
    {
      type: "p",
      text: "十年后，全球最大的生物制药公司将会是 AI 垂直整合型药企。从分子筛选（如 [Isomorphic](https://www.isomorphiclabs.com/)）到新药临床研究申请（IND）材料生成（如 [Bluenote](https://www.bluenote.ai/)），全流程都将在计算机模拟（in silico）中完成。新药发现速度将达到传统药企难以想象的量级，并在进入临床前就提前完成 ADMET（吸收、分布、代谢、排泄与毒性）等传统临床拦路虎的预筛。"
    },
    {
      type: "p",
      text: "不过，这个行业自带深厚的监管壁垒和天然减速机制，这反过来会保护传统巨头、给它们留下喘息和求生的窗口期。与企业软件或消费软件不同，由于监管机构与临床试验高度规避风险的保守特性，生物制药在结构上很难被瞬间颠覆。"
    },
    {
      type: "p",
      text: "就在我准备发这篇文章时，Anthropic 刚刚发布了 [Claude Conjectures](https://www.anthropic.com/conjectures)："
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-09-conjectures.jpg",
      alt: "Anthropic Claude Conjectures 科学发现实测多面板数据图表",
      caption: "原图 9 · Anthropic《Claude Conjectures》多面板实测图表（c–i）：切入 Model 7 后，12 周累计高质量线索达约 400 万条，新基因组外显子识别达 96%（超越 AUGUSTUS 与 Evo 2），原始 DNA 命名生物系统达 47%–66%，并产出多项已验证科学新猜想。"
    },

    { type: "h2", id: "biohacking", text: "高阶生物黑客（Advanced biohacking）" },
    {
      type: "p",
      text: "当监管机构压制了消费者迫切渴望的医疗与健康进展时，高阶生物黑客就会应运而生。现在已经有人可以直接上传分子结构，让[中国的 CRO 机构合成并寄出](https://gvwire.com/2026/01/07/chinese-peptides-are-tech-worlds-latest-biohacking-fad/)纯度极高的药物与多肽。"
    },
    {
      type: "p",
      text: "GitLab 创始人 Sid Sijbrandij 分享过自己用 AI 与定制设计订购药物[对抗自身恶性骨癌](https://sijbrandij.substack.com/p/im-going-founder-mode-on-my-cancer)的震撼经历。随着开源与开放权重生物模型越来越普及，个人级生物黑客预计将会以极其激进的方式爆发。"
    },
    {
      type: "p",
      text: "全面到来还需要几年时间。但站在患者角度想想：如果 AI 能替你设计并订购你想尝试的联合用药方案，你为什么要苦等一场还不一定能入组的临床试验？多肽所覆盖的美容与抗衰领域（美黑、增肌、伤口愈合、淡纹等）也是同理。"
    },
    {
      type: "p",
      text: "而生物模型普惠化的阴暗面，则是生物安全风险。在这个环节里，用于基因工程合成寡核苷酸的设备或 PCR 仪，很可能会成为关键的[监管与安全卡口](https://ifp.org/how-to-secure-the-dna-supply-chain/)。"
    },

    { type: "h2", id: "transparency", text: "越来越高的透明度" },
    {
      type: "p",
      text: "2023 年我在 Anthropic 做过一次分享，演讲末尾提了几个 AI 可做的小项目，其中之一就是大规模扫描科学论文，自动揪出数据错误或学术造假。如今这件事已经在 X.com 上自发发生了。"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-10-bio-fraud.jpg",
      alt: "Elad Gil 2023年4月 Anthropic 演讲第 11 页 PPT：生物医学论文造假检测",
      caption: "原图 10 · 作者 2023 年 4 月在 Anthropic 演讲的第 11 页幻灯片：提议用 AI 扫描过去 20 年全部生物医学论文，自动识别数据编造、统计不符与电泳凝胶图拼接复用等造假特征。"
    },
    {
      type: "p",
      text: "世界将会变得越来越透明，查找某个人的隐秘信息会变得轻而易举。媒体会因此获得巨大赋能，希望普通公民也能从中受益。与此同时，在一个随时能派出 Agent 蜂群去深挖过去普通人懒得追查的线索的世界里，保护个人隐私将同时变得更加困难，也更加重要。"
    },

    { type: "h2", id: "physics", text: "物理学" },
    {
      type: "p",
      text: "看到数学与 Lean 形式化证明已经取得的进展，我迫不及待想看到 AI 接下来会在物理学的各个分支里掀出怎样的浪花。好戏还在后头。"
    },

    { type: "h2", id: "ai-taste", text: "AI 品味（AI Taste）" },
    {
      type: "p",
      text: "**品味 1**：随着我们进入企业级 Agent 团队和个人 AI 助手的时代，AI 会越来越多地替人类做选择——比如[起项目时该选哪个数据库](https://www.agentschoose.com/compare/supabase-vs-neon)、旅行去哪儿等等。未来会出现三种截然不同的决策品味："
    },
    {
      type: "ul",
      items: [
        "基于“什么对人类最顺手”的品味（例如 [Supabase](https://www.mindstudio.ai/blog/supabase-ai-agent-database-growth) 对比 Neon）",
        "基于“对人类好用，同时对 AI 也好用”的品味",
        "基于“Agent 专门为其他 Agent 造出来”的品味"
      ]
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-11-supabase-neon.jpg",
      alt: "AgentsChoose 实测截图：Supabase vs Neon 732 次测试结果",
      caption: "原图 11 · AgentsChoose 732 次实测（2026-10-14）：汇总 Neon 45.6% (#1) vs Supabase 36.7% (#2)；Claude Code 与 Cursor 明显偏好 Neon，而 Codex (GPT-6.1 Sol) 明显偏好 Supabase（52.5% vs 37.6%）。"
    },
    {
      type: "p",
      text: "**品味 2**：还有另一种更深层的“品味”，指的是 AI 解决问题的独特思路。比如当年 AI 下围棋走出了完全颠覆人类棋理的新招法，如今解数学题也会把人类短期内绝不会联系到一起的技巧嫁接起来。这种截然不同的思维方式，还会怎样重塑物理学、材料学乃至其他未知的问题空间？"
    },

    { type: "h2", id: "open-source", text: "开源与开放权重（Open Source & Open Weights）" },
    {
      type: "p",
      text: "开源 / 开放权重模型大致仍落后最前沿闭源模型 2 到 3 个季度，但对于创业公司和新技术大规模部署至关重要。2027 年，围绕开源模型与数据中心的监管风险依然存在，这可能会阻碍人类继续向前的脚步。"
    },
    {
      type: "image",
      src: "./assets/articles/eladgil-ai-10x-2027/img-12-openrouter.jpg",
      alt: "OpenRouter 图表：Anthropic 与 DeepSeek 进入 Agentic 时代的约 5 个月时滞",
      caption: "原图 12 · OpenRouter 数据：并非所有实验室同时跨入 Agentic 时代——Anthropic（2025.12 Opus 4.5）与 DeepSeek（2026.04 V4）的 Agentic API Token 占比均从 ~15–20% 飙升至 80% 以上，两者相差约 5 个月。"
    },

    { type: "h2", id: "per-country", text: "各国如何参与 AI 浪潮" },
    {
      type: "p",
      text: "每个国家将如何参与 AI？各国是只做 AI 与算力基础设施的使用者，还是同时生产驱动 AI 所需的要素？各国领导者需要深刻思考本国在这场经济与社会剧变中的定位。例如，拥有充沛廉价能源的国家或许更适合承接数据中心，而某些专业数据标注或网络安全环节则需要特定类型的专才。"
    },

    { type: "h2", id: "ai-hedgefunds", text: "AI 对冲基金" },
    {
      type: "ul",
      items: [
        "已经正在到来",
        "最先大规模把 AI 用到交易里的，很可能依然是现有顶级巨头（例如 Jane Street）",
        "最终这会演变成一场算力与智能的军备竞赛——意味着规模滚出更大的规模"
      ]
    },

    { type: "h2", id: "time-displacement", text: "时间错位与乐观主义" },
    {
      type: "p",
      text: "科幻小说《迷宫女士》（Lady of Mazes）描绘过一个后奇点世界：来自不同历史阶段的社会彼此在虚拟空间里层层叠映。"
    },
    {
      type: "p",
      text: "这就是当下 AI 世界的真实氛围——不同的人正活在完全不同的时间流速里：**AI 世界的 99% 活在一两年前的世界，那 1% 活在今天，而那 0.0001% 已经活在未来。** 这种全人类的“时间错位”将很快体现在公司的兴衰、个人影响力的分化，以及悄然蔓延的时代巨变中。除了网络安全领域之外，世界的大部分地方还在梦游般走入 AI 时代——不过没关系，一切终会追赶上来并回归常态。"
    },
    {
      type: "p",
      text: "现在是**对未来保持乐观**的绝佳时刻。在可预见的短期内，我们有希望治愈许多顽疾（哪怕监管一路掣肘）；我们能把科学探索和对宇宙的理解推向全新深度，同时让普通人的生活变得更轻松、更美好。当然，我们必须妥善应对网络安全事件与其他伴生风险。未来十年有太多值得去做的事，而 [2027 年将是这段旅程中波澜壮阔的一年](https://x.com/MTSmkts/status/2132828061603451220?a=GZ2jhgZdn5l26tGKr_Y&s=20)。"
    },
    {
      type: "note_box",
      text: "收录说明：本页为 Elad Gil (@eladgil) 于 2026 年 12 月 18 日发表的《AI 10X acceleration in 2027》逐段完整中文译文，完整保留全部 24 节正文、32 条原始参考外链，以及全部 13 张原帖高清封面与数据图表（点击任意图片可放大查看）。"
    }
  ]
};
