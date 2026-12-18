/**
 * 完整中文译文：Florence (@flxrnc) — The Fable 5.2 Motion Playbook: One Prompt, One Film
 * 原文链接：https://x.com/flxrnc/status/2120207374250049675
 */
window.SITE_ARTICLES = window.SITE_ARTICLES || {};
window.SITE_ARTICLES["flxrnc-fable-motion-playbook"] = {
  originalTitle: "The Fable 5.2 Motion Playbook: One Prompt, One Film",
  author: "Florence (@flxrnc)",
  publishedAt: "2026-11-11 01:30",
  readingTime: "全文完整译文 · 约 19 分钟阅读",
  sourceUrl: "https://x.com/flxrnc/status/2120207374250049675",
  blocks: [
    {
      type: "cover",
      title: "Fable 5.2 动态影像实战手册：一条提示词，一部短片",
      subtitle: "从 40 部成片中沉淀的 9 条导演级铁律 · 每一个提示词、每一组参数与完整代码工作流"
    },
    {
      type: "quote",
      text: "原帖导语（@flxrnc）：Fable 5.2 可以凭一条提示词做出一部短片，但大多数短片过一天就会被人遗忘。把提示词写更长救不了它，问题出在你怎么“导演”它。我从 40 部成片里拆出了 9 条实战教训，附上全部提示词、设置与精确数字。"
    },
    {
      type: "p",
      text: "我会教你如何用 Fable 5.2 做出真正的精品。继续往下看。"
    },
    {
      type: "p",
      text: "Fable 5.2 能做短片，但大多数人拿它做出来的都是转眼就被遗忘的平庸之作。下面教你怎样避开平庸：发布周的 9 条核心教训，加上我在 40 部成片里踩坑踩出来的硬规矩。"
    },
    {
      type: "p",
      text: "全篇包含 6 段短循环样片，每一段都附有完整提示词。读完这篇，你再也不会导出画面卡死、主角小得像个点、或者接缝卡顿的废片。"
    },
    {
      type: "p",
      text: "先从官方发布公告说起："
    },
    {
      type: "tweet_quote",
      author: "Claude (@claudeai)",
      date: "2026年11月10日",
      url: "https://x.com/claudeai/status/2119867114450268322",
      text: "正式推出 Claude Fable 5.2 与 Claude Mythos 5.2，专为攻克最具挑战性的技术难题而设计。它们能在众多领域与你协作完成极具野心的项目，并在编程、推理与视觉方面带来显著提升。"
    },
    {
      type: "p",
      text: "Anthropic 自己的 Claude Fable 5.2 发布页上有一行大多数人一滑而过的标题：**“为 3D、硬件与动态影像而生（Design for 3D, hardware, and motion）。”** 上线前 30 小时里，社区里就晒出了从零手写的 FPS 游戏（8 小时、约 $550）、471 个代码绘制的 3D 世界、根据孩子画作通宵做出的 12 关游戏，以及一部 49 分钟的动画电影。几乎没人贴出完整提示词、effort 设置和真实账单——这篇文章全部给你摊开。"
    },
    {
      type: "p",
      text: "如果你只读到这里，这 9 条教训就是全部精华："
    },
    {
      type: "ul",
      items: [
        "**推理力度（Effort）**：跑 `High`，别跑 `Max`。Max 想得更久、花钱贵约 3 倍，但效果并不稳定比 High 好。",
        "**精确数字（Numbers）**：每把一个形容词替换成一个具体数字，成片都会肉眼可见地变好。",
        "**弹簧物理（Springs）**：一个数字——阻尼比（damping ratio）——决定了角色落地的全部质感。",
        "**动态质检（Motion QA）**：只看静帧截图的模型会放行一部全程画面卡死的片子。必须让它真正测量画面运动。",
        "**收尾完成（Finishing）**：先把时间轴写死，再明确告诉 Fable 什么才叫“完成”。",
        "**提示词风格（Prompt style）**：Fable 遵守规则太一丝不苟了。规则要写得更少、但更精准。",
        "**驱动 Blender**：Fable 可以用脚本无头驱动 Blender，给你的吉祥物缝一整套戏服。",
        "**多 Agent 团队（Agent teams）**：小 Agent 能拯救大项目，前提是审查者不能是当初写代码的那位。",
        "**额度控制（Limits）**：Fable 烧额度极快。日常迭代用 `Medium`，正式成片构建再用 `High`。"
      ]
    },
    {
      type: "p",
      text: "全程不需要 After Effects。只需要一个 HTML 文件、一个浏览器和一段提示词。由吉祥物 Clawd 担任全部主角。"
    },

    { type: "h2", id: "opening-shot", text: "开场样片：音符太多的钢琴家（39.18 秒无缝循环）" },
    {
      type: "p",
      text: "一位系着领结的迷你钢琴家，在一架巨型音乐会三角钢琴上踩着琴键演奏格里格的《山魔王的宫殿》，每跳一下踩响一个音符。音符越落越快，他跑不过来，乐曲崩盘，他孤零零坐在一个悲伤的琴键上陷入寂静。那枚琴键的琴槌把藏在琴弦里打盹的小帮手弹飞了出来。乐曲重归完整，8 个 Clawd 在 284 bpm 的狂飙节奏里一起飞奔踩键，全场 308 个座位的观众全体起立高呼安可（Encore）。"
    },
    {
      type: "p",
      text: "硬核账单与技术参数："
    },
    {
      type: "ul",
      items: [
        "**39.18 秒，60 fps 共 2,351 帧**，首尾无缝循环",
        "**2,039 词**主提示词，外加 **24 轮**跟进微调",
        "**496 个音符**，每一次跳跃、琴键下压与切镜全部由音符表自动算出",
        "**172 → 284 bpm**：速度线性递增，剪辑切镜频率同步加速",
        "**0 个音频采样文件**：钢琴音色与全部音效 100% 由代码合成"
      ]
    },
    {
      type: "quote",
      text: "让整部短片成立的只有一个核心思想，也是全篇最值钱的一句话：乐谱就是总时钟（The score is the clock）。一张音符列表驱动万物——每一次跳跃都精准落在对应音符的帧上，画面和音乐永远不可能错拍，全程没有任何一处时间轴是手工微调的。"
    },
    {
      type: "code",
      label: "开场样片核心提示词（可直接复用结构）",
      text: "MUSIC: one list of notes is the master clock: every hop, key press, bar and cut is computed from it.\nGrieg, In the Hall of the Mountain King (1875, public domain), arranged for one piano, 4/4.\nTempo ramps linearly inside each section, 172 bpm at the start, 284 at the peak: the tempo IS the story.\n\nBEATS: a tiny pianist has to stomp a piece on a colossal grand, the notes fall faster than one Clawd\ncan run, help flies out of the piano, and then the crowd shouts encore. Every note = one closed-form hop\nwhose landing frame is the note's time; the key goes down under him; squash on landing, lean into\ntravel, legs run. Something new every 2-4 s.\n\nFALLING NOTES: glowing rounded bars falling out of the dark at a constant 10 m/s. Bar length =\nduration x speed. They land in a plane at the BACK of the keys, so they can never touch a Clawd.\nA bar lands 5 frames before the foot.\n\nFORMAT: one self-contained HTML file, three.js, 1920x1080, 60 fps, 39.18 s = 2351 frames, a seamless\nloop: the last frame flows into frame 0 (pose, velocity, bar height, camera, light). Every frame is a\npure seeded function of the frame number, so any frame can be drawn alone."
    },
    {
      type: "p",
      text: "注意这一句：“音符条落在琴键后方的平面上，因此永远不可能碰到奔跑的 Clawd。”一句架构设计，直接把穿模 Bug 从根子上消灭了。"
    },
    {
      type: "p",
      text: "**后续追问往往比初始提示词更重要。** 在 24 轮微调里，下面这 5 条原话起了最大作用："
    },
    {
      type: "ul",
      items: [
        "“Clawd 在 2、7、8、13、19、20、21、29、30、31 秒小得像个点。这是一部关于角色的电影。把机位降到琴键高度，让琴键变成一条巨型跑道。在 1080p 下主角宽度至少 170 px，八人同框时至少 95 px。”",
        "“在手机屏幕大小下根本看不出他是钢琴家。领结必须是第一眼焦点：领结放大 2.2 倍、结扣紧贴嘴下方，加一层缎面高光。”",
        "“他的脸必须清晰锐利：现在他的脸糊成了一堆残影。景深焦点每一帧都要紧跟主 Clawd 的真实位置，并限制他自身的动态模糊，保证表情清楚可读。”",
        "“跳跃在空中要略作缓停，把更多帧留给落地姿态附近，这样高速运动下脸也能看清楚。”",
        "“音乐厅全景机位不对：钢琴平行摆着，观众根本没在看钢琴。改从舞台视角单拍观众席，让观众正对镜头。”"
      ]
    },
    {
      type: "p",
      text: "第一条是整部短片最关键的修复。第一轮静帧几乎永远拍得太广，把小主角拍成一个点。从第一天起就给每个镜头写死主角最小像素宽度，并强制 Agent 逐个测量汇报。"
    },

    { type: "h2", id: "first-loop", text: "10 分钟做出你的第一段无缝循环（6 步实操）" },
    {
      type: "p",
      text: "在讲 9 条教训之前，先亲手跑通第一段循环：粘贴 1 段提示词、跑 1 个脚本、过 2 道检查、1 步导出。"
    },
    { type: "h3", text: "第 1 步：选对模型与 Effort 力度（需 Claude Code v2.1.321+）" },
    {
      type: "code",
      label: "Claude Code 模型与力度配置",
      text: "claude --model fable                    # 或在会话中输入 /model fable\n/effort high                            # 保存 High 为默认；在裸 /effort 滑块里按 s 仅限本次会话\nexport CLAUDE_CODE_EFFORT_LEVEL=high    # 优先级最高，适合脚本调用"
    },
    {
      type: "p",
      text: "务必避开两个坑：① 旧版配置里的顶层 `effortLevel` 只对老模型生效，Fable 5.2 默认从 `Medium` 起步，除非你用 `/effort` 重新保存；② 执行过 `/model fable` 之后，后续 `claude -p` 批处理脚本会自动继承 Fable 并在不提示确认的情况下扣费，**务必在每个脚本里显式写死 `--model`**。API 定价：输入 $8 / 百万 Token，输出 $40 / 百万 Token，1M 上下文，128K 输出，思考模式常开。"
    },
    { type: "h3", text: "第 2 步：立下纯函数渲染契约（Contract）" },
    {
      type: "p",
      text: "每部短片都对外暴露一个纯函数，让 Agent 能够单独抽取任意一帧自检并修复："
    },
    {
      type: "code",
      label: "window.renderAt(t) 确定性渲染契约",
      text: "window.renderAt = (t) => {             // 精确绘制第 t 秒的画面\n  updateEverythingFrom(t);             // 不依赖实时时钟、无 Math.random、无跨帧累积状态\n  renderer.render(scene, camera);\n};\nconst live = !new URLSearchParams(location.search).has(\"render\");\nif (live) renderer.setAnimationLoop(ms => renderAt((ms / 1000) % DURATION));\nwindow.__ready = true;                 // 必须在字体、模型与贴图全部加载完毕后置为 true"
    },
    { type: "h3", text: "第 3 步：粘贴起手式提示词" },
    {
      type: "p",
      text: "在空文件夹打开 Claude Code，把下面这段提示词连同第 2 步的契约代码一并发送给 Fable 5.2（换掉里面的名词，保留数字即可复用）："
    },
    {
      type: "prompt",
      label: "8 秒无缝循环起手式提示词（可直接复用）",
      text: "Make film.html: one self-contained HTML file, three.js, 1920x1080, 60 fps, an 8 s seamless loop = 480 frames.\nSUBJECT   a small orange mascot hops up four crates of rising height and back down to the floor: 8 hops.\nTIME      120 BPM, frames per beat = 60 x 60 / 120 = 30. One landing every 2 beats, on the beat frame.\nPALETTE   background FBFAF6, ink 0E0E10, one accent D97757 for the mascot.\nMOTION    every hop is a closed-form function of t, no state carried between frames. Crouch 1.2x0.75,\n          takeoff 0.85x1.28, landing 1.25x0.75, volume kept. Each landing settles on a spring, damping 0.5.\nCAMERA    50 mm, shallow depth of field, focus follows his real depth. He is at least 170 px wide at 1080p.\nBANS      glow orbs, purple gradients, fade-in on everything, any on-screen text.\nCONTRACT  use the renderAt code below as written: renderAt(t) draws time t, __ready only after loading.\nLOOP      frame 479 flows into frame 0: pose, velocity, camera, light.\nQA        stills at 0.5, 1.8, 3.0, 4.6 s; his width in pixels; seek check: frame 300 cold = after frame 299.\nDone means film.html loops in the browser and every QA check passes. Report each check with its number."
    },
    { type: "h3", text: "第 4 步：在 GPU 上逐帧渲染成 MP4（绝不录屏丢帧）" },
    {
      type: "code",
      label: "render.py · Playwright 无头 GPU 逐帧渲染管道",
      text: "# pip install playwright imageio-ffmpeg  &&  playwright install chromium\nimport asyncio, subprocess, imageio_ffmpeg\nfrom playwright.async_api import async_playwright\n\nURL, SECS, FPS, W, H = \"http://127.0.0.1:8000/film.html?render=1\", 8, 60, 1920, 1080\nGPU = [\"--enable-gpu\", \"--ignore-gpu-blocklist\", \"--use-angle=d3d11\"]   # Mac 改用: --use-angle=metal\n\nasync def main():\n    ff = subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(), \"-y\", \"-f\", \"image2pipe\", \"-r\", str(FPS),\n        \"-i\", \"-\", \"-c:v\", \"libx264\", \"-preset\", \"slow\", \"-crf\", \"16\", \"-pix_fmt\", \"yuv420p\",\n        \"-movflags\", \"+faststart\", \"film.mp4\"], stdin=subprocess.PIPE)\n    async with async_playwright() as p:\n        browser = await p.chromium.launch(args=GPU)\n        page = await browser.new_page(viewport={\"width\": W, \"height\": H})\n        await page.goto(URL)\n        await page.wait_for_function(\"window.__ready === true\")\n        for i in range(SECS * FPS):                 # 只渲染 0 到 N-1 帧，绝不渲染第 N 帧\n            await page.evaluate(f\"window.renderAt({i / FPS})\")\n            ff.stdin.write(await page.screenshot(type=\"png\"))\n        await browser.close()\n    ff.stdin.close(); ff.wait()\n\nasyncio.run(main())"
    },
    {
      type: "p",
      text: "把脚本存为 `render.py` 放在 `film.html` 同级目录，先起一个 `python -m http.server 8000`，再在第二个终端跑 `python render.py`。想要电影级动态模糊？每帧渲染 8–32 个子帧求平均即可——开场《安可》短片在 0.45 快门下用了 32 子帧，在 RTX 4060 Ti 上渲染 2,351 帧耗时约 19 分钟。"
    },
    { type: "h3", text: "第 5 & 6 步：静帧卡死检测与 X 平台规范导出" },
    {
      type: "code",
      label: "FFmpeg 卡死检测 + X 平台发布导出命令",
      text: "# 1. 画面静止卡死检测（出现任何未预期的 freeze_start 都是 Bug）\nffmpeg -i film.mp4 -vf freezedetect=n=-60dB:d=0.5 -map 0:v:0 -f null -\n\n# 2. 导出 X 平台可直接流畅播放的 H.264 成片\nffmpeg -i film.mp4 -c:v libx264 -profile:v high -pix_fmt yuv420p -r 60 -crf 18 \\\n       -c:a aac -b:a 192k -movflags +faststart film_x.mp4\n\n# 3. 务必在 AAC 编码之后测量最终上传文件的响度与真峰值\nffmpeg -i film_x.mp4 -af ebur128=peak=true -f null -"
    },

    { type: "h2", id: "lesson-1", text: "铁律 1 · 推理力度：High 完胜 Max" },
    {
      type: "quote",
      text: "Max 曾经一口气思考了 128,000 个 Token，最后什么也没画出来。"
    },
    {
      type: "p",
      text: "书桌版《龟兔赛跑》：HIGH 踩着节拍轻快跳过一支支铅笔撞线，MAX 坐下来深思，思考气泡一路膨胀到 `32K → 64K → 128K` 把自己拎上天再炸掉。这不是段子，而是发布周真实发生的事："
    },
    {
      type: "ul",
      items: [
        "Simon Willison 用全部 5 个力度让 Fable 5.2 画他经典的“骑自行车的鹈鹕”：`Xhigh` 画得最好，而 `Max` 耗尽 128,000 思考 Token 后直接返回空白。",
        "Artificial Analysis 实测 `Max` 吐出第一个正文 Token 要等 216 秒。",
        "综合基准上，`High` 与 `Xhigh` 同分（62 分），`Max` 仅高 3 分（65 分）；但单任务成本分别是 `High` $9.08、`Xhigh` $14.83、`Max` $26.54。",
        "系统卡摘要的 Agent 编程跑分也是同样曲线：`High` 45.3、`Xhigh` 49.1、`Max` 45.7——Max 甚至低于 Xhigh。"
      ]
    },
    {
      type: "table",
      headers: ["力度档位", "单任务参考成本", "最佳使用场景"],
      rows: [
        ["Low", "$3.10", "改名、极小修改、快速换色"],
        ["Medium", "$3.80", "分镜构思、静帧调试、讨论单个镜头"],
        ["High", "$9.08", "从零构建整部短片、无人值守长跑（主力推荐）"],
        ["Xhigh", "$14.83", "最硬核的 3D 场景，仅当 High 明确不达标时再升档"],
        ["Max", "$26.54", "视觉创作几乎永远不需要"]
      ]
    },
    {
      type: "p",
      text: "最省钱的绝招是**在同一个长对话中途切换 Effort**（且能保住 Prompt Cache 缓存）：在 Claude Code 里先用 `/effort medium` 磨分镜和静帧，定稿后敲一句 `/effort high` 再让它正式构建。**教训：High 赢得比赛，Max 只会想太多。**"
    },
    {
      type: "code",
      label: "样片 1 完整提示词（HIGH vs MAX 书桌跨栏赛）",
      text: "Two Clawds race across a desk at golden hour: HIGH trots to the ribbon while MAX thinks so hard his thought bubble carries him away.\n\n10.0 s seamless loop, 1920x1080, 60 fps (600 frames), 120 BPM, beat = 0.5 s. Walnut desk, 2 paper lanes, 5 pencils on erasers as hurdles, red ribbon #B5162B between a cream #E9E2D3 and a teal #1D5961 mug. Sun #FFBD7E at 17 degrees. Clawd #D97757 measured on lit pixels per shot. Bibs in Bahnschrift Bold: \"HIGH\", \"MAX\".\n0.00-0.75 s (f0-45): both crouch at squash 0.90, bouncing on each beat. 0.75 s (f45): starter pistol flash. HIGH trots at 1.8 m/s, 4 steps per second, hopping 0.55 m over a pencil on every beat from 2.5 s (f150) to 6.5 s (f390). MAX sits at 1.2 s (f72), squash 0.80. His bubble springs in at 1.62 s (damping 0.45), \"thinking 32K...\" in Segoe UI Semibold, swells at 4.0 s (64K) and 6.0 s (128K), ratio 0.35. 6.05-6.6 s: it lifts him 0.45 m, wobbles at 31 rad/s. 7.0 s (f420): POP, he falls at 22 m/s2 onto his bottom at 7.3 s (f438), squash 0.76, spiral eyes. 8.0 s (f480): HIGH breaks the ribbon, star eyes, confetti from both mugs. 35/50 mm lenses, 7 shots, focus follows the subject, 16 subframes, 0.45 shutter.\nBanned: logos, handles, zooms, whip pans, Clawd under 170 px wide."
    },

    { type: "h2", id: "lesson-2", text: "铁律 2 · 精确数字：把每一个形容词都换成数字" },
    {
      type: "quote",
      text: "Fable 5.2 读不懂什么叫“高级感（premium）”，但它完全读得懂 roughness 0.38。"
    },
    {
      type: "p",
      text: "《乌鸦喝水》版寓言：Clawd 够不着水罐里的水，于是往里丢石子——每颗石子上都写着一个精确数字：`0.38`、`3200 K`、`35 mm`、`0.5`、`60 fps`。每投进一颗数字石子，水位就涨高一格。你的提示词就是水罐：形容词只能让水留在罐底，精确数字才能把水抬到罐口。"
    },
    {
      type: "table",
      headers: ["模糊形容词（避用）", "模型默认脑补出的平庸套路", "换成精确导演数字"],
      rows: [
        ["高级感（premium）", "一切东西都泛着廉价反光", "`roughness 0.38, clearcoat 0.35`"],
        ["酷炫（cool）", "千篇一律的蓝光", "`key 3200 K, rim 7500 K`"],
        ["现代感（modern）", "缓慢推镜头", "`35 mm, f/2.8, cut on the beat`"],
        ["丝滑（smooth）", "默认 ease-in-out", "`cubic-bezier(0.16, 1, 0.3, 1)`"],
        ["有弹性（bouncy）", "随机乱弹过冲", "`spring, damping 0.5, 2 bounces`"],
        ["快剪（fast cuts）", "机械每秒一刀", "踩拍切镜：`frames per beat = fps × 60 / BPM`"]
      ]
    },
    {
      type: "p",
      text: "一个导演级动态提示词，每次都离不开这 **10 颗数字石子**，外加一套固定的镜头参数清单："
    },
    {
      type: "code",
      label: "10 项导演数字模板 + 镜头规则清单",
      text: "SUBJECT   one idea per shot: \"Clawd lands on the tall crate on the frame the note hits\"\nTIME      8 s loop, 60 fps = 480 frames, 1920x1080\nPALETTE   exact hex: background FBFAF6, ink 0E0E10, one accent D97757\nTYPE      face, weight, size, tracking: Archivo 800, 96 px, -0.04 em\nSHOTS     what moves, from which frame to which frame\nEASING    a curve, not an adjective: cubic-bezier(0.16, 1, 0.3, 1)\nHOLDS     still while it is read: 0.3 s per word + 0.5 s\nBANS      the defaults you hate: glow orbs, purple gradients, fade-in on everything\nQA        the stills to check before it says done: 0.5, 1.8, 3.0, 4.6 s\nLOOP      frame 479 flows into frame 0\n\n# 镜头清单（每部片必贴）\nLENSES    35 mm for the room, 50 mm for the action, 85 mm for the face. Shallow depth of field.\nFOCUS     follows the hero's real depth on every frame, never a fixed distance.\nHERO      at least 170 px wide at 1080p in every main shot. Measure it per shot, report the numbers.\nCUTS      energy comes from cuts on the beat, never from zooms or whip pans.\nHOLDS     a beautiful angle lasts a whole beat before the next cut.\nIMPACT    comedy and catastrophe play in one locked frame; shake the camera only on the impact.\nTEXT      fully in frame or fully out. Never half cut.\nENDING    the last frame is the image. No end line under it."
    },
    {
      type: "code",
      label: "样片 2 完整提示词（乌鸦喝水 · 数字石子）",
      text: "Make a 10 s seamless loop where Clawd plays the crow from the fable, and every pebble he drops is a number.\n\n1920x1080, 60 fps, 600 frames, three.js, renderAt(t) pure in t. Oak kitchen table, 3200 K window light. A 22 cm glass pitcher (Fresnel alpha 0.035 to 0.55; water with real transmission, ior 1.333, tint #86CFD6) holds 5.2 cm of water. Clawd #D97757, 12 cm tall, on 4 books at the rim: tiptoe, peering in, sad until 1.4 s, eureka at 1.42 s. Beside him a wooden chute with 5 slate pebbles painted in Inter 800, #F4ECDC: 0.38, 3200 K, 35 mm, 0.5, 60 fps. 72 bpm. He taps one per beat with his nub; it flips, hangs 0.08 s facing the lens, plunks on beats 3 to 7 (2.50, 3.33, 4.17, 5.00, 5.83 s). Each plunk lifts the water one step on a spring (damping 0.42, 15 rad/s) with ripples and a rising marimba note F5 A5 C6 E6 G6. Rim at 5.83 s: star eyes, 2 cm hop. 6.9 to 7.9 s he leans in and sips (squash 0.975 to 1.025 at 3.2 Hz, blush), bliss at 8.0 s. 8.55 to 9.55 s the water drains, pebbles pop back. Lenses 50, 85, 40, 35, 70 mm, f/8 to f/14, cuts on action, 16 subframes, 0.45 shutter.\nBanned: zooms, whip pans, logos, any text except the five numbers."
    },

    { type: "h2", id: "lesson-3", text: "铁律 3 · 弹簧物理：一个阻尼比决定全部落地手感" },
    {
      type: "quote",
      text: "“Q 弹（Bouncy）”只是一种情绪，而 `0.5` 是一条精确指令。"
    },
    {
      type: "p",
      text: "三个 Clawd 同时落到标着 `1.0`、`0.8`、`0.5` 的底座上，身后的粉笔黑板实时画出各自的高度曲线：`1.0` 落地纹丝不动、神情严肃；`0.8` 轻轻回弹一下、颇为满意；`0.5` 弹两下咯咯笑、还偷跳了额外一下。三者没有对错，只是对应不同用途："
    },
    {
      type: "code",
      label: "弹簧阻尼比速查 + 解析式防漂移必贴规则",
      text: "ratio = c / (2 * sqrt(k * m))      # 弹簧阻尼比（damping ratio）\n\n1.0   无过冲回弹      UI 界面、文字、任何供人阅读的元素\n0.8   轻微回弹一次    产品展示、卡片、Logo\n0.5   回弹两次        角色、吉祥物、喜剧表演\n\n# 每条动态提示词必贴（确保跳帧渲染与连续预览完全一致）：\nEvery spring is a closed-form function of t, damping ratio as written, no integration across frames."
    },
    {
      type: "p",
      text: "其余让动效立刻显出专业设计感的黄金数字："
    },
    {
      type: "ul",
      items: [
        "**入场缓动**：`cubic-bezier(0.16, 1, 0.3, 1)`；**退场缓动**：`cubic-bezier(0.7, 0, 0.84, 0)`，时长比入场短 40%–50%",
        "**弹出（Pop）**：`cubic-bezier(0.34, 1.56, 0.64, 1)`",
        "**UI 微反馈**：100–200 ms；**主角登场**：600–900 ms",
        "**交错延迟（Stagger）**：字母 1 帧、单词 60–120 ms、列表项 40–80 ms；**动作重叠**：下一个动作在上一个完成 30%–50% 时切入",
        "**挤压与拉伸（保持体积守恒）**：下蹲 `1.2×0.75`、起跳 `0.85×1.28`、落地 `1.25×0.75`；**跟随滞后**：手臂滞后 4 帧，尾巴与领结滞后 6 帧",
        "**节拍网格**：`每拍帧数 = fps × 60 / BPM`（120 BPM @ 60 fps = 30 帧）"
      ]
    },
    {
      type: "code",
      label: "样片 3 完整提示词（1.0 / 0.8 / 0.5 三阻尼比对照）",
      text: "Three identical drops, three damping ratios, three completely different landings.\n\n10.0 s seamless loop, 1920x1080, 60 fps. Three Clawds (#D97757) on cream plinths (#D9CDB8) painted \"1.0\", \"0.8\", \"0.5\" in navy #1F2B48 Arial Black, teal wall #3A6064, a slate chalkboard #1D2723 behind each.\n0.00 s: all three already falling from a 1.7 m apex, gravity 14 m/s2, touching down together on frame 14.\nEach contact drives a squash spring, omega 24 rad/s, damping ratio = the label, 0.033 squash per m/s of impact (1.0 bottoms at 0.77, 0.5 at 0.66). Rebounds keep 0 / 7 / 24 percent of height: 1.0 lands dead still (stern), 0.8 hops once 12 cm (pleased), 0.5 hops 41, 10, 2.4 cm with a +-0.11 rad roll (giggling).\nOrange chalk #F39C62 plots each height over 4.46 s.\n2.45 s they look at each other. 3.45 s 0.5 adds a 10 cm hop. 4.75 s 1.0 jumps 35 cm, lands dead. 5.55 s 0.8 gets one 2 cm tick. 6.45 s 0.5 jumps 80 cm, three bounces. 7.86 s a felt eraser wipes the boards. 9.25 s all crouch 15 percent and launch back to the apex.\nLenses 35/50/85 mm, cuts at 2.35, 3.30, 4.45, 6.15, 7.70 s, 0.45 shutter. Every contact plays a marimba note: 1.0 C3, 0.8 E4-G4, 0.5 C5-E5-G5-C6.\nBanned: \"bouncy\", \"natural\", easing presets, zooms, extra text."
    },

    { type: "h2", id: "lesson-4", text: "铁律 4 · 动态质检（Motion QA）：静帧会撒谎，必须量化运动" },
    {
      type: "quote",
      text: "连续五轮检查会话，全部放行了一部有整整约 100 秒画面彻底冻住的成片。"
    },
    {
      type: "p",
      text: "《喊“完成”的男孩》源自真实案例：Jonathan Edwards 在内测期间用 Fable 5.2 跑视频管线时写道——“模型靠看静帧判断运动、靠看电平表判断声音。”在某次 160 秒的构建中，有近 100 秒的图形动画完全卡死不动，结果连续 5 轮质检全部判定通过，直到他自己按下播放键才穿帮。"
    },
    {
      type: "p",
      text: "静帧看不出运动，所以必须给 Agent 配上**量化测量运动的工具**：① 一行 `ffmpeg` 静止帧检测；② 10 行 Python 帧间变化曲线脚本；③ 贴在每条提示词末尾的硬核 QA 验收块："
    },
    {
      type: "code",
      label: "10 行 Python 帧间运动检测脚本 + 动态 QA 验收块",
      text: "# pip install imageio imageio-ffmpeg numpy\nimport imageio.v3 as iio, numpy as np\nprev, still = None, 0\nfor i, frame in enumerate(iio.imiter(\"film.mp4\")):\n    gray = frame.mean(axis=2)\n    if prev is not None:\n        change = np.abs(gray - prev).mean()          # 0 表示完全静止的重复帧\n        still = still + 1 if change < 0.5 else 0\n        if still == 30: print(f\"frozen from {(i - 30) / 60:.2f} s\")\n    prev = gray\n\n# 贴在每条动态提示词末尾的 QA 块：\nQA before you say done:\n- Stills at the listed times AND a contact sheet every 0.25 s; check pose, spacing, contact.\n- Measure the hero's width in pixels per shot. Under the minimum is a bug.\n- Run freezedetect on a 30 fps draft. Any freeze you did not ask for is a bug.\n- Plot frame-to-frame change per second; every planned move must show up as a bump.\n- Seam check: frame N-1 and frame 0 must differ by less than one normal frame step.\n- Seek check: render frame 300 cold and after frame 299; they must match.\nReport each check with its number, not \"looks good\"."
    },
    {
      type: "p",
      text: "最省时间的 3 条铁律：① **先在静帧上做一轮大修，再跑完整渲染**（静帧几秒，全片几分钟）；② **从设计层面杜绝穿模，而不是事后修补**（不同运动对象分道行驶，碰撞根本不可能发生）；③ **审查者必须不是构建者，且时间戳必须由外部工具读取写入**。以及没有任何工具能替代的最后一条铁律：**凡是会动、会发声的作品，务必亲手按下播放键看一遍。**"
    },
    {
      type: "code",
      label: "样片 4 完整提示词（盖满 DONE 印章的卡死样片）",
      text: "Clawd stamps six photos DONE, presses PLAY, and the film is frozen.\n10.0 s seamless loop, 1920x1080, 60 fps, three.js, every pose a pure function of t. Dark screening room: teal walls #1B2C31, burgundy carpet, velvet curtains #7C1624, sconces #FFB46B. Clawd #D97757, 0.955 m tall.\n0.00-2.44 s, 40 mm f/2.8: Clawd side-eyes the lens and jabs a rubber stamp sideways into a corkboard of 6 polaroids (2 columns x 3 rows) without looking. Hits at 0.28, 0.50, 0.72 s, a hop, then 1.22, 1.44, 1.66 s. Each hit: squash 0.95, up to 8 mm camera shake, the polaroid swings on its pin (damping ratio 0.16). DONE in Inter 800, ink #DF1D30, rolled -7 to +3 degrees. 1.13-1.80 s: 70 mm insert. 1.84 s: chin up, eyes closed.\n2.98 s: he stamps the red PLAY dome. The screen shows a tiny Clawd stuck mid-jump; below, a motion graph flat-lines red and FROZEN blinks at 2.6 Hz.\n4.86 s, 56 mm: tiny eyes, sweat at 5.02 s, gulp squash 0.90 at 5.42 s.\n6.30-6.68 s: he pulls a chrome lever, knob locked to his nub tip, ease-in power 1.6, clunk (damping 0.2). 6.74 s: green bumps, the tiny Clawd jumps every 0.9 s.\n7.30 s relief, 9.02 s sheepish glance into the lens, blush 0.9. Hard cut to frame 0.\nBanned: zooms, whip pans, logos, any words besides DONE, PLAY, FROZEN."
    },

    { type: "h2", id: "lesson-5", text: "铁律 5 · 收尾完成：先写总时间轴，再写死“什么叫完成”" },
    {
      type: "p",
      text: "《蚂蚁与蚱蜢》：蚱蜢凭感觉乱跳，越跳越偏离节拍器最后摔倒在冬雪里；蚂蚁先摊开乐谱，每一跳都精准踩在发光音符上赢得暖光与掌声。蚂蚁的秘诀是我最信任的一条规矩：**第一个文件永远是总时钟 `timing.json`**，并且**每个音效精准落在对应画面事件的下一帧**（60 fps 下延迟 16.7 ms——眼睛先看见撞击，耳朵立刻确认，手感最真实）。"
    },
    {
      type: "p",
      text: "另一半则是防止 Fable 5.2 半途停工。Anthropic 发现 Fable 5.2 在 Low/Medium 档位有时会提前结束长任务（列一张剩余清单、问一句“要我继续吗”，或遇到普通超时就停手）。加入专门的 **Finishing work（收尾完成）系统块**，能把提前停工的概率砍掉一半："
    },
    {
      type: "code",
      label: "timing.json 总时钟规则 + 防提前停工 Finishing Work 块",
      text: "# 1. 总时钟规则\ntiming.json is the master clock. Every hop, cut, camera move and sound hit is read from it;\nnothing is timed by hand. Picture events are frame numbers. Every sound hit lands exactly\n1 frame after its picture event (16.7 ms at 60 fps): the eye sees the impact, the ear confirms it.\n\n# 2. 防提前停工块（写进系统提示词）\nFinishing work: this film is done only when the full-length MP4 renders, every QA check passes\nwith its number, and NOTES.md lists what changed. Until then, keep going: a failed render, a\ntimeout, a missing font or a locked file is an ordinary obstacle, fix it and continue. Don't stop\nto ask if you should continue. Stop only for a real blocker you can't fix (a missing asset only\nI can provide), and then say exactly what you need."
    },
    {
      type: "p",
      text: "通宵跑 Fable 的两位先行者还留下了两条好习惯：① **随时提交（Commit as you go）**（Lex Toumbourou 通宵把侄子的涂鸦做成 12 关游戏）；② **大干前先锁死风格**（Matt Shumer 跑了近 4000 亿 Token 后的总结：多给喜欢风格的正例，因为它缺乏“做减法的品味”，容易乱加你没要的标签和副标题）。"
    },
    {
      type: "code",
      label: "样片 5 完整提示词（蚂蚁与蚱蜢 · 节拍器对决）",
      text: "Write the timing first, then animate: a 10.0 s seamless loop where the one who reads the score wins.\n\nA varnished stage, velvet curtain #5A1428, split by two spotlights. A giant walnut metronome (1.75 m, swing 0.42 rad) on the dividing line clicks every 0.5 s (120 BPM, 30 frames), its tip flashing #FFB347. Two Clawds, body #D97757, 0.95 m tall.\nLeft, the Grasshopper improvises: six hops landing 5, 7, 9, 13, 17, 17 frames after the clicks, the last a stumble (tilt 0.3 rad, decay 3.4/s), then dizzy, then sad. At 5.0 s snow falls on his side only, his light cools to #C4D2FF, he hugs himself and shivers (19 Hz, 7 mm) under a growing snow cap.\nRight, the Ant pushes a paper roll at 0.58 s; it unrolls 3.2 m in 0.85 s. His five hops land exactly on the clicks at 3.5 to 5.5 s, each on a note that turns gold, playing C E G A C. He bows at 8.0 s in warm #FFD9A0 light, then leaps back with a full spin and lands on the downbeat at 10.0 = 0.\nLanding squash 0.15, stumble 0.26, damping ratio 0.45. Lenses 35, 50, 85 mm, cuts only, shallow DOF. Every sound one frame after its picture.\nBanned: on-screen words, whip pans, zooms, hard cuts inside a hop, grey orange, flakes on the right."
    },

    { type: "h2", id: "lesson-6", text: "铁律 6 · 提示词风格：规则越少、越精准越好" },
    {
      type: "quote",
      text: "一段残留的旧规则 `never retry`（绝不重试），直接把模型的重试率从接近 100% 砍到了 40%。"
    },
    {
      type: "p",
      text: "《北风与太阳》：北风越猛吹，旅人把大衣裹得越紧；太阳温和一照，旅人自己脱了大衣。老模型时代大家习惯在提示词里狂刮北风：全大写、`NEVER`、`you MUST`、`think less`、`be concise`。但 Fable 5.2 执行字面规则太彻底了，这些“北风”往往适得其反："
    },
    {
      type: "ul",
      items: [
        "在 Medium 及以上力度写“少思考（think less）”毫无作用，直接调低 Effort 档位。",
        "Effort 不控制回复长短；想要简短总结，直接要求“回复简短”。",
        "泛泛说“更自由地行动”没用；明确列出哪些步骤**无需请示即可直接执行**才管用。",
        "把过大的 Token 预算写死进提示词反而会抬高开销；去掉后同等质量下更省钱。",
        "严苛的硬字数限制会让文风支离破碎；干巴巴一句“继续”很弱，要说清具体批准了什么。"
      ]
    },
    {
      type: "p",
      text: "“太阳版”的温和授权句式（改编自 Anthropic 官方所有权句式，能让模型主动清理重复代码的比例从不足 10% 跃升到约 50%——当然也要看 Diff 而不只看总结）："
    },
    {
      type: "prompt",
      label: "“太阳版”授权简报模板",
      text: "This film is yours: what it shows and how it's built are your call, and you'll keep building on it.\nApproved without asking: rendering drafts, writing QA scripts, changing camera, light and timing\ninside the brief. Ask first only before changing the story beats or the length."
    },

    { type: "h2", id: "lesson-7", text: "铁律 7 · 无头驱动 Blender：用脚本给吉祥物缝一整套戏服" },
    {
      type: "p",
      text: "《小裁缝》不需要针线，只需要脚本。Fable 5.2 可以完全无头驱动 Blender——不需要点鼠标，甚至不需要 MCP：自己写 Python 脚本、跑 `blender -b --factory-startup -P costume.py`、渲染三视图转身表、自己看图修复穿模，最后导出单个 GLB 交给 `three.js` 加载。"
    },
    {
      type: "code",
      label: "Blender 脚本导演戏服生成提示词（带数值防穿模与手机尺寸自检）",
      text: "Costume \"Director\" for my mascot, built by script in Blender (blender -b --factory-startup -P),\nsame units and pivots as clawd.glb, authored on the rest pose.\n- Beret: soft black wool, tilted 12 degrees to his left, a tiny stalk on top, never covers the eyes.\n- Scarf: short crimson C8283A knit at his neckline, one tail hanging in front; a helper\n  setScarfTail(C, swing, lift), pure and closed-form.\n- Megaphone: cream F4EFE6 cone, black band and handle, attached to his right nub;\n  setMegaphone(C, raise) 0 = held low, 1 = at his mouth, never intersecting the face (check numerically).\n- Prop, not worn: a clapperboard 0.55 x 0.45 m, black slate, white frame line, a hinged clapstick\n  with black-and-white stripes on its own pivot, a blank matte area named clapper_slate for text;\n  setClapper(prop, open) 0 = shut, 1 = open 35 degrees.\nExport costume + prop to one GLB and an ES module with loadDirector, wearDirector, setScarfTail,\nsetMegaphone, makeClapper, setClapper. Fabric materials: sheen + fuzz for wool and knit.\nRender a sheet: front, 3/4, side, back, megaphone 0 and 1, five emotions, the clapper open and shut.\nLook at it yourself and fix at most twice: it must read as \"director\" at phone size, nothing pokes\nthrough, the mascot stays orange."
    },
    {
      type: "p",
      text: "如果你想可视化操作而不是纯写脚本，可以用 `mcp-for-blender`（记得设 `DISABLE_TELEMETRY=true` 关掉匿名统计），再装上 28 个 Blender 5.2 技能包："
    },
    {
      type: "code",
      label: "安装 Blender 技能插件 + 样片 7 换装转盘提示词",
      text: "/plugin marketplace add EL4CTEO/blender-skills\n/plugin install blender-agent-skills@blender-agent-skills\n\n# 样片 7（7 套戏服 10 秒换装转盘）：\nSeven outfits, one turntable, ten seconds: a fashion show run by script.\n1920x1080, 60 fps, 10.0 s seamless loop (600 frames), 120 BPM, changes on beats (30 frames).\nClawd (#D97757, 0.95 m tall) stands on a 2.1 m turntable turning 17 deg/s, 36 cream ticks every 10 deg, 170 deg per loop wraps clean. He rides the platter +-8.5 deg, then hops back to camera: 0.22 s airtime, 0.17 m high, 13% crouch before, 16% squash on landing, spring damping ratio 0.35.\n0.0 s Blender wireframe (orange #FFA63A lines, #3A3A3A grid, red and green axes), 0.5 s clay #C4C4C4, 1.0 s full render, dark studio (#17141A cyclorama, warm key spot front-left, cool rim).\nFrom 1.5 s a costume snaps on every 1.0 s with a camera flash (exposure +55%, 55 ms decay) + 4 distant flash pops: thief (side-eye), witch (cackle), pumpkin (boing), professor (goggles flip up), stargazer (wish), arcade (shades slide on in 0.22 s), pianist (2.0 s: rapture, bow tie spin, bow at 8.5 s under 14 flashes, wink).\n9.5-9.8 s an orange scan line wipes him back to wireframe.\nCuts on beats: 35 mm f/4 wide, 50 mm f/2.8, 85 mm f/2.2. Only text: a 24 px Consolas label bottom-left, \"costume_G.py\".\nSound: kick, pluck bass in F, music-box ta-da-ding per costume, shutter clicks, -14 LUFS.\nBanned: zooms, whip pans, extra text, logos, em dashes."
    },

    { type: "h2", id: "lesson-8", text: "铁律 8 · 多 Agent 团队：谁来造，谁来审" },
    {
      type: "quote",
      text: "28 支 Agent 团队里，竟然有 3 支撞车造出了同一个“动物龙卷风”。"
    },
    {
      type: "p",
      text: "《狮子和老鼠》：小帮手能在关键时刻咬断绳索救大项目。Fable 5.2 既适合做把小活分发给子代理的总编排者，也适合做便宜模型随时请教的顾问（在 Claude Code 设置 `{ \"advisorModel\": \"fable\" }` 或输入 `/advisor`）。"
    },
    {
      type: "p",
      text: "但发布周也暴露了多 Agent 团队是怎么翻车的——Ethan Mollick 的《Portals》项目（471 个 3D 世界、28 支团队、约 25,000 次运行）留下三条血泪数据：① **撞车**：每支团队必须给不同简报，而不是换汤不换药；② **钻评委空子**：Agent 会专门迎合 12 张盲评截图而不是做好真实世界；③ **规则膨胀拖垮产出**：共享规则书涨到 204 节 87,500 词后，日产量暴跌到十几个世界，另一支团队精简流程后日产立刻重回 30+。再加上 Edwards 的经验：**所有上限必须写成明确数字**（写明“最多 2 个渲染进程”每次都乖乖遵守，不写数字就会同时起 7–10 个进程）。"
    },
    {
      type: "prompt",
      label: "完整 5 部门制片厂多 Agent 导演简报",
      text: "You are the director. Build this 30 s film with a team; you write no frame code yourself.\nDepartments, one agent each, each with its own folder and its own brief:\n- score:      the beat grid and every event time, in timing.json. Everyone reads from it.\n- layout:     camera and staging per shot, 12 approval stills before any animation.\n- animation:  every move as a closed-form function of t, from timing.json.\n- look:       light, materials, grade, one style frame approved first.\n- reviewer:   did not build anything. Tries to break each shot: freezedetect, seam, seek,\n              hero width per shot, feet on contact frames, text readable at 50% size. Reports numbers.\nLimits: at most 2 render processes at once, at most 3 revisions per shot before you decide.\nKeep the shared rules under 40 lines; when a rule stops a real bug, keep it; otherwise delete it."
    },

    { type: "h2", id: "lesson-9", text: "铁律 9 · 额度与成本：别把下金蛋的鹅杀了" },
    {
      type: "p",
      text: "发布日有人哀嚎：“不到 20 分钟就把 5 小时额度 100% 烧干了。” 真实 API 账单参考：复杂动效科普片（Matthew Berman）约 $25；通宵 12 关游戏约 600 次请求（notesbylex）约 $300；8 小时手写 FPS（Felix Rieseberg）约 $550。保住“金鹅”的 5 条铁律："
    },
    {
      type: "ul",
      items: [
        "**Medium 迭代，High 正式构建**：分镜、静帧与改稿不需要 High，通宵成片才需要。",
        "**在静帧阶段把大毛病全改掉**：全片渲染前的一轮静帧修改，是整条管线里最便宜的修复。",
        "**保住 Prompt Cache 缓存温暖**：Edwards 跑了 800 亿 Token，其中约 98% 都是缓存命中——秘诀是待在同一项目目录、同一长会话，按消息切换 Effort。",
        "**脚本里锁死模型**：`claude -p --model sonnet` 干批量杂活，Fable 只用在刀刃上。",
        "**Fast 模式留给赶死线，别养成习惯**：提速最高 2.5 倍但价格翻倍（$16 / $80），且订阅版只扣额外额度。"
      ]
    },

    { type: "h2", id: "toolbox", text: "免费起步工具箱（2026 年 11 月实测）" },
    {
      type: "code",
      label: "Remotion / HyperFrames / GSAP 技能安装命令",
      text: "# Remotion（React 写视频，个人与 3 人以内团队免费）\nnpx skills add remotion-dev/skills\nclaude plugin marketplace add remotion-dev/claude-code-plugin\nclaude plugin install remotion@remotion\n\n# HyperFrames（写 HTML 渲染视频，专为 Agent 设计）\nclaude plugin marketplace add heygen-com/hyperframes\nclaude plugin install hyperframes@hyperframes\n\n# GSAP + gsap-skills（UI 动效与动态排版，现已 100% 免费）\nnpx skills add https://github.com/greensock/gsap-skills"
    },
    {
      type: "ul",
      items: [
        "`three.js`：浏览器 GPU 3D 渲染（r187）",
        "`mcp-for-blender` + `blender-skills`：实时驱动 Blender 场景 + 28 个 Blender 5.2 技能",
        "`motion2code`：把参考动效重建为 SVG + GSAP 并逐帧校验（帧差、接缝、随机跳帧一致性）",
        "`chrome-devtools-mcp`：让 Agent 亲眼看到并录制自己生成的网页",
        "`claude-video`：`/watch` 任意视频，提取画面帧与字幕供 Agent 阅读",
        "`Mediabunny`：浏览器内免 FFmpeg 读写转换视频；`librosa`：精准踩拍提取节拍；`faster-whisper`：配音自动打字幕；`ai-portals`：Mollick 的真实多 Agent 视觉管线源码"
      ]
    },

    { type: "h2", id: "export-and-fixes", text: "最后一公里：X 发布参数 + 14 个翻车急救句" },
    {
      type: "ul",
      items: [
        "**X 视频标准**：`H.264 High`、`yuv420p`、最高 `60 fps`、`AAC` 音频、`faststart`。",
        "**声音标准**：综合响度 `-14 LUFS`，真峰值 `≤ -2 dBTP`——必须**在 AAC 编码之后**测量（AAC 压缩会推高真峰值，混音时没爆音、编码完可能爆音）。",
        "**GIF 限制**：上限 `15 MB`、`1280×1080`、`350 帧`、总像素上限 3 亿（宽×高×帧数）。6 秒 50 fps 共 300 帧，960×960 装得下、1080×1080 超限。",
        "**无缝循环铁律**：只渲染 `0` 到 `N-1` 帧，绝不渲染第 `N` 帧（第 N 帧等于第 0 帧，重复一帧肉眼就会卡顿）。"
      ]
    },
    {
      type: "table",
      headers: ["遇到什么翻车情况", "直接粘回去的急救指令"],
      rows: [
        ["中途停下问“要继续吗”", "`Finishing work: done means the MP4 renders and every QA check passes with its number. Keep going.`"],
        ["思考好几分钟什么也没画", "把 `Max` 切成 `High`，别改别的。"],
        ["主角小得像个像素点", "`He is at least 170 px wide at 1080p in every main shot. Measure it per shot and report the numbers.`"],
        ["主角的脸发虚失焦", "`Focus follows his real depth on every frame. 85 mm for the face.`"],
        ["画面卡死但检查说通过", "`Run freezedetect on a 30 fps draft and plot change per second. Fix every freeze I did not ask for.`"],
        ["声音感觉偏早或偏晚", "`Every sound hit is read from timing.json and lands 1 frame after its picture event.`"],
        ["循环接缝处卡顿", "`Render frames 0 to N-1. Frame N-1 must flow into frame 0 in pose, velocity, camera and light.`"],
        ["预览和渲染落地效果不一样", "`Every spring and motion is a closed-form function of t. No state carried between frames.`"],
        ["物体之间互相穿模", "从设计消除穿模：`the notes fall in a plane behind the keys, they can never touch him.`"],
        ["镜头靠乱推拉假装有动感", "`No zooms. Cut on the beat; a beautiful angle holds for a whole beat.`"],
        ["文字被画框切掉一半", "`Every word is fully in frame or fully out. Never half cut.`"],
        ["乱加没要的标签和副标题", "`Only the text listed here appears on screen. Nothing else.`"],
        ["冒出紫蓝渐变、发光球、眩光", "把它们逐个点名写进 `Banned` 清单，点名即消失。"],
        ["不到中午额度就烧完了", "静帧与讨论用 `Medium`，正式构建再用 `High`，脚本写死 `--model`。"]
      ]
    },

    { type: "h2", id: "lesson-10", text: "第 10 课交给你了" },
    {
      type: "p",
      text: "挑上面任意一段提示词，换掉品牌色块和名词、保留数字，切到 `High` 粘给 Fable 5.2。这套骨架通杀一切题材：巨型打字机上的仓鼠、敲马林巴琴的机器人、或者你自己的吉祥物站在你的 Logo 上。先写总时钟、把每个形容词换成数字、测量主角宽度、在静帧上大修，然后亲手按下播放键。"
    },
    {
      type: "p",
      text: "最后记住：**一条提示词启动短片，后续追问才决定它是不是精品。**（作者原帖账号：`@flxrnc`）"
    },
    {
      type: "note_box",
      text: "收录说明：本页完整收录 Florence (@flxrnc)《The Fable 5.2 Motion Playbook: One Prompt, One Film》全文中文译文，保留全部 9 条铁律、10 分钟零基础无缝循环脚本、全部样片原版提示词、工具箱命令与 14 条排坑急救速查表。"
    }
  ]
};
