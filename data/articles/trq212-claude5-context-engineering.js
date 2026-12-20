/**
 * 完整中文译文：Thariq (@trq212) — The new rules of context engineering for Claude 5 models
 * 原文链接：https://x.com/trq212/status/2080710971228918066
 */
window.SITE_ARTICLES = window.SITE_ARTICLES || {};
window.SITE_ARTICLES["trq212-claude5-context-engineering"] = {
  originalTitle: "The new rules of context engineering for Claude 5 models",
  author: "Thariq (@trq212)",
  publishedAt: "2026-07-25 01:45",
  readingTime: "全文完整译文 · Anthropic Claude Code 团队一线总结",
  sourceUrl: "https://x.com/trq212/status/2080710971228918066",
  blocks: [
    {
      type: "cover",
      image: "./assets/articles/trq212-claude5-context-engineering/cover.jpg",
      title: "Claude 5 时代上下文工程新法则",
      subtitle: "为什么 Anthropic 删掉了 80% 的 Claude Code 系统提示词，以及如何重构你的 CLAUDE.md、Skills 与工具接口"
    },
    {
      type: "p",
      text: "我之前写过如何更好地[提示最新一代 Claude 5 模型](https://x.com/trq212/status/2073100352921215386)，以及如何通过迭代协作一步步发现你真正想造的东西。"
    },
    {
      type: "p",
      text: "但当你给 Claude 发一条消息时，你写的那句提示词其实只占它收到的上下文里很小的一部分。绝大部分上下文是从系统提示词（system prompt）、Skills、`CLAUDE.md` 文件、记忆（memory）以及其他来源拼装而成的。我们把这叫做**[上下文工程（context engineering）](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)**——无论你是使用 Claude Code，还是亲手搭建自己的 Agent，它对最终产出质量都有着决定性的影响。"
    },
    {
      type: "p",
      text: "与单次提示词不同，上下文会被反复通用于成百上千条完全不同的请求，因此不可能写得过于具体。在你根本不知道用户下一句会问什么的情况下，该如何写好这些通用指导与规范？"
    },
    {
      type: "p",
      text: "随着 Claude 自身能力不断演进，这件事往往出人意料地微妙。最近，我们在提示新一代 Claude 模型的方式上看到了一个巨大的跨越：**针对 Claude Opus 5 和 Claude Fable 5 这类模型，我们直接删掉了 Claude Code 超过 80% 的系统提示词，而在我们的代码评测集上没有任何可测量的性能损失。**"
    },
    {
      type: "p",
      text: "下面就是我们围绕这一代新模型总结出来的实战经验，以及你可以如何照着升级自己的上下文工程。我们也把这些最佳实践放进了 `claude doctor`——在 Claude Code 里运行 `/doctor` 命令，就能自动帮你给 Skills 和 `CLAUDE.md` 瘦身调优。"
    },

    { type: "h2", id: "unhobbling-claude", text: "给 Claude 松绑（Unhobbling Claude）" },
    {
      type: "p",
      text: "整体上我们发现，过去无论是在系统提示词里，还是在 `CLAUDE.md` 和 Skills 里，我们都在**过度束缚** Claude Code。"
    },
    {
      type: "p",
      text: "举例来说，当我们翻看自己内部使用 Claude Code 的真实会话记录时，经常会在同一次请求里看到好几条互相打架的指令——系统提示词写着“视情况保留文档注释”，某个 Skill 写着“绝对不要加注释”，而用户的请求又是“照着老版本做就行”。"
    },
    {
      type: "image",
      src: "./assets/articles/trq212-claude5-context-engineering/img-01-assembled-context.jpg",
      alt: "拼装后的上下文冲突示意图：system prompt、skills 与用户请求互相打架",
      caption: "原图 1 · 拼装后的上下文（the assembled context）：系统提示词、Skills 与用户请求最终会拼进同一份上下文，Claude 会读到全部内容并被迫费力调和其中的矛盾。"
    },
    {
      type: "p",
      text: "大多数时候，Claude 依然能领会用户真实意图并给出正确答案，但它必须花额外的心智去反复权衡这些重叠甚至冲突的指令，才能决定该怎么做。"
    },
    {
      type: "p",
      text: "虽然这些硬约束在老模型时代曾经是防止最坏情况的必要护栏，但现在我们发现，完全可以把其中很大一部分删掉，让新模型结合周围上下文自己做判断。"
    },
    {
      type: "p",
      text: "此外，如今的 Claude Code 拥有了丰富得多的工具体系。过去 Claude 只能把 `CLAUDE.md` 当作记忆、资料与规范的唯一容器；现在我们有了独立的记忆系统、Artifacts 和 Skills，Claude 可以用全新的方式跨会话按需加载与共享上下文。"
    },

    { type: "h2", id: "then-and-now", text: "过去 vs 现在：6 个已经过时的旧习惯" },
    {
      type: "p",
      text: "过去有不少上下文工程“最佳实践”，放在新一代模型面前已经变成了过时的迷思，具体包括以下六项转变："
    },
    {
      type: "image",
      src: "./assets/articles/trq212-claude5-context-engineering/img-02-then-and-now.jpg",
      alt: "过去与现在 6 项上下文工程范式对照图",
      caption: "原图 2 · 过去 vs 现在（Then and now）：给规则 → 给判断权；塞示例 → 做好接口设计；全塞进开头 → 渐进披露；反复重复 → 精简工具描述；手写进 CLAUDE.md → 自动记忆；简单文本规格 → 富媒介参考。"
    },

    { type: "h3", text: "1. 过去：给 Claude 写死规则 → 现在：让 Claude 自己做判断" },
    {
      type: "p",
      text: "刚推出 Claude Code 时，我们必须确保 Claude 不会闯大祸（比如乱删文件），这导致我们写了许多极其强硬、却并不总是正确的死规矩。比如以前的系统提示词里写过："
    },
    {
      type: "quote",
      text: "“写代码时：默认不写注释。绝不写多段 docstring 或多行注释块——最多一行短注释。除非用户明确要求，不要创建规划、决策或分析文档——直接基于对话上下文工作，不要产出中间文件。”"
    },
    {
      type: "p",
      text: "但在相当一部分请求里，这条死规矩反而是错的——比如用户自己就偏爱清晰文档，或者某段极度复杂的算法恰恰需要多行注释说明原理。对旧模型而言，撤掉护栏它写出的注释经常出错，我们只能接受这种取舍；但新模型已经具备了相当出色的判断力，不需要死规矩就能拿捏好分寸。"
    },
    {
      type: "p",
      text: "所以在新的系统提示词里，我们只写了一句：**“写出的代码应读起来与周围代码风格一致：匹配它的注释密度、命名风格与惯用写法。”**"
    },

    { type: "h3", text: "2. 过去：给 Claude 塞一堆示例 → 现在：把工具接口设计好" },
    {
      type: "p",
      text: "以前教模型用工具的头号铁律，就是往描述里塞大量使用示例。但在最新模型上，我们发现**塞太多示例反而会把模型框死在狭小的探索空间里**。"
    },
    {
      type: "image",
      src: "./assets/articles/trq212-claude5-context-engineering/img-03-todowrite-schema.jpg",
      alt: "TodoWrite 工具描述瘦身前后对比：从 9,100 字符冗长示例精简为清晰的枚举状态接口",
      caption: "原图 3 · 工具接口对比：过去长达 ~9,100 字符的“何时使用列表 + 完整案例” vs 如今极简清晰的 TodoWrite 接口（用 pending / in_progress / completed 枚举 + 一句“同时只保持一项 in_progress”即可自然约束行为）。"
    },
    {
      type: "p",
      text: "与其堆示例，不如把精力花在设计工具、脚本和文件结构本身：Claude 手里有哪些参数？怎样让参数本身更具表达力？就像上面 Todo 工具的例子，仅仅把 `status` 定义成 `pending`、`in_progress`、`completed` 三个枚举值，再配一句“同一时间只保留一个任务为 `in_progress`”，就已经把我们期望的用法表达得清清楚楚。"
    },

    { type: "h3", text: "3. 过去：把一切全塞在最前面 → 现在：使用渐进披露（Progressive Disclosure）" },
    {
      type: "p",
      text: "因为 Claude Code 专注编程，以前我们的系统提示词里一股脑塞进了极其详尽的代码审查和验证细则。绝大多数对话根本用不上它们，但用得上的时候又至关重要。"
    },
    {
      type: "p",
      text: "如今 Claude Code 已经非常擅长**渐进披露**——只在恰当的时机加载恰当的上下文。比如，我们把验证和代码审查拆分成了独立的 Skills，让 Claude Code 按需调用。"
    },
    {
      type: "p",
      text: "渐进披露不仅适用于 Skills，也适用于工具本身。我们有一批工具采用“延迟加载（deferred loading）”，Agent 只有真正需要时才通过 `ToolSearch` 搜索它们的完整定义，从而允许系统挂载更多工具（如 Task 类工具）而不提前占满上下文。"
    },
    {
      type: "p",
      text: "同样的原则直接适用于你自己的 `CLAUDE.md` 和 `Skill.md`。一个很常见的误区是把它们写成包罗万象的百科全书，生怕漏写一点 Claude 就找不到。更好的做法是[搭一棵按需加载的文件树，让模型在合适的时机自己去读](https://claude.com/blog/a-harness-for-every-task-dynamic-workflows-in-claude-code)。"
    },

    { type: "h3", text: "4. 过去：反复强调重复规则 → 现在：精简工具描述" },
    {
      type: "p",
      text: "早期 Claude 模型有时需要反复叮嘱，或者对上下文末尾的指令比开头更敏感，于是我们以前不得不在主系统提示词里写一遍工具说明，再在工具自身描述里重复一遍。现在我们把重复内容全删了，只把工具用法干净地留在工具描述里。"
    },

    { type: "h3", text: "5. 过去：手动往 CLAUDE.md 里记备忘 → 现在：自动记忆（Auto-memory）" },
    {
      type: "p",
      text: "我们以前鼓励大家按 `#` 快捷键手动把偏好和经验写进 `CLAUDE.md`。现在，Claude 已经会自动沉淀与当前工作和你个人习惯相关的记忆，不再需要把 `CLAUDE.md` 当记事本堆砌。"
    },

    { type: "h3", text: "6. 过去：纯文本简版规格 → 现在：富媒介参考（Rich references）" },
    {
      type: "p",
      text: "在规划模式下，Claude Code 过去重度依赖纯 Markdown 计划文件或仓库里的文本文档。但现在 Claude 已经能够驾驭复杂得多的参考物——除了纯文本，它可以直接参考由新 Artifacts 功能生成的完整 HTML 交互原型；你也可以直接给代码形态的参考，比如一套详尽的测试套件，或是另一座仓库里可供移植的参考函数。"
    },
    {
      type: "p",
      text: "**评分量规（Rubrics）** 是另一种极佳的参考形态：通过[动态工作流（dynamic workflows）](https://claude.com/blog/a-harness-for-every-task-dynamic-workflows-in-claude-code)拉起验证子代理并对照你的 Rubric，可以让 Claude 真正去检验和对齐你在某个领域的“品味”（例如什么才算一套好用的 API 设计）。"
    },

    { type: "h2", id: "applying-context", text: "如何落地到你自己的上下文堆栈" },
    {
      type: "p",
      text: "把以上所有法则串起来，你拼装出来的完整上下文堆栈应该长这样："
    },
    {
      type: "image",
      src: "./assets/articles/trq212-claude5-context-engineering/img-04-context-stack.jpg",
      alt: "6 层上下文堆栈结构图：Your prompt、References、System prompt、CLAUDE.MDs、Skills、Memory",
      caption: "原图 4 · 完整上下文堆栈（自上而下）：你的单次提示词 → @ 提及的富参考（文件/规格/原型/代码库/Artifacts）→ 系统提示词 → 轻量 CLAUDE.md → 按需 Skills → 自动记忆。"
    },
    {
      type: "ul",
      items: [
        "**系统提示词（System Prompt）**：与产品语境强绑定，告诉 Claude 自己身处什么产品、职责是什么。用 Claude Code 时你基本不用改它；但如果你在自建 Agent 底座（harness），这里值得倾注最多打磨。",
        "**`CLAUDE.md`**：保持极度轻量！简短交代仓库用途，把绝大部分 Token 花在**代码库里的隐蔽坑点（gotchas）**上（例如“所有类型声明必须统一放在某一个文件里，别散落各处”）。不要啰嗦那些 Claude 扫一眼目录结构就能自己看出来的显而易见的事。需要展开细节时使用渐进披露——比如有几套独特验收流程，就拆成独立的验证 Skill，在 `CLAUDE.md` 里留个指引即可。",
        "**Skills**：把 Skill 当成一份轻量索引指南，帮 Claude 在需要时快速找到信息。除极关键红线外避免过度束缚；如果某个 Skill 很长，尽量拆分成多个子文件做到渐进披露。最好的 Skill，沉淀的是**属于你、你的团队或你的产品独有的判断、经验与最佳实践**。",
        "**参考材料（References）**：善用 `@` 提及文件把深度上下文带入当前任务（规格文档、界面原型乃至整座参考代码库）。总体上优先给**代码形态的参考**，因为这是模型最精通的高保真语言——例如给一份 HTML 交互设计稿，效果通常远胜于一段文字描述或一张静态截图。"
      ]
    },

    { type: "h2", id: "try-simplifying", text: "动手给你的上下文做一次大扫除" },
    {
      type: "p",
      text: "就像我们给 Claude Code 删掉了 80% 的历史提示词一样，你的系统提示词、Skills 和 `CLAUDE.md` 很可能也该做一次彻底精简。可以直接运行新推出的 `claude doctor`（`/doctor`）让它自动帮你体检瘦身。如果想深入了解如何针对更前沿模型做提示工程，也可以继续阅读官方的 [Fable 实战野外指南（Fable field guide）](https://claude.com/blog/a-field-guide-to-claude-fable-finding-your-unknowns)。"
    },
    {
      type: "tweet_quote",
      author: "Thariq 补充回复 (@trq212)",
      date: "2026年7月25日",
      url: "https://x.com/trq212/status/2081043974450450775",
      text: "另外补充一个细节（之前初稿里有写后来删掉了）：我们现在会针对不同代际的模型使用各自独立的系统提示词，而不是所有模型共用同一份。"
    },
    {
      type: "note_box",
      text: "收录说明：本页为 Anthropic Claude Code 团队成员 Thariq (@trq212)《The new rules of context engineering for Claude 5 models》逐段完整中文译文，完整保留全部 5 张官方原图与外链（点击任意图片可放大查看）。"
    }
  ]
};
