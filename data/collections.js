/**
 * 学习专题 / 路线单配置文件
 * 全部引用 data/items.js 中经过验证的真实收录条目。
 */
window.SITE_COLLECTIONS = [
  {
    id: "mcp-skill-starter",
    num: "01",
    title: "从零搭一套 MCP + Skill + 知识库个人工作流",
    subtitle: "结合 Codex 团队架构、Karpathy LLM 百科范式与官方 MCP 工具链",
    readingTime: "约 50 分钟",
    description:
      "按“搭建 4 角色 AI 研发团队 → 用 LLM 编译个人 Markdown 知识库 → 理解 MCP 边界 → 本地协议调试”四步，把日常高频动作沉淀成可复用的个人系统。",
    itemIds: [
      "trq212-claude5-context-engineering",
      "beamnxw-astra-dev-team",
      "karpathy-llm-knowledge-bases",
      "mcp-servers-workflow",
      "mcp-inspector-debug"
    ]
  },
  {
    id: "ai-video-from-zero",
    num: "02",
    title: "AI 视频从零到出片：开源工作台与代码级导演法则",
    subtitle: "Toonflow 无限画布工作台 + Fable 5.2 40 部成片沉淀的 9 条实战铁律",
    readingTime: "约 35 分钟",
    description:
      "两条互补路线一次吃透：用开源工作台 Toonflow 跑通短剧分镜管线，再用 Florence 的 9 条数字导演铁律把动效、阻尼、静帧质检和 X 导出标准彻底拿捏。",
    itemIds: [
      "gatsby-motion-engineering",
      "flxrnc-fable-motion-playbook",
      "toonflow-ai-video"
    ]
  },
  {
    id: "ai-engineering-field-guide",
    num: "03",
    title: "工程师的 AI 工程化实操书单",
    subtitle: "从 2x–100x 验证阶梯、4 角色团队编排到 Anthropic 五种可靠模式",
    readingTime: "约 55 分钟",
    description:
      "三篇含金量极高的工程长文：Addy Osmani 讲清验证体系与回滚率，@beamnxw 给出 15 分钟可落地的 7 文件团队模板，Anthropic 官方指南帮你避开过度复杂的框架陷阱。",
    itemIds: [
      "eladgil-ai-10x-2027",
      "addy-ambition-agent-bottleneck",
      "beamnxw-astra-dev-team",
      "anthropic-effective-agents-notes"
    ]
  },
  {
    id: "personal-growth-in-ai-era",
    num: "04",
    title: "AI 时代的个人成长与知识复利系统",
    subtitle: "先用 1 天重启身份与目标，再用大模型为自己编织终身复利的个人百科",
    readingTime: "约 40 分钟",
    description:
      "内功与外功的黄金组合：先读 DAN KOE 的《如何用 1 天重启人生》确立反愿景、愿景与每日杠杆，再对照 Karpathy 的《LLM 个人知识库》把每一次深度阅读和思考都变成会复利的资产。",
    itemIds: [
      "dravenip-make-money-ai-2027",
      "dankoe-fix-life-in-1-day",
      "georgemack-why-time-speeds-up",
      "karpathy-llm-knowledge-bases"
    ]
  }
];
