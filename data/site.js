/**
 * 站点基础配置文件
 * 修改这里的站名、副标题、点缀色或投稿链接，刷新 index.html 即可生效。
 */
window.SITE_CONFIG = {
  // 站名与刊头信息
  name: "野径",
  enName: "FIELDNOTE",
  subtitle: "人工筛选的 AI 实践笔记与成长书房",
  issueLabel: "Vol.12",
  siteUrl: "", // 部署后可填你的正式域名，留空则自动使用当前页面地址

  // 默认主题点缀色：可选 "terracotta"(印泥砖红 #B44B32) | "pine"(松烟墨绿 #245546) | "indigo"(钢笔靛蓝 #284B7A)
  accent: "terracotta",

  // 侧边栏简短介绍（建议 2-3 句，保持真诚克制）
  sidebarIntro:
    "一份慢节奏的 AI 实践与个人成长精选目录。只收录真正读完、跑通或反复回看的开源项目、X 精华与优质视频，每条皆附真人评注。",

  // 五大内容领域定义（顺序即页面展示顺序）
  topics: [
    { id: "all", label: "全部", shortLabel: "全部" },
    { id: "tools", label: "AI 工具 · Skill/MCP", shortLabel: "AI 工具" },
    { id: "engineering", label: "AI 工程", shortLabel: "AI 工程" },
    { id: "frontier", label: "AI 前沿", shortLabel: "AI 前沿" },
    { id: "video", label: "AI 视频", shortLabel: "AI 视频" },
    { id: "growth", label: "个人成长", shortLabel: "个人成长" }
  ],

  // 三大内容形态定义
  formats: [
    { id: "all", label: "全部形态", shortLabel: "全部" },
    { id: "project", label: "开源项目", shortLabel: "开源" },
    { id: "post", label: "X 精选", shortLabel: "X 精选" },
    { id: "video", label: "优质视频", shortLabel: "视频" }
  ],

  // 侧边栏常驻推荐标签（点击可直接筛选）
  featuredTags: ["Agent", "AI工程", "AI视频", "个人成长", "知识库", "MCP", "工作流"],

  // 投稿 / 共建配置（把 submitUrl 换成你的 GitHub Issue 链接或飞书/腾讯表单地址即可）
  community: {
    submitUrl: "https://github.com", // 替换为你的 GitHub Issues 或在线表单链接
    submitButtonText: "前往提交推荐 ↗",
    email: "", // 可选：留一个接收投稿的邮箱，例如 "hello@example.com"
    manifesto: [
      "信息流每天都在制造焦虑，每隔几天就会冒出号称“颠覆一切”的新工具。这里不做全网抓取的 AI 导航大全，也不搬运二手资讯。",
      "我们只做一件朴素的事：把真正自己读完、亲手跑通、或者隔了三个月还值得翻出来重看的开源项目、X 长文与优质视频，按领域和专题慢慢收进这间书房。",
      "每一条收录都附有简短的真人评注——写清楚它究竟解决了什么问题、适合什么阶段的人、以及哪一段最值得花时间。"
    ],
    principles: [
      {
        title: "只收真用过、真看过的",
        desc: "不靠标题党凑数，开源项目至少确认代码结构清晰可用，文章与视频至少提取出可复用的核心判断。"
      },
      {
        title: "重脉络，不重堆积",
        desc: "把分散的链接整理进「学习专题」，让周末有 2 小时空闲的人可以按顺序系统吃透一个方向。"
      },
      {
        title: "保持阅读的安静",
        desc: "无弹窗、无诱导注册、无悬浮挂件；无论在电脑宽屏还是通勤路上的手机，点开就能直接看。"
      }
    ],
    changelog: [
      { date: "2026-12-17", note: "Vol.12 更新：新增 MCP + Skill 工作流实践、Context Engineering 备忘与 AI 短片一致性拆解。" },
      { date: "2026-12-10", note: "整理上线 4 份基础学习专题路线，支持本地记录阅读与学习勾选进度。" },
      { date: "2026-12-01", note: "野径书房初版静态站启动，确定开源项目 / X 精选 / 优质视频三类编目规范。" }
    ],
    contributors: ["站长", "林间影像笔记", "早期共学读者"]
  },

  footerNote: "人工筛选 · 慢节奏更新 · 愿你在此少刷焦虑，多做真事"
};
