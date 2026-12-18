/**
 * 完整中文译文：Andrej Karpathy (@karpathy) — LLM Knowledge Bases + Idea File 续篇
 * 原文链接：https://x.com/karpathy/status/2039805659525644595
 * 续篇链接：https://x.com/karpathy/status/2040470801506541998
 */
window.SITE_ARTICLES = window.SITE_ARTICLES || {};
window.SITE_ARTICLES["karpathy-llm-knowledge-bases"] = {
  originalTitle: "LLM Knowledge Bases (+ Idea File Follow-up)",
  author: "Andrej Karpathy (@karpathy)",
  publishedAt: "2026-04-03 / 2026-04-05",
  readingTime: "全文完整译文 · 含作者 5 条补充回复与 Idea File 续篇",
  sourceUrl: "https://x.com/karpathy/status/2039805659525644595",
  blocks: [
    {
      type: "cover",
      title: "用大模型构建个人知识库（LLM Knowledge Bases）",
      subtitle: "Andrej Karpathy 实操工作流全文 + Idea File 续篇：让 LLM 替你编译、维护与查询一座活的 Markdown 百科"
    },
    {
      type: "p",
      text: "最近我发现一种非常实用的工作方式：用大语言模型（LLM）围绕自己感兴趣的各类研究主题，搭建个人知识库。这样一来，我最近很大一部分 Token 消耗不再花在写代码和改代码上，而是花在**处理和编织知识**（以 Markdown 文件和图片形式存储）上。最新一代的大模型在这件事上已经做得相当出色。具体拆解如下："
    },
    {
      type: "diagram",
      kind: "karpathy-llm-wiki",
      caption: "Karpathy 的 LLM 个人知识库闭环：原始资料入库 → LLM 自动编译 Markdown 百科 → Obsidian 视图与深度问答 → 产出沉淀回百科并定期 Linting 健康检查"
    },

    { type: "h2", id: "data-ingest", text: "1. 数据采集与编译（Data ingest）" },
    {
      type: "p",
      text: "我先把各类原始资料（文章、论文、代码仓库、数据集、图片等）归档进一个 `raw/` 目录，然后让 LLM 增量式地“编译”出一座个人维基（Wiki）——本质上就是按目录结构组织起来的一批 `.md` 文件。"
    },
    {
      type: "p",
      text: "这座维基包含 `raw/` 里所有原始资料的摘要与双向链接（backlinks），接着 LLM 会把资料归类到各个核心概念下、为每个概念撰写词条文章，并把它们彼此互联起来。把网页文章转成 `.md` 文件时，我喜欢用 **Obsidian Web Clipper** 浏览器插件，然后再用一个快捷键把文章关联的所有图片全部下载到本地，这样我的 LLM 就能轻松直接读取和引用这些图片。"
    },

    { type: "h2", id: "ide-obsidian", text: "2. 前端视图（IDE）" },
    {
      type: "p",
      text: "我把 **Obsidian** 当作整个系统的“IDE 前端”，用来浏览原始资料、编译好的维基，以及派生出来的各类可视化图表。非常关键的一点是：**维基里的全部内容都是由 LLM 撰写和维护的，我几乎从不手动去编辑它。** 我还折腾了几个 Obsidian 插件，用来以不同形式渲染和查看数据（比如用 Marp 渲染幻灯片）。"
    },

    { type: "h2", id: "qa", text: "3. 复杂问答与研究（Q&A）" },
    {
      type: "p",
      text: "真正开始变得有意思的时刻，是当你的维基大到一定规模之后（例如我最近在做一个研究方向的库，大概有 ~100 篇文章、约 40 万字）：你可以对着这座维基向你的 LLM Agent 提出各种复杂研究问题，它会自己跑去翻查资料、综合推理并给出答案。"
    },
    {
      type: "p",
      text: "我原本以为自己得搬出花里胡哨的 RAG 架构，结果发现在这个中小规模下，LLM 自己就已经非常擅长维护索引文件和全库文档的简短摘要，能轻轻松松精准读到所有关键关联资料。"
    },

    { type: "h2", id: "output", text: "4. 衍生输出并反向沉淀（Output）" },
    {
      type: "p",
      text: "比起只在终端里看一堆纯文本回复，我更喜欢让它直接生成 Markdown 报告、演示文稿（Marp 格式）或者 `matplotlib` 图表，然后我再回到 Obsidian 里直观地查看。根据问题不同，你还可以想象出各种其他可视化输出形式。"
    },
    {
      type: "p",
      text: "很多时候，我会把这些高质量的查询结果再次“归档”回维基里，让它继续反哺后续的查询。这样一来，我自己的每一次探索和提问，都在持续为知识库**产生复利叠加**。"
    },

    { type: "h2", id: "linting", text: "5. 知识库健康检查（Linting）" },
    {
      type: "p",
      text: "我还会对着整座维基运行一些 LLM“健康检查”，比如：找出不同文档之间自相矛盾的数据、借助联网搜索补全缺失信息、发现值得新开词条的有趣关联点等等，以此增量清理维基、不断提升整体数据完整度。大模型在“建议你下一步该追问什么、该深挖哪条线索”这件事上表现得相当出色。"
    },

    { type: "h2", id: "extra-tools", text: "6. 随手造小工具（Extra tools）" },
    {
      type: "p",
      text: "我发现自己会顺手开发一些额外的小工具来处理这些数据。比如，我用 vibe coding 随手写了一个基于维基的极简本地搜索引擎——既可以在网页界面里自己直接搜，但更常见的是通过 CLI 把它作为工具交给 LLM 调用，用来支撑更大规模的深度查询。"
    },

    { type: "h2", id: "further", text: "7. 更进一步的探索（Further explorations）" },
    {
      type: "p",
      text: "随着知识库不断长大，一个很自然的想法就会冒出来：是不是可以结合合成数据生成 + 微调（finetuning），让你的 LLM 直接把这些知识“记在模型权重里”，而不仅仅依赖上下文窗口。"
    },
    {
      type: "quote",
      text: "一句话总结（TLDR）：从各类来源收集原始资料 → 由 LLM 自动编译成一套 .md 维基 → 由 LLM 调用各类 CLI 工具进行问答并持续增强维基 → 一切在 Obsidian 中直观浏览。你几乎不需要亲手写或改维基，那是 LLM 的领地。我觉得这里面藏着一款极其惊艳的新产品机会，而不只是一堆拼凑的个人脚本。"
    },

    { type: "h2", id: "author-replies", text: "作者在评论区的 5 条关键补充（4 月 3 日）" },
    {
      type: "ul",
      items: [
        "**关于自动化程度**：“目前还不是全自动流程。每份原始资料都是我亲手一份份加进去的，我始终保持在环路里（in the loop），尤其在早期阶段。跑过一阵子后，LLM 彻底摸清了这套模式，后面每新增一篇文档就轻松多了——我只需要说一句 `file this new doc to our wiki: (路径)` 就行。”",
        "**关于数据结构与 Schema**：“目前没有上复杂数据库，因为我想把它保持得超级简单扁平——本质上就是一个嵌套目录，里面放 `.md` 文件、`.png` 图片，外加少量 `.csv` 和 `.py` 文件，所有目录结构与规范都持续更新在 `AGENTS.md` 里。LLM 理解起来毫不费力。需要任何自定义功能时，随时 vibe code 一个小工具就行。”",
        "**关于产品灵感**：“哈哈，我这是在用 Twitter 顺手 vibe code 产品构想 :D”"
      ]
    },

    { type: "h2", id: "idea-file-followup", text: "续篇：Idea File 与“Prompt Request”（4 月 5 日）" },
    {
      type: "tweet_quote",
      author: "Andrej Karpathy (@karpathy)",
      date: "2026年4月5日 00:45",
      url: "https://x.com/karpathy/status/2040470801506541998",
      text: "哇，这条推文彻底刷屏了！\n\n我想把原推稍微打磨一下，以一份“Idea File（点子文件）”的形式分享出来。所谓 Idea File，核心理念是在 LLM Agent 时代，直接分享具体写死的代码或成品 App 意义已经变小了——你只需要分享清晰的想法蓝图，对方把这份文件丢给自己的 Agent，Agent 就能按他的具体需求定制并搭建出来。\n\n所以这里是我整理的 Gist 蓝图：gist.github.com/karpathy/442a6…（原推短链：https://t.co/NlAfEJjtJV）\n\n你可以直接把它交给你的 Agent，让它替你搭一套属于你自己的 LLM 维基并教你如何使用。我刻意保留了一点抽象与留白，因为这套思路可以往无数个方向延展；大家也可以在评论讨论区里改写或贡献自己的变体。"
    },
    {
      type: "tweet_quote",
      author: "Andrej Karpathy 追评 (@karpathy)",
      date: "2026年4月5日",
      url: "https://x.com/karpathy/status/2040473058834878662",
      text: "Peter Steinberger 跟我说，他希望未来的 PR 不再是 Pull Request，而是“Prompt Request（提示词请求）”。他的 Agent 完全有能力自己实现大多数点子——所以根本没必要把你的想法塞进免费版 ChatGPT 扩写成一团乱糟糟的 vibe code 再提一个 PR（而现在绝大多数开源 PR 正是这样）。"
    },
    {
      type: "note_box",
      text: "收录说明：本页完整收录 Karpathy 于 2026 年 4 月 3 日发表的《LLM Knowledge Bases》全文、作者在评论区关于 AGENTS.md 与人工在环的关键补充，以及 4 月 5 日关于“Idea File”与“Prompt Request”的续篇推文。"
    }
  ]
};
