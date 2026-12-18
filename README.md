# 野径 Fieldnote · 个人学习与成长社区（静态版）

一套零构建、零外部依赖、桌面与手机双端自适应的「纸感书房 / 独立杂志风」静态网站，用来持续沉淀 AI 工具（Skill / MCP）、AI 工程、AI 前沿、AI 视频与个人成长领域的优质开源项目、X 精选文章与视频。

## 快速预览

- **方式一（最简单）**：直接在访达中双击打开 `index.html` 即可在浏览器中完整预览（支持搜索、筛选、阅读抽屉、本地书签与学习进度）。
- **方式二（本地 HTTP 服务）**：
  ```bash
  python3 -m http.server 8080
  ```
  然后访问 `http://localhost:8080`。

## 目录结构

```text
├── index.html          # 站点入口页
├── css/style.css       # 纸感书房样式系统（含日间纸面 & 灯下夜读模式）
├── js/app.js           # 零依赖交互逻辑（筛选、搜索、抽屉、Hash 分享链接、书签导出）
├── data/
│   ├── site.js         # 站名、副标题、点缀色、投稿链接与更新日志
│   ├── items.js        # ★ 日常维护主文件：所有开源项目 / X 文章 / 视频
│   └── collections.js  # ★ 学习专题配置（按条目 id 编排顺序）
└── assets/
    └── favicon.svg     # 站点图标（视频本地封面图也可放在 assets/covers/ 下）
```

## 日常怎么维护内容？

1. **新增一条精选**：打开 `data/items.js`，参考文件顶部的注释模板，复制一段对象粘贴到 `window.SITE_ITEMS` 数组最前面保存即可。
2. **调整站名 / 点缀色 / 投稿链接**：打开 `data/site.js`：
   - 修改 `name`、`enName`、`subtitle` 即可更换品牌名；
   - 将 `accent` 改为 `"terracotta"`（印泥砖红）、`"pine"`（松烟墨绿）或 `"indigo"`（钢笔靛蓝）即可一键换色；
   - 将 `community.submitUrl` 换成你的 GitHub Issue 链接或飞书 / 腾讯收集表地址。
3. **新增或调整学习专题**：打开 `data/collections.js`，在 `itemIds` 中按阅读顺序填入 `data/items.js` 里的 `id`。

## 免费上线部署

因为是纯静态文件，以下任意方式都可以 1 分钟免费部署（手机和电脑随时访问）：

- **Cloudflare Pages**：将整个文件夹拖入 Cloudflare Pages，无需填写任何构建命令即可上线。
- **GitHub Pages**：推送到 GitHub 仓库 → Settings → Pages → 选择 `main` 分支根目录保存。
- **Vercel**：导入仓库，Framework Preset 选 `Other`，直接 Deploy。
