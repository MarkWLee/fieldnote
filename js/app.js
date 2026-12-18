/**
 * 野径 Fieldnote · 零依赖静态站点交互引擎
 * 支持：独立全页文章阅读与目录导览 / 完整译文与纸感矢量示意图 / 多维筛选 / 实时搜索 / 专题进度 / 书签与 Markdown 导出 / 日夜阅读切换
 */
(function () {
  "use strict";

  var CONFIG = window.SITE_CONFIG || {};
  var ITEMS = Array.isArray(window.SITE_ITEMS) ? window.SITE_ITEMS : [];
  var ARTICLES = window.SITE_ARTICLES || {};
  var COLLECTIONS = Array.isArray(window.SITE_COLLECTIONS) ? window.SITE_COLLECTIONS : [];

  var STORAGE_SAVED = "fieldnote_saved_v1";
  var STORAGE_DONE = "fieldnote_done_steps_v1";
  var STORAGE_THEME = "fieldnote_theme";

  var state = {
    view: "feed",            // "feed" | "item" | "collections" | "collection" | "saved" | "about"
    itemId: null,
    collectionId: null,
    topic: "all",
    format: "all",
    tag: "",
    query: "",
    returnHash: "#feed",
    savedScrollY: 0,
    shouldRestoreScroll: false,
    savedIds: loadSet(STORAGE_SAVED),
    doneSteps: loadSet(STORAGE_DONE),
    theme: document.documentElement.getAttribute("data-theme") === "night" ? "night" : "light"
  };

  // ---------- 本地存储工具 ----------
  function loadSet(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return new Set();
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr) : new Set();
    } catch (e) {
      return new Set();
    }
  }

  function persistSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  // ---------- 安全转义与查找 ----------
  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    if (!url || typeof url !== "string") return "#";
    var trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return "#";
  }

  function getItemById(id) {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].id === id) return ITEMS[i];
    }
    return null;
  }

  function getCollectionById(id) {
    for (var i = 0; i < COLLECTIONS.length; i++) {
      if (COLLECTIONS[i].id === id) return COLLECTIONS[i];
    }
    return null;
  }

  function getTopicLabel(topicId, short) {
    var topics = CONFIG.topics || [];
    for (var i = 0; i < topics.length; i++) {
      if (topics[i].id === topicId) {
        return short ? (topics[i].shortLabel || topics[i].label) : topics[i].label;
      }
    }
    return topicId || "";
  }

  function getFormatLabel(typeId, short) {
    var formats = CONFIG.formats || [];
    for (var i = 0; i < formats.length; i++) {
      if (formats[i].id === typeId) {
        return short ? (formats[i].shortLabel || formats[i].label) : formats[i].label;
      }
    }
    return typeId || "";
  }

  // ---------- 线性小图标 SVG ----------
  var ICONS = {
    sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4.5"></circle><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"></path></svg>',
    bookmark: function (filled) {
      return '<svg width="16" height="16" viewBox="0 0 24 24" fill="' + (filled ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4.3L5 21V5a1 1 0 0 1 1-1Z"></path></svg>';
    },
    feed: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"></path></svg>',
    collections: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"></path><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path></svg>',
    saved: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4.3L5 21V5a1 1 0 0 1 1-1Z"></path></svg>',
    about: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v8M8 12h8"></path></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    share: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10.9 5"></path><path d="M14 11a5 5 0 0 0-7.07 0L4.8 13.12a5 5 0 0 0 7.07 7.07L13.1 19"></path></svg>',
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"></path></svg>'
  };

  // ---------- 轻量 Toast 提示 ----------
  var toastTimer = null;
  function showToast(message) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast("复制失败，请手动复制");
    }
    document.body.removeChild(ta);
  }

  // ---------- 视频编辑风几何封面渲染 ----------
  function renderCoverSvgPattern(pattern) {
    if (pattern === "grid") {
      return (
        '<svg class="video-cover-svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          '<rect width="320" height="180" fill="var(--inset)"/>' +
          '<path d="M192 0V180M256 0V180M192 60H320M192 120H320" stroke="var(--line-strong)" stroke-width="1" opacity="0.6"/>' +
          '<rect x="192" y="0" width="64" height="60" fill="var(--accent)" opacity="0.22"/>' +
          '<rect x="256" y="60" width="64" height="120" fill="var(--ink)" opacity="0.08"/>' +
          '<circle cx="256" cy="60" r="22" fill="var(--accent)" opacity="0.86"/>' +
        "</svg>"
      );
    }
    if (pattern === "arch") {
      return (
        '<svg class="video-cover-svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          '<rect width="320" height="180" fill="var(--inset)"/>' +
          '<path d="M204 180 V88 A58 58 0 0 1 320 88 V180 Z" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1"/>' +
          '<path d="M232 180 V106 A30 30 0 0 1 292 106 V180 Z" fill="var(--accent)" opacity="0.78"/>' +
          '<circle cx="262" cy="46" r="13" fill="var(--ink)" opacity="0.82"/>' +
        "</svg>"
      );
    }
    if (pattern === "lines") {
      return (
        '<svg class="video-cover-svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          '<rect width="320" height="180" fill="var(--inset)"/>' +
          '<rect x="206" y="0" width="114" height="180" fill="var(--surface)"/>' +
          '<line x1="206" y1="0" x2="206" y2="180" stroke="var(--line-strong)" stroke-width="1"/>' +
          '<path d="M224 36H298M224 54H284M224 72H302M224 90H272M224 108H292" stroke="var(--ink)" stroke-width="2" opacity="0.22"/>' +
          '<rect x="224" y="36" width="38" height="4" fill="var(--accent)"/>' +
          '<rect x="224" y="72" width="52" height="4" fill="var(--accent)" opacity="0.75"/>' +
        "</svg>"
      );
    }
    return (
      '<svg class="video-cover-svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<rect width="320" height="180" fill="var(--inset)"/>' +
        '<rect x="210" y="0" width="110" height="80" fill="var(--accent)" opacity="0.88"/>' +
        '<circle cx="232" cy="88" r="36" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1"/>' +
        '<polygon points="222,88 282,180 222,180" fill="var(--ink)" opacity="0.82"/>' +
        '<rect x="278" y="80" width="42" height="100" fill="var(--line)" opacity="0.65"/>' +
      "</svg>"
    );
  }

  function renderVideoThumb(item) {
    var meta = item.meta || {};
    var durationHtml = meta.duration
      ? '<span class="video-duration">' + esc(meta.duration) + "</span>"
      : "";

    if (meta.cover) {
      return (
        '<div class="video-thumb">' +
          '<img src="' + esc(meta.cover) + '" alt="' + esc(item.title) + '" loading="lazy" />' +
          durationHtml +
        "</div>"
      );
    }

    return (
      '<div class="video-thumb">' +
        '<div class="video-editorial-cover">' +
          renderCoverSvgPattern(meta.coverPattern || "bauhaus") +
          '<div class="video-cover-top">' +
            '<span class="video-play-dot" aria-hidden="true">' +
              '<svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor"><polygon points="2.5,1.2 8.8,5 2.5,8.8"></polygon></svg>' +
            "</span>" +
          "</div>" +
          '<div class="video-cover-caption">' +
            '<div class="video-cover-title">' + esc(meta.coverTitle || "CURATED VIDEO") + "</div>" +
            (meta.coverSub ? '<div class="video-cover-sub">' + esc(meta.coverSub) + "</div>" : "") +
          "</div>" +
        "</div>" +
        durationHtml +
      "</div>"
    );
  }

  // ---------- 10 张纸感编辑风中文矢量示意图 ----------
  function renderArticleDiagramSvg(kind) {
    var baseFont = 'font-family="-apple-system, PingFang SC, sans-serif"';
    var monoFont = 'font-family="SF Mono, ui-monospace, monospace"';

    if (kind === "factory-motor") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 190" role="img" aria-label="1900年前后工厂只换电机不改厂房结构示意图">' +
          '<rect x="20" y="20" width="132" height="150" rx="4" fill="var(--inset)" stroke="var(--line-strong)" stroke-dasharray="5 4"/>' +
          '<text x="86" y="88" text-anchor="middle" font-size="13" fill="var(--muted)" ' + baseFont + ">蒸汽机</text>" +
          '<text x="86" y="108" text-anchor="middle" font-size="12" fill="var(--muted)" ' + baseFont + ">（已拆除）</text>" +
          '<path d="M164 95H204" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="3 3"/>' +
          '<rect x="214" y="48" width="112" height="94" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<text x="270" y="92" text-anchor="middle" font-size="14" font-weight="600" fill="var(--accent)" ' + baseFont + ">电动机</text>" +
          '<text x="270" y="112" text-anchor="middle" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">新动力源</text>" +
          '<rect x="364" y="20" width="256" height="150" rx="4" fill="var(--paper)" stroke="var(--line-strong)" stroke-width="1.4"/>' +
          '<line x1="364" y1="70" x2="620" y2="70" stroke="var(--line)" stroke-width="1"/>' +
          '<line x1="364" y1="120" x2="620" y2="120" stroke="var(--line)" stroke-width="1"/>' +
          '<line x1="326" y1="95" x2="594" y2="95" stroke="var(--ink)" stroke-width="2.6"/>' +
          '<line x1="420" y1="54" x2="420" y2="138" stroke="var(--secondary)" stroke-width="1.4" stroke-dasharray="3 3"/>' +
          '<line x1="492" y1="54" x2="492" y2="138" stroke="var(--secondary)" stroke-width="1.4" stroke-dasharray="3 3"/>' +
          '<line x1="564" y1="54" x2="564" y2="138" stroke="var(--secondary)" stroke-width="1.4" stroke-dasharray="3 3"/>' +
          '<rect x="404" y="34" width="32" height="22" rx="2" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<rect x="476" y="34" width="32" height="22" rx="2" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<rect x="548" y="34" width="32" height="22" rx="2" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="492" y="156" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + baseFont + ">旧主传动轴、皮带与多层厂房原封不动</text>" +
        "</svg>"
      );
    }

    if (kind === "task-ceiling") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 220" role="img" aria-label="派发任务决定能力上限示意图">' +
          '<text x="160" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="var(--secondary)" ' + baseFont + ">“只适合干点小活”</text>" +
          '<rect x="70" y="38" width="180" height="32" rx="3" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4"/>' +
          '<text x="160" y="59" text-anchor="middle" font-size="12" fill="var(--muted)" ' + baseFont + ">完整业务</text>" +
          '<rect x="70" y="78" width="180" height="32" rx="3" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4"/>' +
          '<text x="160" y="99" text-anchor="middle" font-size="12" fill="var(--muted)" ' + baseFont + ">独立产品</text>" +
          '<rect x="70" y="118" width="180" height="32" rx="3" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4"/>' +
          '<text x="160" y="139" text-anchor="middle" font-size="12" fill="var(--muted)" ' + baseFont + ">复杂功能</text>" +
          '<rect x="70" y="158" width="180" height="34" rx="3" fill="var(--inset)" stroke="var(--ink)" stroke-width="1.4"/>' +
          '<text x="160" y="179" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink)" ' + baseFont + ">小任务（你只发现到这里）</text>" +

          '<path d="M292 115H346" stroke="var(--accent)" stroke-width="1.8"/>' +
          '<polygon points="344,110 354,115 344,120" fill="var(--accent)"/>' +
          '<text x="320" y="102" text-anchor="middle" font-size="11.5" fill="var(--accent)" ' + baseFont + ">你派的任务</text>" +

          '<text x="480" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="var(--accent)" ' + baseFont + ">“超级智能版本”</text>" +
          '<rect x="390" y="38" width="180" height="32" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<text x="480" y="59" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)" ' + baseFont + ">完整业务</text>" +
          '<rect x="390" y="78" width="180" height="32" rx="3" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="480" y="99" text-anchor="middle" font-size="12" fill="var(--ink)" ' + baseFont + ">独立产品</text>" +
          '<rect x="390" y="118" width="180" height="32" rx="3" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="480" y="139" text-anchor="middle" font-size="12" fill="var(--ink)" ' + baseFont + ">复杂功能</text>" +
          '<rect x="390" y="158" width="180" height="34" rx="3" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="480" y="179" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + baseFont + ">小任务</text>" +
          '<text x="480" y="210" text-anchor="middle" font-size="11.5" fill="var(--accent)" ' + baseFont + ">你真正探测到的能力范围 ↑</text>" +
        "</svg>"
      );
    }

    if (kind === "printing-press") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 120" role="img" aria-label="印刷术到验证体系的时间线">' +
          '<rect x="28" y="34" width="136" height="50" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="96" y="64" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)" ' + baseFont + ">印刷术出现</text>" +
          '<line x1="164" y1="59" x2="238" y2="59" stroke="var(--line-strong)" stroke-width="1.8"/>' +
          '<polygon points="236,54 246,59 236,64" fill="var(--line-strong)"/>' +
          '<text x="204" y="48" text-anchor="middle" font-size="11" fill="var(--muted)" ' + baseFont + ">数十年</text>" +
          '<rect x="248" y="34" width="136" height="50" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="316" y="64" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)" ' + baseFont + ">印书变得廉价</text>" +
          '<line x1="384" y1="59" x2="466" y2="59" stroke="var(--accent)" stroke-width="1.8"/>' +
          '<polygon points="464,54 474,59 464,64" fill="var(--accent)"/>' +
          '<text x="426" y="48" text-anchor="middle" font-size="11" fill="var(--accent)" ' + baseFont + ">又花了几个世纪</text>" +
          '<rect x="476" y="34" width="136" height="50" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<text x="544" y="56" text-anchor="middle" font-size="14" font-weight="600" fill="var(--accent)" ' + baseFont + ">验证体系成型</text>" +
          '<text x="544" y="74" text-anchor="middle" font-size="11" fill="var(--secondary)" ' + baseFont + ">编辑 / 出版 / 同行评审</text>" +
        "</svg>"
      );
    }

    if (kind === "multiplier-ladder") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 206" role="img" aria-label="2x到100x每一层最先断裂的瓶颈">' +
          '<rect x="40" y="144" width="124" height="44" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="102" y="164" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" ' + monoFont + ">2x</text>" +
          '<text x="102" y="181" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + baseFont + ">卡在：工具</text>" +

          '<rect x="184" y="106" width="124" height="44" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="246" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" ' + monoFont + ">5x</text>" +
          '<text x="246" y="143" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + baseFont + ">卡在：流程</text>" +

          '<rect x="328" y="68" width="124" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>' +
          '<text x="390" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent)" ' + monoFont + ">10x</text>" +
          '<text x="390" y="105" text-anchor="middle" font-size="12" fill="var(--ink)" ' + baseFont + ">卡在：验证</text>" +

          '<rect x="472" y="28" width="128" height="46" rx="4" fill="var(--accent)" stroke="var(--accent)"/>' +
          '<text x="536" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--on-accent)" ' + monoFont + ">100x</text>" +
          '<text x="536" y="66" text-anchor="middle" font-size="12" fill="var(--on-accent)" ' + baseFont + ">卡在：决策与品味</text>" +
        "</svg>"
      );
    }

    if (kind === "empire-state") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 164" role="img" aria-label="帝国大厦为速度而设计的工期协调示意图">' +
          '<rect x="46" y="54" width="166" height="58" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="129" y="79" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" ' + baseFont + ">钢材按精准排程运抵</text>" +
          '<text x="129" y="98" text-anchor="middle" font-size="11.5" fill="var(--muted)" ' + baseFont + ">构件预切 · 工序不等待</text>" +
          '<line x1="212" y1="83" x2="292" y2="83" stroke="var(--accent)" stroke-width="1.8"/>' +
          '<polygon points="290,78 300,83 290,88" fill="var(--accent)"/>' +
          '<g transform="translate(328,16)">' +
            '<rect x="44" y="0" width="6" height="22" fill="var(--accent)"/>' +
            '<rect x="30" y="22" width="34" height="20" fill="var(--inset)" stroke="var(--ink)" stroke-width="1.2"/>' +
            '<rect x="18" y="42" width="58" height="32" fill="var(--inset)" stroke="var(--ink)" stroke-width="1.2"/>' +
            '<rect x="4" y="74" width="86" height="58" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.3"/>' +
            '<line x1="4" y1="92" x2="90" y2="92" stroke="var(--line-strong)"/>' +
            '<line x1="4" y1="110" x2="90" y2="110" stroke="var(--line-strong)"/>' +
          '</g>' +
          '<text x="524" y="72" text-anchor="middle" font-size="14" font-weight="600" fill="var(--accent)" ' + baseFont + ">每周搭起好几层</text>" +
          '<text x="524" y="94" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + baseFont + ">全程仅约 13 个月</text>" +
          '<text x="524" y="114" text-anchor="middle" font-size="11.5" fill="var(--muted)" ' + baseFont + ">速度是计划的属性，而非人的属性</text>" +
        "</svg>"
      );
    }

    if (kind === "backlog-matrix") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 230" role="img" aria-label="按风险与验证难度划分 Backlog 的四象限">' +
          '<text x="210" y="22" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--secondary)" ' + baseFont + ">容易验证</text>" +
          '<text x="470" y="22" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--secondary)" ' + baseFont + ">难以验证</text>" +
          '<text x="42" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--secondary)" ' + baseFont + ">低风险</text>" +
          '<text x="42" y="176" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--secondary)" ' + baseFont + ">高风险</text>" +

          '<rect x="86" y="34" width="248" height="86" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>' +
          '<text x="210" y="71" text-anchor="middle" font-size="14" font-weight="700" fill="var(--accent)" ' + baseFont + ">批量自动推进</text>" +
          '<text x="210" y="93" text-anchor="middle" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">Agent 构建 + 自动校验 + 开关发布</text>" +

          '<rect x="346" y="34" width="248" height="86" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="470" y="71" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)" ' + baseFont + ">小范围试发观察</text>" +
          '<text x="470" y="93" text-anchor="middle" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">灰度放量，看数据保留或回滚</text>" +

          '<rect x="86" y="130" width="248" height="86" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="210" y="167" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)" ' + baseFont + ">人工审查完整证据</text>" +
          '<text x="210" y="189" text-anchor="middle" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">Agent 构建，人看测试/影子流量/指标</text>" +

          '<rect x="346" y="130" width="248" height="86" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>' +
          '<text x="470" y="167" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)" ' + baseFont + ">把人的时间花在这里</text>" +
          '<text x="470" y="189" text-anchor="middle" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">定价、核心体验与用户信任基石</text>" +
        "</svg>"
      );
    }

    if (kind === "experiment-funnel") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 198" role="img" aria-label="10个真原型逐层筛选实验漏斗">' +
          '<polygon points="90,16 550,16 516,54 124,54" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="320" y="40" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" ' + baseFont + ">10 个真实可运行原型（非静态线框图）</text>" +

          '<polygon points="134,62 506,62 470,100 170,100" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="320" y="86" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" ' + baseFont + ">内部试用 1 天后剩下 5 个 → 各找 5 位用户测试</text>" +

          '<polygon points="182,108 458,108 424,144 216,144" fill="var(--accent-soft)" stroke="var(--accent)"/>' +
          '<text x="320" y="131" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--accent)" ' + baseFont + ">2–3 个进入小样本 / 假门测试</text>" +

          '<polygon points="228,152 412,152 384,186 256,186" fill="var(--accent)" stroke="var(--accent)"/>' +
          '<text x="320" y="174" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--on-accent)" ' + baseFont + ">最终 1 个上正式 A/B 测试</text>" +
        "</svg>"
      );
    }

    if (kind === "walk-out-in") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 132" role="img" aria-label="走出房间再走回来：100x灵魂拷问">' +
          '<rect x="34" y="34" width="144" height="60" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="106" y="69" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)" ' + baseFont + ">走出办公室</text>" +
          '<line x1="178" y1="64" x2="236" y2="64" stroke="var(--accent)" stroke-width="1.8"/>' +
          '<polygon points="234,59 244,64 234,69" fill="var(--accent)"/>' +
          '<rect x="246" y="34" width="144" height="60" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="318" y="69" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)" ' + baseFont + ">推门再走回来</text>" +
          '<line x1="390" y1="64" x2="444" y2="64" stroke="var(--accent)" stroke-width="1.8"/>' +
          '<polygon points="442,59 452,64 442,69" fill="var(--accent)"/>' +
          '<rect x="454" y="24" width="154" height="80" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>' +
          '<text x="531" y="57" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--accent)" ' + baseFont + ">全新团队今天</text>" +
          '<text x="531" y="78" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--accent)" ' + baseFont + ">会造什么产品？</text>" +
        "</svg>"
      );
    }

    if (kind === "inventory-box") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 640 132" role="img" aria-label="做完但未交付就是库存">' +
          '<rect x="34" y="38" width="128" height="54" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="98" y="70" text-anchor="middle" font-size="13.5" font-weight="600" fill="var(--ink)" ' + baseFont + ">10x 快速造完</text>" +
          '<line x1="162" y1="65" x2="218" y2="65" stroke="var(--line-strong)" stroke-width="1.8"/>' +
          '<polygon points="216,60 226,65 216,70" fill="var(--line-strong)"/>' +
          '<rect x="228" y="24" width="194" height="82" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 3"/>' +
          '<text x="325" y="58" text-anchor="middle" font-size="15" font-weight="700" fill="var(--accent)" ' + baseFont + ">积压库存（Inventory）</text>" +
          '<text x="325" y="80" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + baseFont + ">已做完 · 堵在审批 / 未发布</text>" +
          '<line x1="422" y1="65" x2="478" y2="65" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="4 4"/>' +
          '<rect x="480" y="38" width="126" height="54" rx="4" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4"/>' +
          '<text x="543" y="70" text-anchor="middle" font-size="13" fill="var(--muted)" ' + baseFont + ">真实用户价值</text>" +
        "</svg>"
      );
    }

    if (kind === "elad-two-gaps") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 236" role="img" aria-label="AI能力指数增长与传播普及线性滞后形成的两大鸿沟">' +
          '<line x1="60" y1="196" x2="500" y2="196" stroke="var(--line-strong)" stroke-width="1.4"/>' +
          '<line x1="60" y1="24" x2="60" y2="196" stroke="var(--line-strong)" stroke-width="1.4"/>' +
          '<text x="26" y="114" text-anchor="middle" font-size="11.5" fill="var(--muted)" transform="rotate(-90 26 114)" ' + baseFont + ">发展水平</text>" +
          '<text x="280" y="220" text-anchor="middle" font-size="11.5" fill="var(--muted)" ' + baseFont + ">时间 →</text>" +
          '<path d="M60 196 Q290 186 484 34" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
          '<line x1="60" y1="196" x2="484" y2="112" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 3"/>' +
          '<line x1="60" y1="196" x2="484" y2="164" stroke="var(--secondary)" stroke-width="1.8" stroke-dasharray="2 3"/>' +
          '<text x="476" y="28" text-anchor="end" font-size="12" font-weight="700" fill="var(--accent)" ' + baseFont + ">AI 能力（指数级增长）</text>" +
          '<text x="476" y="104" text-anchor="end" font-size="11.5" font-weight="600" fill="var(--ink)" ' + baseFont + ">AI 信息传播（线性 · 中速）</text>" +
          '<text x="476" y="156" text-anchor="end" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">AI 落地普及（线性 · 平缓）</text>" +
          '<path d="M504 36 H514 V110 H504" fill="none" stroke="var(--accent)" stroke-width="1.5"/>' +
          '<text x="524" y="70" font-size="12" font-weight="700" fill="var(--accent)" ' + baseFont + ">认知鸿沟</text>" +
          '<text x="524" y="88" font-size="10.5" fill="var(--muted)" ' + monoFont + ">UNDERSTANDING GAP</text>" +
          '<path d="M504 114 H514 V164 H504" fill="none" stroke="var(--ink)" stroke-width="1.5"/>' +
          '<text x="524" y="136" font-size="12" font-weight="700" fill="var(--ink)" ' + baseFont + ">落地鸿沟</text>" +
          '<text x="524" y="154" font-size="10.5" fill="var(--muted)" ' + monoFont + ">DEPLOYMENT GAP</text>" +
        "</svg>"
      );
    }

    if (kind === "elad-frontier-usage") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 230" role="img" aria-label="前沿用户与中位用户在各任务上的AI消息量倍数差异">' +
          '<text x="20" y="22" font-size="11.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">95 分位前沿用户 vs 中位用户 · 每人消息量倍数（OpenAI 企业报告）</text>" +
          '<text x="150" y="56" text-anchor="end" font-size="12" font-weight="700" fill="var(--accent)" ' + baseFont + ">编程（最大差距）</text>" +
          '<rect x="164" y="42" width="442" height="20" rx="3" fill="var(--accent)"/>' +
          '<text x="616" y="57" font-size="12.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">17x</text>" +

          '<text x="150" y="88" text-anchor="end" font-size="12" fill="var(--ink)" ' + baseFont + ">写作与沟通</text>" +
          '<rect x="164" y="74" width="286" height="20" rx="3" fill="var(--ink)" opacity="0.78"/>' +
          '<text x="460" y="89" font-size="12" font-weight="600" fill="var(--ink)" ' + monoFont + ">11x</text>" +

          '<text x="150" y="120" text-anchor="end" font-size="12" fill="var(--ink)" ' + baseFont + ">分析与计算</text>" +
          '<rect x="164" y="106" width="260" height="20" rx="3" fill="var(--ink)" opacity="0.68"/>' +
          '<text x="434" y="121" font-size="12" font-weight="600" fill="var(--ink)" ' + monoFont + ">10x</text>" +

          '<text x="150" y="152" text-anchor="end" font-size="12" fill="var(--secondary)" ' + baseFont + ">操作与流程指南</text>" +
          '<rect x="164" y="138" width="234" height="20" rx="3" fill="var(--line-strong)"/>' +
          '<text x="408" y="153" font-size="12" fill="var(--secondary)" ' + monoFont + ">9x</text>" +

          '<text x="150" y="184" text-anchor="end" font-size="12" fill="var(--secondary)" ' + baseFont + ">信息检索收集</text>" +
          '<rect x="164" y="170" width="234" height="20" rx="3" fill="var(--line-strong)"/>' +
          '<text x="408" y="185" font-size="12" fill="var(--secondary)" ' + monoFont + ">9x</text>" +

          '<text x="150" y="216" text-anchor="end" font-size="12" fill="var(--secondary)" ' + baseFont + ">创意媒体生成</text>" +
          '<rect x="164" y="202" width="208" height="20" rx="3" fill="var(--line-strong)"/>' +
          '<text x="382" y="217" font-size="12" fill="var(--secondary)" ' + monoFont + ">8x</text>" +
        "</svg>"
      );
    }

    if (kind === "elad-cyber-spike") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 212" role="img" aria-label="桥水估算年化网络安全事件飙升曲线">' +
          '<line x1="70" y1="172" x2="616" y2="172" stroke="var(--line-strong)" stroke-width="1.4"/>' +
          '<line x1="70" y1="24" x2="70" y2="172" stroke="var(--line-strong)" stroke-width="1.4"/>' +
          '<text x="58" y="150" text-anchor="end" font-size="11" fill="var(--muted)" ' + monoFont + ">2k</text>" +
          '<text x="58" y="114" text-anchor="end" font-size="11" fill="var(--muted)" ' + monoFont + ">5k</text>" +
          '<text x="58" y="42" text-anchor="end" font-size="11" fill="var(--accent)" ' + monoFont + ">10k</text>" +
          '<text x="90" y="194" text-anchor="middle" font-size="11" fill="var(--muted)" ' + monoFont + ">2017</text>" +
          '<text x="276" y="194" text-anchor="middle" font-size="11" fill="var(--muted)" ' + monoFont + ">2022</text>" +
          '<text x="488" y="194" text-anchor="middle" font-size="11" fill="var(--secondary)" ' + monoFont + ">2026.08</text>" +
          '<text x="596" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)" ' + monoFont + ">2026.11</text>" +
          '<line x1="488" y1="24" x2="488" y2="172" stroke="var(--line-strong)" stroke-width="1.2" stroke-dasharray="4 4"/>' +
          '<text x="480" y="40" text-anchor="end" font-size="11" fill="var(--secondary)" ' + baseFont + ">2026.08 开放权重模型发布</text>" +
          '<path d="M90 150 L210 144 L340 134 L488 118 L544 82 L596 40" fill="none" stroke="var(--accent)" stroke-width="2.6"/>' +
          '<circle cx="596" cy="40" r="4.5" fill="var(--accent)"/>' +
          '<text x="584" y="34" text-anchor="end" font-size="12" font-weight="700" fill="var(--accent)" ' + monoFont + ">9,800</text>" +
        "</svg>"
      );
    }

    if (kind === "elad-rsi-hours") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 186" role="img" aria-label="员工数增长与Agent工时增长倍数对比">' +
          '<text x="20" y="24" font-size="11.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">相对于 2025 年秋基准的增长倍数（弱 RSI 进展指标）</text>" +
          '<rect x="20" y="44" width="196" height="118" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="118" y="86" text-anchor="middle" font-size="30" font-weight="700" fill="var(--ink)" ' + monoFont + ">2.7×</text>" +
          '<text x="118" y="116" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" ' + baseFont + ">人类员工数量</text>" +
          '<text x="118" y="138" text-anchor="middle" font-size="11" fill="var(--muted)" ' + baseFont + ">线性稳步扩张</text>" +

          '<rect x="242" y="44" width="196" height="118" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>' +
          '<text x="340" y="86" text-anchor="middle" font-size="30" font-weight="700" fill="var(--accent)" ' + monoFont + ">330×</text>" +
          '<text x="340" y="116" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" ' + baseFont + ">10+ Agent 团队工时</text>" +
          '<text x="340" y="138" text-anchor="middle" font-size="11" fill="var(--secondary)" ' + baseFont + ">多智能体蜂群协作</text>" +

          '<rect x="464" y="44" width="196" height="118" rx="4" fill="var(--accent)" stroke="var(--accent)"/>' +
          '<text x="562" y="86" text-anchor="middle" font-size="30" font-weight="700" fill="var(--on-accent)" ' + monoFont + ">500×</text>" +
          '<text x="562" y="116" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-accent)" ' + baseFont + ">总 Agent 工时</text>" +
          '<text x="562" y="138" text-anchor="middle" font-size="11" fill="var(--on-accent)" ' + baseFont + ">模型参与构建下一代模型</text>" +
        "</svg>"
      );
    }

    if (kind === "dankoe-ego-stages") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 218" role="img" aria-label="自我发展的9个阶段心智阶梯">' +
          '<text x="20" y="22" font-size="11" font-weight="600" fill="var(--accent)" ' + monoFont + ">9 STAGES OF EGO DEVELOPMENT // 心智演进的 9 个阶段</text>" +
          '<rect x="20" y="150" width="194" height="48" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="32" y="170" font-size="11.5" font-weight="700" fill="var(--muted)" ' + baseFont + ">阶段 1–3 · 求生与从众</text>" +
          '<text x="32" y="188" font-size="11" fill="var(--secondary)" ' + baseFont + ">冲动期 → 自我保护 → 从众期</text>" +

          '<path d="M218 174H242" stroke="var(--line-strong)" stroke-width="1.6"/>' +
          '<polygon points="240,170 247,174 240,178" fill="var(--line-strong)"/>' +

          '<rect x="248" y="96" width="194" height="72" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>' +
          '<text x="260" y="118" font-size="11.5" font-weight="700" fill="var(--accent)" ' + baseFont + ">阶段 4–6 · 觉醒与独立</text>" +
          '<text x="260" y="138" font-size="11" fill="var(--ink)" ' + baseFont + ">自我觉察 → 尽责自律 → 个体主义</text>" +
          '<text x="260" y="156" font-size="10.5" fill="var(--secondary)" ' + baseFont + ">多数寻求改变的读者正处于此区间</text>" +

          '<path d="M446 120H470" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<polygon points="468,116 475,120 468,124" fill="var(--accent)"/>' +

          '<rect x="476" y="40" width="184" height="84" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>' +
          '<text x="488" y="62" font-size="11.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">阶段 7–9 · 系统与合一</text>" +
          '<text x="488" y="82" font-size="11" fill="var(--secondary)" ' + baseFont + ">战略家 → 建构觉察 → 合一期</text>" +
          '<text x="488" y="102" font-size="10.5" fill="var(--muted)" ' + baseFont + ">看清所有身份皆为有用框架</text>" +
        "</svg>"
      );
    }

    if (kind === "dankoe-cybernetics") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 180" role="img" aria-label="控制论小船持续纠偏驶向灯塔示意图">' +
          '<line x1="88" y1="104" x2="564" y2="104" stroke="var(--line-strong)" stroke-width="1.2" stroke-dasharray="5 4"/>' +
          '<path d="M96 104 Q180 44 268 104 T440 104 T558 100" fill="none" stroke="var(--accent)" stroke-width="2.2"/>' +
          '<rect x="28" y="82" width="68" height="42" rx="4" fill="var(--inset)" stroke="var(--ink)" stroke-width="1.3"/>' +
          '<text x="62" y="108" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" ' + baseFont + ">小船</text>" +
          '<text x="184" y="54" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--accent)" ' + baseFont + ">偏左 → 向右修正</text>" +
          '<text x="356" y="156" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--accent)" ' + baseFont + ">偏右 → 向左修正</text>" +
          '<rect x="568" y="64" width="84" height="68" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>' +
          '<text x="610" y="94" text-anchor="middle" font-size="14" font-weight="700" fill="var(--accent)" ' + baseFont + ">灯塔</text>" +
          '<text x="610" y="114" text-anchor="middle" font-size="11" fill="var(--secondary)" ' + baseFont + ">你的真实目标</text>" +
          '<text x="340" y="24" text-anchor="middle" font-size="11.5" fill="var(--muted)" ' + baseFont + ">目标 → 行动 → 感知偏差 → 调整舵向 → 持续迭代</text>" +
        "</svg>"
      );
    }

    if (kind === "karpathy-llm-wiki") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 186" role="img" aria-label="Karpathy LLM个人知识库工作流闭环">' +
          '<rect x="20" y="42" width="136" height="86" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="88" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)" ' + monoFont + ">raw/ 原始库</text>" +
          '<text x="88" y="92" text-anchor="middle" font-size="11" fill="var(--secondary)" ' + baseFont + ">Web Clipper 剪藏</text>" +
          '<text x="88" y="110" text-anchor="middle" font-size="11" fill="var(--muted)" ' + baseFont + ">文章/论文/本地图片</text>" +

          '<path d="M158 85H182" stroke="var(--accent)" stroke-width="1.7"/>' +
          '<polygon points="180,81 187,85 180,89" fill="var(--accent)"/>' +

          '<rect x="188" y="42" width="144" height="86" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>' +
          '<text x="260" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent)" ' + baseFont + ">LLM 增量编译</text>" +
          '<text x="260" y="92" text-anchor="middle" font-size="11" fill="var(--ink)" ' + baseFont + ">生成 .md 维基与双链</text>" +
          '<text x="260" y="110" text-anchor="middle" font-size="11" fill="var(--secondary)" ' + baseFont + ">规则写在 AGENTS.md</text>" +

          '<path d="M334 85H358" stroke="var(--accent)" stroke-width="1.7"/>' +
          '<polygon points="356,81 363,85 356,89" fill="var(--accent)"/>' +

          '<rect x="364" y="42" width="136" height="86" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="432" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">Obsidian 视图</text>" +
          '<text x="432" y="92" text-anchor="middle" font-size="11" fill="var(--secondary)" ' + baseFont + ">浏览百科 / Marp 幻灯</text>" +
          '<text x="432" y="110" text-anchor="middle" font-size="11" fill="var(--muted)" ' + baseFont + ">人看，LLM 全权维护</text>" +

          '<path d="M502 85H526" stroke="var(--accent)" stroke-width="1.7"/>' +
          '<polygon points="524,81 531,85 524,89" fill="var(--accent)"/>' +

          '<rect x="532" y="42" width="128" height="86" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.3"/>' +
          '<text x="596" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">问答与自检</text>" +
          '<text x="596" y="92" text-anchor="middle" font-size="11" fill="var(--secondary)" ' + baseFont + ">CLI 检索 / 报告图表</text>" +
          '<text x="596" y="110" text-anchor="middle" font-size="11" fill="var(--accent)" ' + baseFont + ">Linting 查错补缺</text>" +

          '<path d="M596 128 V156 H260 V132" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
          '<polygon points="256,134 260,128 264,134" fill="var(--accent)"/>' +
          '<text x="428" y="172" text-anchor="middle" font-size="11" fill="var(--accent)" ' + baseFont + ">每一次问答产出再次归档回维基，知识库持续复利成长</text>" +
        "</svg>"
      );
    }

    if (kind === "astra-fig1-arch") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 306" role="img" aria-label="图01：4角色AI研发团队与3车道配额路由架构">' +
          '<text x="20" y="22" font-size="11" font-weight="600" fill="var(--accent)" ' + monoFont + ">FIGURE 01 // 3 车道配额路由 + 4 角色 AI 研发团队</text>" +
          '<rect x="20" y="34" width="200" height="76" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="32" y="54" font-size="11" font-weight="700" fill="var(--muted)" ' + monoFont + ">车道 1 // gpt-6.2-sol</text>" +
          '<text x="32" y="74" font-size="13" font-weight="600" fill="var(--ink)" ' + baseFont + ">日常轻量改动与脚手架</text>" +
          '<text x="32" y="94" font-size="11" fill="var(--secondary)" ' + baseFont + ">格式化、小脚本、单文件修复</text>" +

          '<rect x="240" y="34" width="200" height="76" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>' +
          '<text x="252" y="54" font-size="11" font-weight="700" fill="var(--accent)" ' + monoFont + ">车道 2 // astra (medium)</text>" +
          '<text x="252" y="74" font-size="13" font-weight="700" fill="var(--ink)" ' + baseFont + ">主力日常开发与审查</text>" +
          '<text x="252" y="94" font-size="11" fill="var(--secondary)" ' + baseFont + ">多文件特性、调试、UI、Review</text>" +

          '<rect x="460" y="34" width="200" height="76" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.4"/>' +
          '<text x="472" y="54" font-size="11" font-weight="700" fill="var(--ink)" ' + monoFont + ">车道 3 // Persistent ∞</text>" +
          '<text x="472" y="74" font-size="13" font-weight="600" fill="var(--ink)" ' + baseFont + ">过夜自主冲刺（最长 24h）</text>" +
          '<text x="472" y="94" font-size="11" fill="var(--secondary)" ' + baseFont + ">大迁移、清死代码、端到端构建</text>" +

          '<line x1="20" y1="128" x2="660" y2="128" stroke="var(--line)" stroke-dasharray="4 4"/>' +

          '<rect x="20" y="144" width="146" height="122" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="32" y="164" font-size="10.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">ROLE 01 · SKILL</text>" +
          '<text x="32" y="186" font-size="13.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">架构师 Architect</text>" +
          '<text x="32" y="206" font-size="11" fill="var(--secondary)" ' + baseFont + ">读入口/类型/测试</text>" +
          '<text x="32" y="223" font-size="11" fill="var(--secondary)" ' + baseFont + ">拆里程碑写 DONE.md</text>" +
          '<text x="32" y="248" font-size="10.5" fill="var(--muted)" ' + baseFont + ">产出：范围方案+门禁</text>" +

          '<path d="M168 205H188" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<polygon points="186,201 193,205 186,209" fill="var(--accent)"/>' +

          '<rect x="194" y="144" width="146" height="122" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="206" y="164" font-size="10.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">ROLE 02 · SKILL</text>" +
          '<text x="206" y="186" font-size="13.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">构建者 Builder</text>" +
          '<text x="206" y="206" font-size="11" fill="var(--secondary)" ' + baseFont + ">按边界交付最小 Diff</text>" +
          '<text x="206" y="223" font-size="11" fill="var(--secondary)" ' + baseFont + ">每 30m 记 PROGRESS</text>" +
          '<text x="206" y="248" font-size="10.5" fill="var(--muted)" ' + baseFont + ">产出：代码+通过单测</text>" +

          '<path d="M342 205H362" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<polygon points="360,201 367,205 360,209" fill="var(--accent)"/>' +

          '<rect x="368" y="144" width="146" height="122" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="380" y="164" font-size="10.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">ROLE 03 · MCP</text>" +
          '<text x="380" y="186" font-size="13.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">UI 审查员</text>" +
          '<text x="380" y="206" font-size="11" fill="var(--secondary)" ' + baseFont + ">Playwright 双端截图</text>" +
          '<text x="380" y="223" font-size="11" fill="var(--secondary)" ' + baseFont + ">查控制台/间距/溢出</text>" +
          '<text x="380" y="248" font-size="10.5" fill="var(--muted)" ' + baseFont + ">产出：实测截图验证</text>" +

          '<path d="M516 205H536" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<polygon points="534,201 541,205 534,209" fill="var(--accent)"/>' +

          '<rect x="542" y="144" width="118" height="122" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>' +
          '<text x="552" y="164" font-size="10.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">ROLE 04 · QA</text>" +
          '<text x="552" y="186" font-size="13.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">QA 验收员</text>" +
          '<text x="552" y="206" font-size="11" fill="var(--secondary)" ' + baseFont + ">审计 git diff</text>" +
          '<text x="552" y="223" font-size="11" fill="var(--secondary)" ' + baseFont + ">全套重跑验收</text>" +
          '<text x="552" y="248" font-size="10.5" fill="var(--accent)" ' + baseFont + ">产出：可发布版本</text>" +

          '<text x="20" y="292" font-size="11.5" fill="var(--muted)" ' + baseFont + ">并行子代理：在 Codex CLI 中运行 /subagents，可让方案 A 与方案 B 并行产出并排对比后再合并。</text>" +
        "</svg>"
      );
    }

    if (kind === "astra-fig2-blueprint") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 282" role="img" aria-label="图02：7文件团队目录结构与Codex指令优先级及3条核心规则">' +
          '<text x="20" y="22" font-size="11" font-weight="600" fill="var(--accent)" ' + monoFont + ">FIGURE 02 // 7 文件团队蓝图 · 指令合并优先级 · OpenAI 3 条核心规则</text>" +

          '<rect x="20" y="36" width="234" height="226" rx="4" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="34" y="58" font-size="12" font-weight="700" fill="var(--ink)" ' + monoFont + ">your-project/</text>" +
          '<text x="44" y="80" font-size="11.5" fill="var(--accent)" ' + monoFont + ">├─ AGENTS.md (栈+3规则)</text>" +
          '<text x="44" y="100" font-size="11.5" fill="var(--ink)" ' + monoFont + ">├─ DONE.md (可测退出门禁)</text>" +
          '<text x="44" y="120" font-size="11.5" fill="var(--ink)" ' + monoFont + ">├─ PROGRESS.md (30m日志)</text>" +
          '<text x="44" y="140" font-size="11.5" fill="var(--secondary)" ' + monoFont + ">└─ .agents/skills/</text>" +
          '<text x="56" y="160" font-size="11" fill="var(--secondary)" ' + monoFont + ">├─ architect/SKILL.md</text>" +
          '<text x="56" y="178" font-size="11" fill="var(--secondary)" ' + monoFont + ">├─ builder/SKILL.md</text>" +
          '<text x="56" y="196" font-size="11" fill="var(--secondary)" ' + monoFont + ">├─ ui-reviewer/SKILL.md</text>" +
          '<text x="56" y="214" font-size="11" fill="var(--secondary)" ' + monoFont + ">└─ qa-verifier/SKILL.md</text>" +
          '<text x="34" y="246" font-size="10.5" fill="var(--muted)" ' + baseFont + ">仅按需加载当前角色，不拖累上下文</text>" +

          '<rect x="270" y="36" width="390" height="82" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="284" y="56" font-size="11" font-weight="700" fill="var(--muted)" ' + baseFont + ">启动时 Codex 自上而下合并指令（上限 32 KiB，越近优先级越高）</text>" +
          '<rect x="284" y="68" width="110" height="36" rx="3" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="339" y="84" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)" ' + monoFont + ">~/.codex/</text>" +
          '<text x="339" y="98" text-anchor="middle" font-size="10" fill="var(--muted)" ' + baseFont + ">全局默认</text>" +
          '<path d="M396 86H412" stroke="var(--accent)" stroke-width="1.5"/>' +
          '<rect x="414" y="68" width="110" height="36" rx="3" fill="var(--accent-soft)" stroke="var(--accent)"/>' +
          '<text x="469" y="84" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent)" ' + monoFont + ">&lt;repo&gt;/</text>" +
          '<text x="469" y="98" text-anchor="middle" font-size="10" fill="var(--secondary)" ' + baseFont + ">仓库根规则</text>" +
          '<path d="M526 86H542" stroke="var(--accent)" stroke-width="1.5"/>' +
          '<rect x="544" y="68" width="102" height="36" rx="3" fill="var(--inset)" stroke="var(--line-strong)"/>' +
          '<text x="595" y="84" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)" ' + monoFont + ">nested/</text>" +
          '<text x="595" y="98" text-anchor="middle" font-size="10" fill="var(--muted)" ' + baseFont + ">子目录覆盖</text>" +

          '<rect x="270" y="132" width="390" height="130" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="284" y="152" font-size="11.5" font-weight="700" fill="var(--ink)" ' + baseFont + ">写进 AGENTS.md 的 3 条 OpenAI 官方 Codex 系统规则</text>" +
          '<text x="284" y="176" font-size="11.5" font-weight="600" fill="var(--accent)" ' + baseFont + ">01 面对质疑：</text>" +
          '<text x="366" y="176" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">按事实评估反馈，有理据理力争，有错直接承认并修正</text>" +
          '<text x="284" y="202" font-size="11.5" font-weight="600" fill="var(--accent)" ' + baseFont + ">02 遇到阻碍：</text>" +
          '<text x="366" y="202" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">在任务范围内切换方案继续推进，绝不轻易卡停</text>" +
          '<text x="284" y="228" font-size="11.5" font-weight="600" fill="var(--accent)" ' + baseFont + ">03 长时运行：</text>" +
          '<text x="366" y="228" font-size="11.5" fill="var(--secondary)" ' + baseFont + ">约每 60 秒在自然节点汇报简短进展，随后继续执行</text>" +
          '<text x="284" y="251" font-size="10.5" fill="var(--muted)" ' + monoFont + ">$openai-docs migrate this project to gpt-6.3-astra</text>" +
        "</svg>"
      );
    }

    if (kind === "astra-fig3-persistent") {
      return (
        '<svg class="article-diagram-svg" viewBox="0 0 680 232" role="img" aria-label="图03：24小时Persistent过夜冲刺闭环">' +
          '<text x="20" y="22" font-size="11" font-weight="600" fill="var(--accent)" ' + monoFont + ">FIGURE 03 // 24 小时 PERSISTENT (∞) 过夜冲刺闭环</text>" +

          '<rect x="20" y="38" width="144" height="106" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="32" y="58" font-size="10.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">T=00 // 启动</text>" +
          '<text x="32" y="80" font-size="13" font-weight="700" fill="var(--ink)" ' + baseFont + ">定范围并点 ∞</text>" +
          '<text x="32" y="100" font-size="11" fill="var(--secondary)" ' + baseFont + ">DONE.md 写硬指标</text>" +
          '<text x="32" y="118" font-size="11" fill="var(--secondary)" ' + baseFont + ">设定 4–12h 预算</text>" +

          '<path d="M166 91H186" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<polygon points="184,87 191,91 184,95" fill="var(--accent)"/>' +

          '<rect x="192" y="38" width="144" height="106" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="204" y="58" font-size="10.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">T=30m..6h // 循环</text>" +
          '<text x="204" y="80" font-size="13" font-weight="700" fill="var(--ink)" ' + baseFont + ">构建 + 自动自检</text>" +
          '<text x="204" y="100" font-size="11" fill="var(--secondary)" ' + baseFont + ">四角色接力跑测试</text>" +
          '<text x="204" y="118" font-size="11" fill="var(--secondary)" ' + baseFont + ">每 30m 写进度表</text>" +

          '<path d="M338 91H358" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<polygon points="356,87 363,91 356,95" fill="var(--accent)"/>' +

          '<rect x="364" y="38" width="144" height="106" rx="4" fill="var(--surface)" stroke="var(--line-strong)"/>' +
          '<text x="376" y="58" font-size="10.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">中途 // 纠偏</text>" +
          '<text x="376" y="80" font-size="13" font-weight="700" fill="var(--ink)" ' + baseFont + ">不重置微调方向</text>" +
          '<text x="376" y="100" font-size="11" fill="var(--secondary)" ' + baseFont + ">手机/电脑看进度日志</text>" +
          '<text x="376" y="118" font-size="11" fill="var(--secondary)" ' + baseFont + ">失败 2 次自动换方案</text>" +

          '<path d="M510 91H530" stroke="var(--accent)" stroke-width="1.6"/>' +
          '<polygon points="528,87 535,91 528,95" fill="var(--accent)"/>' +

          '<rect x="536" y="38" width="124" height="106" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>' +
          '<text x="546" y="58" font-size="10.5" font-weight="700" fill="var(--accent)" ' + monoFont + ">清晨 // 交付</text>" +
          '<text x="546" y="80" font-size="13" font-weight="700" fill="var(--ink)" ' + baseFont + ">验收就绪版本</text>" +
          '<text x="546" y="100" font-size="11" fill="var(--secondary)" ' + baseFont + ">代码 + 双端截图</text>" +
          '<text x="546" y="118" font-size="11" fill="var(--accent)" ' + baseFont + ">DONE.md 全部 PASS</text>" +

          '<rect x="20" y="160" width="640" height="56" rx="4" fill="var(--inset)" stroke="var(--line)"/>' +
          '<text x="34" y="182" font-size="11.5" font-weight="600" fill="var(--ink)" ' + baseFont + ">三条 API 静默避坑：</text>" +
          '<text x="162" y="182" font-size="11.5" fill="var(--secondary)" ' + baseFont + '>绝不传 effort:"none" · Persistent 模式省略固定 effort · 移除 mode:"pro" 并将 ultrafast 换为 fast</text>' +
          '<text x="34" y="203" font-size="11" fill="var(--muted)" ' + baseFont + ">四条过夜护栏：1. 可量化 DONE.md 门禁  2. 30 分钟 PROGRESS.md 日志  3. 锁定目录边界  4. 必须附真实单测与截图证据</text>" +
        "</svg>"
      );
    }

    // revert-rate-chart
    return (
      '<svg class="article-diagram-svg" viewBox="0 0 640 204" role="img" aria-label="不同倍数下的回滚率曲线对比">' +
        '<line x1="74" y1="166" x2="584" y2="166" stroke="var(--line-strong)" stroke-width="1.4"/>' +
        '<line x1="74" y1="24" x2="74" y2="166" stroke="var(--line-strong)" stroke-width="1.4"/>' +
        '<text x="32" y="98" text-anchor="middle" font-size="12" fill="var(--muted)" transform="rotate(-90 32 98)" ' + baseFont + ">回滚率（Revert Rate）</text>" +
        '<text x="128" y="188" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + monoFont + ">2x</text>" +
        '<text x="264" y="188" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + monoFont + ">5x</text>" +
        '<text x="404" y="188" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + monoFont + ">10x</text>" +
        '<text x="544" y="188" text-anchor="middle" font-size="12" fill="var(--secondary)" ' + monoFont + ">100x</text>" +
        '<path d="M128 148 Q264 134 404 82 T544 34" fill="none" stroke="var(--accent)" stroke-width="2.4"/>' +
        '<circle cx="544" cy="34" r="4" fill="var(--accent)"/>' +
        '<text x="518" y="28" text-anchor="end" font-size="12" font-weight="600" fill="var(--accent)" ' + baseFont + ">跳过验证检查（垃圾激增）</text>" +
        '<path d="M128 150 L264 146 L404 144 L544 142" fill="none" stroke="var(--ink)" stroke-width="2.2"/>' +
        '<circle cx="544" cy="142" r="4" fill="var(--ink)"/>' +
        '<text x="536" y="132" text-anchor="end" font-size="12" font-weight="600" fill="var(--ink)" ' + baseFont + ">补齐验证后再加零（保持平稳）</text>" +
      "</svg>"
    );
  }

  // ---------- 筛选逻辑 ----------
  function getFilteredItems() {
    var q = state.query.trim().toLowerCase();
    return ITEMS.filter(function (item) {
      if (state.topic !== "all" && item.topic !== state.topic) return false;
      if (state.format !== "all" && item.type !== state.format) return false;
      if (state.tag) {
        var tags = Array.isArray(item.tags) ? item.tags : [];
        var matchedTag = tags.some(function (t) {
          return t.toLowerCase() === state.tag.toLowerCase();
        });
        if (!matchedTag) return false;
      }
      if (q) {
        var meta = item.meta || {};
        var haystack = [
          item.title,
          item.note,
          getTopicLabel(item.topic, false),
          getFormatLabel(item.type, false),
          (item.tags || []).join(" "),
          meta.repo || "",
          meta.author || "",
          meta.quote || "",
          meta.platform || ""
        ].join(" ").toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  // ---------- 单条编目条目渲染 ----------
  function renderEntryCard(item, indexNum) {
    var saved = state.savedIds.has(item.id);
    var meta = item.meta || {};
    var isVideo = item.type === "video";
    var isPost = item.type === "post";
    var isProject = item.type === "project";
    var hasArticle = Boolean(ARTICLES[item.id]);
    var numStr = indexNum < 10 ? "0" + indexNum : String(indexNum);

    var sourcePieces = [];
    if (isProject) {
      if (meta.repo) sourcePieces.push(esc(meta.repo));
      if (meta.lang) sourcePieces.push(esc(meta.lang));
    } else {
      if (meta.author) sourcePieces.push(esc(meta.author));
      if (meta.platform) sourcePieces.push(esc(meta.platform));
    }

    return (
      '<article class="entry-item" data-open-item="' + esc(item.id) + '" tabindex="0" role="button" aria-label="打开阅读：' + esc(item.title) + '">' +
        '<div class="entry-num">' + numStr + "</div>" +
        '<div class="entry-body">' +
          '<div class="entry-head">' +
            '<div class="entry-badges">' +
              '<span class="stamp-badge type-' + esc(item.type) + '">' + esc(getFormatLabel(item.type, true)) + "</span>" +
              (hasArticle ? '<span class="stamp-badge is-fulltext">全文译文</span>' : "") +
              "<span>" + esc(getTopicLabel(item.topic, true)) + "</span>" +
              '<span aria-hidden="true">·</span>' +
              '<span class="font-mono">' + esc(item.date) + "</span>" +
            "</div>" +
            '<button type="button" class="bookmark-btn' + (saved ? " is-saved" : "") + '" data-toggle-save="' + esc(item.id) + '" aria-label="' + (saved ? "移出稍后看书签" : "加入稍后看书签") + '" title="' + (saved ? "已收藏" : "稍后看") + '">' +
              ICONS.bookmark(saved) +
            "</button>" +
          "</div>" +
          '<div class="entry-content-wrap' + (isVideo ? " is-video" : "") + '">' +
            "<div>" +
              '<h3 class="entry-title">' + esc(item.title) + "</h3>" +
              (isPost && meta.quote ? '<blockquote class="entry-quote">' + esc(meta.quote) + "</blockquote>" : "") +
              '<p class="entry-note">' + esc(item.note) + "</p>" +
              '<div class="entry-meta-row">' +
                '<div class="entry-source-meta">' + sourcePieces.join(' <span aria-hidden="true">·</span> ') + "</div>" +
                '<span class="entry-more-hint">' + (hasArticle ? "阅读完整译文 →" : "进入详情页 →") + "</span>" +
              "</div>" +
            "</div>" +
            (isVideo ? renderVideoThumb(item) : "") +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  // ---------- 视图 1：首页精选库 ----------
  function renderFeedView() {
    var featured = null;
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].featured) {
        featured = ITEMS[i];
        break;
      }
    }
    var showFeatured = featured && state.topic === "all" && state.format === "all" && !state.tag && !state.query.trim();
    var list = getFilteredItems();
    var displayList = showFeatured
      ? list.filter(function (it) { return it.id !== featured.id; })
      : list;
    var startNum = showFeatured ? 2 : 1;

    var topicsHtml = (CONFIG.topics || []).map(function (t) {
      var active = state.topic === t.id;
      return (
        '<button type="button" class="topic-tab' + (active ? " is-active" : "") + '" data-topic="' + esc(t.id) + '">' +
          esc(t.label) +
        "</button>"
      );
    }).join("");

    var formats = CONFIG.formats || [];
    var formatsHtml = formats.map(function (f, idx) {
      var active = state.format === f.id;
      var sep = idx < formats.length - 1 ? '<span class="format-sep" aria-hidden="true">·</span>' : "";
      return (
        '<button type="button" class="format-tab' + (active ? " is-active" : "") + '" data-format="' + esc(f.id) + '">' +
          esc(f.label) +
        "</button>" + sep
      );
    }).join("");

    var featuredHtml = "";
    if (showFeatured) {
      var fMeta = featured.meta || {};
      var fSaved = state.savedIds.has(featured.id);
      var fHasArticle = Boolean(ARTICLES[featured.id]);
      featuredHtml =
        '<article class="featured-card" data-open-item="' + esc(featured.id) + '" tabindex="0" role="button" aria-label="打开阅读：' + esc(featured.title) + '">' +
          '<div class="featured-meta">' +
            '<span class="featured-kicker">' + esc(CONFIG.issueLabel || "Vol.1") + " · 本期卷首推荐 · 01" + (fHasArticle ? " · 全文译文" : "") + "</span>" +
            '<div class="featured-meta-right">' +
              '<span class="featured-date">' + esc(featured.date) + "</span>" +
              '<button type="button" class="bookmark-btn' + (fSaved ? " is-saved" : "") + '" data-toggle-save="' + esc(featured.id) + '" aria-label="' + (fSaved ? "移出稍后看书签" : "加入稍后看书签") + '" title="' + (fSaved ? "已收藏" : "稍后看") + '">' +
                ICONS.bookmark(fSaved) +
              "</button>" +
            "</div>" +
          "</div>" +
          '<h1 class="featured-title">' + esc(featured.title) + "</h1>" +
          '<p class="featured-note">' + esc(featured.note) + "</p>" +
          '<div class="featured-foot">' +
            '<span class="font-mono">' + esc(fMeta.repo || fMeta.author || "") + (fMeta.platform ? " · " + esc(fMeta.platform) : "") + "</span>" +
            '<span class="featured-readmore">' + (fHasArticle ? "阅读完整中文译文 →" : "进入详情页 →") + "</span>" +
          "</div>" +
        "</article>";
    }

    var listHtml = displayList.length
      ? '<div class="catalog-list">' + displayList.map(function (item, idx) { return renderEntryCard(item, idx + startNum); }).join("") + "</div>"
      : '<div class="empty-state">' +
          '<h3 class="empty-state-title">没有找到匹配的精选条目</h3>' +
          '<p class="empty-state-desc">换一个关键词，或清空当前的领域与标签筛选再看看。</p>' +
          '<button type="button" class="subtle-btn" data-reset-filters="1">重置全部筛选</button>' +
        "</div>";

    var sidebarCollectionsHtml = COLLECTIONS.slice(0, 4).map(function (c) {
      return (
        '<button type="button" class="sidebar-series-item" data-go-collection="' + esc(c.id) + '">' +
          '<span class="sidebar-series-num">' + esc(c.num) + "</span>" +
          '<span class="sidebar-series-title">' + esc(c.title) + "</span>" +
        "</button>"
      );
    }).join("");

    var sidebarTagsHtml = (CONFIG.featuredTags || []).map(function (tag) {
      var active = state.tag.toLowerCase() === tag.toLowerCase();
      return (
        '<button type="button" class="tag-chip' + (active ? " is-active" : "") + '" data-pick-tag="' + esc(tag) + '">' +
          "#" + esc(tag) +
        "</button>"
      );
    }).join("");

    return (
      '<div class="feed-layout">' +
        '<section class="feed-primary" aria-label="精选内容流">' +
          featuredHtml +
          '<div class="filter-bar">' +
            '<div class="topic-tabs" role="tablist" aria-label="内容领域筛选">' + topicsHtml + "</div>" +
            '<div class="format-row">' +
              '<div class="format-tabs" role="tablist" aria-label="内容形态筛选">' + formatsHtml + "</div>" +
              '<div class="filter-status">' +
                (state.tag
                  ? '<button type="button" class="active-tag-chip" data-clear-tag="1" title="移除标签筛选">#' + esc(state.tag) + " ×</button>"
                  : "") +
                "<span>共 " + list.length + " 条</span>" +
              "</div>" +
            "</div>" +
          "</div>" +
          listHtml +
        "</section>" +
        '<aside class="feed-sidebar" aria-label="书房导览">' +
          '<div class="sidebar-block">' +
            '<h2 class="sidebar-heading">关于书房</h2>' +
            '<p class="sidebar-copy">' + esc(CONFIG.sidebarIntro || "") + "</p>" +
          "</div>" +
          '<div class="sidebar-block">' +
            '<h2 class="sidebar-heading"><span>精选学习专题</span><a href="#collections" class="sidebar-more">全部 →</a></h2>' +
            '<div class="sidebar-series-list">' + sidebarCollectionsHtml + "</div>" +
          "</div>" +
          '<div class="sidebar-block">' +
            '<h2 class="sidebar-heading">常用主题词</h2>' +
            '<div class="tag-cloud">' + sidebarTagsHtml + "</div>" +
          "</div>" +
          '<div class="sidebar-block">' +
            '<h2 class="sidebar-heading">发现好项目或好文章？</h2>' +
            '<p class="sidebar-copy" style="margin-bottom: 12px;">欢迎向书房投稿推荐，收录后会署上你的名字，一起沉淀真正耐看的知识。</p>' +
            '<a href="#about" class="outline-cta">推荐好内容 →</a>' +
          "</div>" +
        "</aside>" +
      "</div>"
    );
  }

  // ---------- 轻量行内富文本渲染（支持 **加粗**、`代码`、[外链](https://...)） ----------
  function formatInlineText(str) {
    return esc(str)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function (_, label, url) {
        return '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="article-link">' + label + "</a>";
      })
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="article-inline-code">$1</code>');
  }

  function renderArticleBlocks(article, itemId) {
    if (!article || !Array.isArray(article.blocks)) return "";
    return article.blocks.map(function (b, idx) {
      if (b.type === "cover") {
        return (
          '<div class="article-cover">' +
            (b.image
              ? '<div class="article-cover-img-wrap"><img class="article-cover-img" src="' + esc(b.image) + '" alt="' + esc(b.title || "文章封面") + '" data-zoom-img="' + esc(b.image) + '" data-zoom-caption="' + esc(b.title || "") + '" /></div>'
              : "") +
            '<div class="article-cover-kicker">Full Chinese Translation · 完整中文译文</div>' +
            '<div class="article-cover-title">' + esc(b.title) + "</div>" +
            (b.subtitle ? '<p class="article-cover-sub">' + esc(b.subtitle) + "</p>" : "") +
          "</div>"
        );
      }
      if (b.type === "h2") {
        var hid = b.id ? "sec-" + esc(b.id) : "sec-" + idx;
        return '<h2 class="article-h2" id="' + hid + '">' + esc(b.text) + "</h2>";
      }
      if (b.type === "h3") {
        return '<h3 class="article-h3">' + esc(b.text) + "</h3>";
      }
      if (b.type === "quote") {
        return '<blockquote class="article-quote">' + formatInlineText(b.text) + "</blockquote>";
      }
      if (b.type === "tweet_quote") {
        return (
          '<aside class="article-tweet-card">' +
            '<div class="article-tweet-head">' +
              '<span class="article-tweet-author">' + esc(b.author || "") + "</span>" +
              "<span>" +
                (b.date ? esc(b.date) + " · " : "") +
                (b.url ? '<a href="' + esc(safeUrl(b.url)) + '" target="_blank" rel="noopener noreferrer" class="article-link">查看原推 ↗</a>' : "X 引用") +
              "</span>" +
            "</div>" +
            '<p class="article-tweet-body">' + formatInlineText(b.text || "") + "</p>" +
          "</aside>"
        );
      }
      if (b.type === "ul" && Array.isArray(b.items)) {
        return (
          '<ul class="article-ul">' +
            b.items.map(function (li) { return "<li>" + formatInlineText(li) + "</li>"; }).join("") +
          "</ul>"
        );
      }
      if (b.type === "ol" && Array.isArray(b.items)) {
        return (
          '<ol class="article-ol">' +
            b.items.map(function (li) { return "<li>" + formatInlineText(li) + "</li>"; }).join("") +
          "</ol>"
        );
      }
      if (b.type === "code") {
        return (
          '<div class="article-prompt-box">' +
            '<div class="article-prompt-head">' +
              "<span>" + esc(b.label || "代码 / 配置") + "</span>" +
              '<button type="button" class="article-prompt-copy" data-copy-prompt="' + esc(itemId) + ":" + idx + '">复制内容</button>' +
            "</div>" +
            '<pre class="article-code-pre">' + esc(b.text) + "</pre>" +
          "</div>"
        );
      }
      if (b.type === "image") {
        return (
          '<figure class="article-figure is-photo">' +
            '<button type="button" class="article-photo-btn" data-zoom-img="' + esc(b.src) + '" data-zoom-caption="' + esc(b.caption || b.alt || "") + '" aria-label="点击放大查看原图">' +
              '<img class="article-photo" src="' + esc(b.src) + '" alt="' + esc(b.alt || b.caption || "文章配图") + '" loading="lazy" />' +
            "</button>" +
            (b.caption ? '<figcaption class="article-figcaption">' + esc(b.caption) + "（点击可查看大图）</figcaption>" : "") +
          "</figure>"
        );
      }
      if (b.type === "diagram") {
        return (
          '<figure class="article-figure">' +
            renderArticleDiagramSvg(b.kind) +
            (b.caption ? '<figcaption class="article-figcaption">图注：' + esc(b.caption) + "</figcaption>" : "") +
          "</figure>"
        );
      }
      if (b.type === "table" && Array.isArray(b.headers) && Array.isArray(b.rows)) {
        return (
          '<div class="article-table-wrap"><table class="article-table">' +
            "<thead><tr>" +
              b.headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") +
            "</tr></thead>" +
            "<tbody>" +
              b.rows.map(function (row) {
                return "<tr>" + row.map(function (cell) { return "<td>" + formatInlineText(cell) + "</td>"; }).join("") + "</tr>";
              }).join("") +
            "</tbody>" +
          "</table></div>"
        );
      }
      if (b.type === "prompt") {
        return (
          '<div class="article-prompt-box">' +
            '<div class="article-prompt-head">' +
              "<span>" + esc(b.label || "提示词") + "</span>" +
              '<button type="button" class="article-prompt-copy" data-copy-prompt="' + esc(itemId) + ":" + idx + '">复制提示词</button>' +
            "</div>" +
            '<pre class="article-prompt-text">' + esc(b.text) + "</pre>" +
          "</div>"
        );
      }
      if (b.type === "note_box") {
        return '<div class="article-note-box">' + formatInlineText(b.text) + "</div>";
      }
      return '<p class="article-p">' + formatInlineText(b.text) + "</p>";
    }).join("");
  }

  // ---------- 视图 2：独立全页文章 / 资源阅读页（非弹窗） ----------
  function renderItemDetailView(itemId) {
    var item = getItemById(itemId);
    if (!item) {
      return (
        '<div class="page-narrow">' +
          '<button type="button" class="detail-back-btn" id="detailBackBtn">' + ICONS.back + "<span>返回精选库</span></button>" +
          '<div class="empty-state"><h3 class="empty-state-title">未找到该条目</h3></div>' +
        "</div>"
      );
    }

    var meta = item.meta || {};
    var saved = state.savedIds.has(item.id);
    var highlights = Array.isArray(item.highlights) ? item.highlights : [];
    var tags = Array.isArray(item.tags) ? item.tags : [];
    var article = ARTICLES[item.id] || null;

    var related = ITEMS.filter(function (other) {
      return other.id !== item.id && other.topic === item.topic;
    }).slice(0, 3);

    var sourceLine = item.type === "project"
      ? [meta.repo, meta.lang, meta.platform].filter(Boolean).join(" · ")
      : [meta.author, meta.platform, meta.duration].filter(Boolean).join(" · ");

    var openOrigLabel = item.type === "post" ? "查看 X 原文 ↗" : "打开原始链接 ↗";
    var backLabel = state.returnHash === "#saved"
      ? "返回我的书签"
      : (state.returnHash && state.returnHash.indexOf("#collection/") === 0 ? "返回专题路线" : "返回精选库");

    // 提取长文章节目录（TOC）
    var tocEntries = [];
    if (article && Array.isArray(article.blocks)) {
      article.blocks.forEach(function (b, idx) {
        if (b.type === "h2") {
          tocEntries.push({
            id: b.id ? "sec-" + b.id : "sec-" + idx,
            text: b.text
          });
        }
      });
    }

    var tocLinksHtml = tocEntries.map(function (t, i) {
      var n = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
      return (
        '<button type="button" class="toc-link" data-scroll-sec="' + esc(t.id) + '">' +
          '<span class="font-mono" style="color: var(--muted); margin-right: 6px;">' + n + "</span>" +
          esc(t.text) +
        "</button>"
      );
    }).join("");

    // 主阅读内容：如果有完整译文，直接进入完整中文译文正文；否则显示编者评注与核心要点
    var mainBodyHtml = "";
    if (article) {
      mainBodyHtml =
        (tocEntries.length
          ? '<details class="mobile-toc-details"><summary><span>文章目录（共 ' + tocEntries.length + ' 节）</span><span style="color: var(--accent);">展开 ▾</span></summary><div class="mobile-toc-list">' + tocLinksHtml + "</div></details>"
          : "") +
        '<div class="article-body">' +
          renderArticleBlocks(article, item.id) +
        "</div>";
    } else {
      mainBodyHtml =
        (item.type === "video" ? '<div class="detail-video-wrap">' + renderVideoThumb(item) + "</div>" : "") +
        (meta.quote ? '<blockquote class="article-quote">' + esc(meta.quote) + "</blockquote>" : "") +
        '<div class="detail-section">' +
          '<div class="detail-section-label">编者评注 · 为什么值得看</div>' +
          '<p class="detail-note">' + esc(item.note) + "</p>" +
        "</div>" +
        (highlights.length
          ? '<div class="detail-section">' +
              '<div class="detail-section-label">核心要点摘记</div>' +
              '<ul class="highlights-list">' +
                highlights.map(function (h, i) {
                  return '<li><span class="highlight-idx">0' + (i + 1) + "</span><span>" + esc(h) + "</span></li>";
                }).join("") +
              "</ul>" +
            "</div>"
          : "");
    }

    var tocAsideHtml = article
      ? '<aside class="article-toc-aside" aria-label="文章目录与快捷操作">' +
          (tocEntries.length
            ? '<div><div class="toc-heading">文章目录</div><div class="toc-list">' + tocLinksHtml + "</div></div>"
            : "") +
          '<div style="padding-top: 16px; border-top: 1px solid var(--line); display: flex; flex-direction: column; gap: 10px;">' +
            '<a href="' + esc(safeUrl(item.url)) + '" target="_blank" rel="noopener noreferrer" class="primary-cta" style="width: 100%; height: 38px; font-size: 13px;">' +
              openOrigLabel +
            "</a>" +
            '<button type="button" class="outline-cta" data-toggle-save="' + esc(item.id) + '" style="' + (saved ? "color: var(--accent); border-color: var(--accent);" : "") + '">' +
              ICONS.bookmark(saved) +
              "<span>" + (saved ? "已加入书签" : "加入稍后看") + "</span>" +
            "</button>" +
          "</div>" +
        "</aside>"
      : "";

    return (
      '<article class="detail-page" aria-label="' + esc(item.title) + '">' +
        '<div class="detail-nav-bar">' +
          '<button type="button" class="detail-back-btn" id="detailBackBtn">' +
            ICONS.back + "<span>" + esc(backLabel) + "</span>" +
          "</button>" +
          '<div class="detail-nav-actions">' +
            '<button type="button" class="subtle-btn" id="detailShareBtn">' +
              ICONS.share + "<span>复制链接</span>" +
            "</button>" +
            '<button type="button" class="subtle-btn" data-toggle-save="' + esc(item.id) + '" style="' + (saved ? "color: var(--accent); border-color: var(--accent);" : "") + '">' +
              ICONS.bookmark(saved) + "<span>" + (saved ? "已收藏" : "稍后看") + "</span>" +
            "</button>" +
            '<a href="' + esc(safeUrl(item.url)) + '" target="_blank" rel="noopener noreferrer" class="subtle-btn">' +
              openOrigLabel +
            "</a>" +
          "</div>" +
        "</div>" +

        '<div class="article-layout' + (article ? "" : " is-compact") + '">' +
          '<div class="article-main">' +
            '<div class="detail-meta-line">' +
              '<span class="stamp-badge type-' + esc(item.type) + '">' + esc(getFormatLabel(item.type, false)) + "</span>" +
              (article ? '<span class="stamp-badge is-fulltext">完整中文译文</span>' : "") +
              "<span>" + esc(getTopicLabel(item.topic, false)) + "</span>" +
              '<span aria-hidden="true">·</span>' +
              '<span class="font-mono">' + esc(item.date) + "</span>" +
              (article && article.readingTime ? '<span aria-hidden="true">·</span><span>' + esc(article.readingTime) + "</span>" : "") +
            "</div>" +
            '<h1 class="detail-title">' + esc(item.title) + "</h1>" +
            (article && article.originalTitle ? '<p class="detail-orig-title">原文标题：' + esc(article.originalTitle) + "</p>" : "") +
            (sourceLine ? '<div class="detail-source">' + esc(sourceLine) + "</div>" : "") +

            mainBodyHtml +

            (tags.length
              ? '<div class="detail-section">' +
                  '<div class="tag-cloud">' +
                    tags.map(function (t) {
                      return '<button type="button" class="tag-chip" data-pick-tag="' + esc(t) + '">#' + esc(t) + "</button>";
                    }).join("") +
                  "</div>" +
                "</div>"
              : "") +

            '<div class="detail-footer-actions">' +
              '<a href="' + esc(safeUrl(item.url)) + '" target="_blank" rel="noopener noreferrer" class="primary-cta">' +
                openOrigLabel +
              "</a>" +
              '<button type="button" class="subtle-btn" data-toggle-save="' + esc(item.id) + '" style="height: 42px;' + (saved ? " color: var(--accent); border-color: var(--accent);" : "") + '">' +
                ICONS.bookmark(saved) + "<span>" + (saved ? "已收藏" : "加入稍后看") + "</span>" +
              "</button>" +
              '<button type="button" class="subtle-btn" id="detailBackBottomBtn" style="height: 42px;">' +
                ICONS.back + "<span>" + esc(backLabel) + "</span>" +
              "</button>" +
            "</div>" +

            (related.length
              ? '<div class="detail-related">' +
                  '<div class="detail-section-label">同领域延伸阅读</div>' +
                  related.map(function (r) {
                    return (
                      '<button type="button" class="related-link" data-open-item="' + esc(r.id) + '">' +
                        "<span>" + esc(r.title) + "</span>" +
                        '<span class="font-mono" style="font-size: 11px; color: var(--muted); flex-shrink: 0;">' + esc(getFormatLabel(r.type, true)) + "</span>" +
                      "</button>"
                    );
                  }).join("") +
                "</div>"
              : "") +
          "</div>" +
          tocAsideHtml +
        "</div>" +
      "</article>"
    );
  }

  // ---------- 视图 3：学习专题列表 ----------
  function renderCollectionsView() {
    var cardsHtml = COLLECTIONS.map(function (c) {
      var validItems = (c.itemIds || []).map(getItemById).filter(Boolean);
      var doneCount = validItems.filter(function (it) {
        return state.doneSteps.has(c.id + "::" + it.id);
      }).length;

      return (
        '<button type="button" class="collection-card" data-go-collection="' + esc(c.id) + '">' +
          "<div>" +
            '<div class="collection-card-top">' +
              '<span class="collection-num">SERIES ' + esc(c.num) + "</span>" +
              '<span class="collection-count-pill">' + validItems.length + " 篇 · " + esc(c.readingTime || "") + "</span>" +
            "</div>" +
            '<h2 class="collection-title">' + esc(c.title) + "</h2>" +
            '<p class="collection-desc">' + esc(c.description) + "</p>" +
          "</div>" +
          '<div class="collection-progress">' +
            '<span class="font-mono">本地进度 ' + doneCount + " / " + validItems.length + "</span>" +
            '<span style="color: var(--accent);">进入专题 →</span>' +
          "</div>" +
        "</button>"
      );
    }).join("");

    return (
      '<section aria-label="学习专题列表">' +
        '<header class="section-header page-narrow">' +
          '<div class="section-kicker">Curated Learning Paths</div>' +
          '<h1 class="section-title">学习专题与成长路线</h1>' +
          '<p class="section-desc">把零散的开源项目、X 长文与优质视频按循序渐进的顺序编成专题单。勾选过的完成状态会自动保存在你的浏览器本地。</p>' +
        "</header>" +
        '<div class="collections-grid">' + cardsHtml + "</div>" +
      "</section>"
    );
  }

  // ---------- 视图 3B：单个学习专题详情 ----------
  function renderSingleCollectionView(collectionId) {
    var col = getCollectionById(collectionId);
    if (!col) {
      return (
        '<div class="page-narrow">' +
          '<a href="#collections" class="back-link">' + ICONS.back + " 返回全部专题</a>" +
          '<div class="empty-state"><h3 class="empty-state-title">未找到该专题</h3></div>' +
        "</div>"
      );
    }

    var items = (col.itemIds || []).map(getItemById).filter(Boolean);
    var doneCount = items.filter(function (it) {
      return state.doneSteps.has(col.id + "::" + it.id);
    }).length;

    var stepsHtml = items.map(function (item, idx) {
      var stepKey = col.id + "::" + item.id;
      var isDone = state.doneSteps.has(stepKey);
      var stepNum = idx + 1 < 10 ? "0" + (idx + 1) : String(idx + 1);
      var hasArticle = Boolean(ARTICLES[item.id]);

      return (
        '<div class="step-item' + (isDone ? " is-done" : "") + '">' +
          '<button type="button" class="step-check' + (isDone ? " is-done" : "") + '" data-toggle-step="' + esc(stepKey) + '" aria-label="标记第 ' + (idx + 1) + ' 步为' + (isDone ? "未读" : "已学完") + '" title="勾选本地学习进度">' +
            ICONS.check +
          "</button>" +
          '<div class="entry-body" style="cursor: pointer;" data-open-item="' + esc(item.id) + '">' +
            '<div class="entry-badges" style="margin-bottom: 6px;">' +
              '<span class="font-mono" style="color: var(--accent);">STEP ' + stepNum + "</span>" +
              '<span class="stamp-badge type-' + esc(item.type) + '">' + esc(getFormatLabel(item.type, true)) + "</span>" +
              (hasArticle ? '<span class="stamp-badge is-fulltext">全文译文</span>' : "") +
              "<span>" + esc(getTopicLabel(item.topic, true)) + "</span>" +
            "</div>" +
            '<h3 class="entry-title">' + esc(item.title) + "</h3>" +
            '<p class="entry-note">' + esc(item.note) + "</p>" +
            '<div class="entry-meta-row">' +
              '<span class="font-mono">' + esc((item.meta && (item.meta.repo || item.meta.author)) || "") + "</span>" +
              '<span style="color: var(--accent);">' + (hasArticle ? "阅读完整译文 →" : "进入详情页 →") + "</span>" +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<section class="page-narrow" aria-label="专题路线详情">' +
        '<a href="#collections" class="back-link">' + ICONS.back + " 返回全部专题</a>" +
        '<header class="section-header">' +
          '<div class="section-kicker">SERIES ' + esc(col.num) + " · " + esc(col.readingTime || "") + " · 已学 " + doneCount + " / " + items.length + "</div>" +
          '<h1 class="section-title">' + esc(col.title) + "</h1>" +
          '<p class="section-desc">' + esc(col.description) + "</p>" +
        "</header>" +
        "<div>" + stepsHtml + "</div>" +
      "</section>"
    );
  }

  // ---------- 视图 4：我的稍后看书签 ----------
  function buildSavedMarkdown(savedList) {
    var lines = ["# " + (CONFIG.name || "野径") + " · 我的稍后看书单", ""];
    savedList.forEach(function (item, idx) {
      lines.push(
        (idx + 1) + ". **[" + item.title + "](" + safeUrl(item.url) + ")**（" +
        getFormatLabel(item.type, true) + " · " + getTopicLabel(item.topic, true) + "）"
      );
      lines.push("   - 评注：" + item.note);
    });
    return lines.join("\n");
  }

  function renderSavedView() {
    var savedList = ITEMS.filter(function (item) {
      return state.savedIds.has(item.id);
    });

    var toolbarHtml = savedList.length
      ? '<div class="toolbar-actions">' +
          '<button type="button" class="subtle-btn" id="copySavedMdBtn">复制 Markdown 书单</button>' +
          '<button type="button" class="subtle-btn" id="downloadSavedMdBtn">导出 .md 文件</button>' +
        "</div>"
      : "";

    var contentHtml = savedList.length
      ? '<div class="catalog-list">' + savedList.map(function (item, idx) { return renderEntryCard(item, idx + 1); }).join("") + "</div>"
      : '<div class="empty-state">' +
          '<h3 class="empty-state-title">书签夹还是空的</h3>' +
          '<p class="empty-state-desc">在手机或电脑上遇到想周末细看的项目、文章或视频，点右上角书签即可存在这里（仅存于当前浏览器本地，无需登录）。</p>' +
          '<a href="#feed" class="primary-cta">去精选库逛逛</a>' +
        "</div>";

    return (
      '<section class="page-narrow" aria-label="我的书签">' +
        '<header class="section-header">' +
          '<div class="saved-toolbar">' +
            "<div>" +
              '<div class="section-kicker">Reading List · Local Storage</div>' +
              '<h1 class="section-title">我的稍后看书签（' + savedList.length + "）</h1>" +
            "</div>" +
            toolbarHtml +
          "</div>" +
        "</header>" +
        contentHtml +
      "</section>"
    );
  }

  // ---------- 视图 5：关于与共建 ----------
  function renderAboutView() {
    var c = CONFIG.community || {};
    var manifestoHtml = (c.manifesto || []).map(function (p) {
      return "<p>" + esc(p) + "</p>";
    }).join("");

    var principlesHtml = (c.principles || []).map(function (p, idx) {
      return (
        '<div class="principle-card">' +
          '<div class="principle-num">0' + (idx + 1) + "</div>" +
          '<h3 class="principle-title">' + esc(p.title) + "</h3>" +
          '<p class="principle-desc">' + esc(p.desc) + "</p>" +
        "</div>"
      );
    }).join("");

    var changelogHtml = (c.changelog || []).map(function (row) {
      return (
        '<div class="changelog-row">' +
          '<span class="changelog-date">' + esc(row.date) + "</span>" +
          '<span class="changelog-note">' + esc(row.note) + "</span>" +
        "</div>"
      );
    }).join("");

    var contributorsText = (c.contributors || []).join(" · ");

    return (
      '<section class="page-narrow" aria-label="关于与社区共建">' +
        '<header class="section-header">' +
          '<div class="section-kicker">Manifesto & Community</div>' +
          '<h1 class="section-title">关于「' + esc(CONFIG.name || "野径") + "」与社区共建</h1>" +
          '<p class="section-desc">' + esc(CONFIG.subtitle || "") + "</p>" +
        "</header>" +
        '<div class="about-prose">' + manifestoHtml + "</div>" +
        '<div class="principles-grid">' + principlesHtml + "</div>" +
        '<div class="submit-box">' +
          "<h3>向书房推荐一条好内容</h3>" +
          "<p>如果你最近遇到一个真正耐看的开源项目、一篇讲透问题的 X 长文，或一支不注水的好视频，欢迎发给我们。审核收录后会在笔记里标注你的推荐署名。</p>" +
          '<div class="submit-actions">' +
            '<a href="' + esc(safeUrl(c.submitUrl)) + '" target="_blank" rel="noopener noreferrer" class="primary-cta">' +
              esc(c.submitButtonText || "前往提交推荐 ↗") +
            "</a>" +
            '<button type="button" class="subtle-btn" id="copySubmitTemplateBtn">复制推荐信息模板</button>' +
          "</div>" +
        "</div>" +
        '<div style="margin-bottom: 32px;">' +
          '<h2 class="sidebar-heading" style="margin-bottom: 12px;">最近更新日志</h2>' +
          '<div class="changelog-list">' + changelogHtml + "</div>" +
        "</div>" +
        (contributorsText
          ? '<div style="font-size: 13px; color: var(--muted);">共建致谢：' + esc(contributorsText) + "</div>"
          : "") +
      "</section>"
    );
  }

  // ---------- 顶部与底部导航同步 ----------
  function renderChrome() {
    var savedCount = state.savedIds.size;
    var activeNav = state.view === "collection"
      ? "collections"
      : (state.view === "item" ? "feed" : state.view);

    var desktopNav = document.getElementById("desktopNav");
    if (desktopNav) {
      var navItems = [
        { id: "feed", href: "#feed", label: "精选库" },
        { id: "collections", href: "#collections", label: "专题路线" },
        { id: "saved", href: "#saved", label: "书签", count: savedCount },
        { id: "about", href: "#about", label: "共建" }
      ];
      desktopNav.innerHTML = navItems.map(function (n) {
        var active = activeNav === n.id;
        return (
          '<a href="' + n.href + '" class="nav-link' + (active ? " is-active" : "") + '">' +
            esc(n.label) +
            (typeof n.count === "number" && n.count > 0 ? '<span class="nav-count">(' + n.count + ")</span>" : "") +
          "</a>"
        );
      }).join("");
    }

    var mobileTabbar = document.getElementById("mobileTabbar");
    if (mobileTabbar) {
      var tabs = [
        { id: "feed", href: "#feed", label: "精选", icon: ICONS.feed },
        { id: "collections", href: "#collections", label: "专题", icon: ICONS.collections },
        { id: "saved", href: "#saved", label: "书签", icon: ICONS.saved, count: savedCount },
        { id: "about", href: "#about", label: "共建", icon: ICONS.about }
      ];
      mobileTabbar.innerHTML = tabs.map(function (t) {
        var active = activeNav === t.id;
        return (
          '<a href="' + t.href + '" class="mobile-tab' + (active ? " is-active" : "") + '">' +
            t.icon +
            "<span>" + esc(t.label) + "</span>" +
            (t.count > 0 ? '<span class="mobile-tab-badge">' + t.count + "</span>" : "") +
          "</a>"
        );
      }).join("");
    }

    var themeIcon = document.getElementById("themeIcon");
    if (themeIcon) {
      themeIcon.innerHTML = state.theme === "night" ? ICONS.sun : ICONS.moon;
    }
  }

  function renderApp() {
    renderChrome();
    var main = document.getElementById("appMain");
    if (!main) return;

    if (state.view === "item") {
      main.innerHTML = renderItemDetailView(state.itemId);
    } else if (state.view === "collections") {
      main.innerHTML = renderCollectionsView();
    } else if (state.view === "collection") {
      main.innerHTML = renderSingleCollectionView(state.collectionId);
    } else if (state.view === "saved") {
      main.innerHTML = renderSavedView();
    } else if (state.view === "about") {
      main.innerHTML = renderAboutView();
    } else {
      main.innerHTML = renderFeedView();
    }

    // 切入文章详情时回到顶部；点返回列表时恢复原来滚动位置
    if (state.view === "item") {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (state.shouldRestoreScroll) {
      state.shouldRestoreScroll = false;
      window.scrollTo({ top: state.savedScrollY, behavior: "instant" });
    }
  }

  // ---------- 路由解析（支持 #item/、#collection/、#topic/ 独立页面链接） ----------
  function parseHash() {
    var raw = (window.location.hash || "#feed").replace(/^#/, "");
    if (!raw || raw === "feed") {
      state.view = "feed";
      state.itemId = null;
      state.returnHash = "#feed";
    } else if (raw === "collections") {
      state.view = "collections";
      state.itemId = null;
      state.returnHash = "#collections";
    } else if (raw.indexOf("collection/") === 0) {
      state.view = "collection";
      state.collectionId = decodeURIComponent(raw.slice("collection/".length));
      state.itemId = null;
      state.returnHash = "#" + raw;
    } else if (raw === "saved") {
      state.view = "saved";
      state.itemId = null;
      state.returnHash = "#saved";
    } else if (raw === "about") {
      state.view = "about";
      state.itemId = null;
      state.returnHash = "#about";
    } else if (raw.indexOf("topic/") === 0) {
      state.view = "feed";
      state.topic = decodeURIComponent(raw.slice("topic/".length)) || "all";
      state.itemId = null;
      state.returnHash = "#" + raw;
    } else if (raw.indexOf("item/") === 0) {
      var itemId = decodeURIComponent(raw.slice("item/".length));
      if (getItemById(itemId)) {
        state.view = "item";
        state.itemId = itemId;
      } else {
        state.view = "feed";
        state.itemId = null;
      }
    } else {
      state.view = "feed";
      state.itemId = null;
    }
    renderApp();
  }

  function openLightbox(src, caption) {
    var overlay = document.getElementById("lightboxOverlay");
    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCaption");
    if (!overlay || !img) return;
    img.src = src;
    img.alt = caption || "放大原图";
    if (cap) cap.textContent = caption || "";
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    var overlay = document.getElementById("lightboxOverlay");
    if (!overlay) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openItem(itemId) {
    if (!getItemById(itemId)) return;
    if (state.view !== "item") {
      state.savedScrollY = window.scrollY || 0;
      if (window.location.hash && window.location.hash.indexOf("#item/") !== 0) {
        state.returnHash = window.location.hash;
      } else {
        state.returnHash = "#feed";
      }
    }
    window.location.hash = "#item/" + encodeURIComponent(itemId);
  }

  function goBackToList() {
    state.shouldRestoreScroll = true;
    var target = state.returnHash && state.returnHash.indexOf("#item/") !== 0 ? state.returnHash : "#feed";
    window.location.hash = target;
  }

  function toggleTheme() {
    state.theme = state.theme === "night" ? "light" : "night";
    if (state.theme === "night") {
      document.documentElement.setAttribute("data-theme", "night");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem(STORAGE_THEME, state.theme);
    } catch (e) {}
    renderChrome();
    showToast(state.theme === "night" ? "已切换为灯下夜读模式" : "已切换为日间纸面模式");
  }

  function syncSearchUI() {
    var dInput = document.getElementById("desktopSearchInput");
    var mInput = document.getElementById("mobileSearchInput");
    var dClear = document.getElementById("desktopSearchClear");
    var mClear = document.getElementById("mobileSearchClear");
    var kbd = document.getElementById("searchKbd");

    if (dInput && dInput.value !== state.query) dInput.value = state.query;
    if (mInput && mInput.value !== state.query) mInput.value = state.query;

    var hasQuery = state.query.length > 0;
    if (dClear) dClear.classList.toggle("is-visible", hasQuery);
    if (mClear) mClear.classList.toggle("is-visible", hasQuery);
    if (kbd) kbd.style.display = hasQuery ? "none" : "";
  }

  function handleSearchInput(value) {
    state.query = value;
    syncSearchUI();
    if (state.view !== "feed") {
      state.view = "feed";
      state.itemId = null;
      window.location.hash = "#feed";
      return;
    }
    renderApp();
  }

  // ---------- 全局事件委托 ----------
  function bindEvents() {
    window.addEventListener("hashchange", parseHash);

    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    var mobileSearchToggle = document.getElementById("mobileSearchToggle");
    var mobileSearchBar = document.getElementById("mobileSearchBar");
    var mobileSearchInput = document.getElementById("mobileSearchInput");
    var desktopSearchInput = document.getElementById("desktopSearchInput");

    if (mobileSearchToggle && mobileSearchBar) {
      mobileSearchToggle.addEventListener("click", function () {
        var open = mobileSearchBar.classList.toggle("is-open");
        if (open && mobileSearchInput) {
          mobileSearchInput.focus();
        }
      });
    }

    if (desktopSearchInput) {
      desktopSearchInput.addEventListener("input", function (e) {
        handleSearchInput(e.target.value);
      });
    }
    if (mobileSearchInput) {
      mobileSearchInput.addEventListener("input", function (e) {
        handleSearchInput(e.target.value);
      });
    }

    var dClear = document.getElementById("desktopSearchClear");
    var mClear = document.getElementById("mobileSearchClear");
    if (dClear) {
      dClear.addEventListener("click", function () {
        handleSearchInput("");
        if (desktopSearchInput) desktopSearchInput.focus();
      });
    }
    if (mClear) {
      mClear.addEventListener("click", function () {
        handleSearchInput("");
        if (mobileSearchInput) mobileSearchInput.focus();
      });
    }

    document.addEventListener("click", function (e) {
      var saveBtn = e.target.closest("[data-toggle-save]");
      if (saveBtn) {
        e.stopPropagation();
        var saveId = saveBtn.getAttribute("data-toggle-save");
        if (state.savedIds.has(saveId)) {
          state.savedIds.delete(saveId);
          showToast("已移出稍后看书签");
        } else {
          state.savedIds.add(saveId);
          showToast("已加入稍后看书签");
        }
        persistSet(STORAGE_SAVED, state.savedIds);
        renderApp();
        return;
      }

      var stepBtn = e.target.closest("[data-toggle-step]");
      if (stepBtn) {
        e.stopPropagation();
        var stepKey = stepBtn.getAttribute("data-toggle-step");
        if (state.doneSteps.has(stepKey)) {
          state.doneSteps.delete(stepKey);
        } else {
          state.doneSteps.add(stepKey);
          showToast("已记录该步骤学习进度");
        }
        persistSet(STORAGE_DONE, state.doneSteps);
        renderApp();
        return;
      }

      var topicBtn = e.target.closest("[data-topic]");
      if (topicBtn) {
        state.topic = topicBtn.getAttribute("data-topic");
        renderApp();
        return;
      }

      var formatBtn = e.target.closest("[data-format]");
      if (formatBtn) {
        state.format = formatBtn.getAttribute("data-format");
        renderApp();
        return;
      }

      var tagBtn = e.target.closest("[data-pick-tag]");
      if (tagBtn) {
        var picked = tagBtn.getAttribute("data-pick-tag");
        state.tag = state.tag.toLowerCase() === picked.toLowerCase() ? "" : picked;
        state.view = "feed";
        state.itemId = null;
        if (window.location.hash !== "#feed") {
          window.location.hash = "#feed";
        } else {
          renderApp();
        }
        return;
      }

      if (e.target.closest("[data-clear-tag]")) {
        state.tag = "";
        renderApp();
        return;
      }

      if (e.target.closest("[data-reset-filters]")) {
        state.topic = "all";
        state.format = "all";
        state.tag = "";
        state.query = "";
        syncSearchUI();
        renderApp();
        return;
      }

      var colBtn = e.target.closest("[data-go-collection]");
      if (colBtn) {
        var cid = colBtn.getAttribute("data-go-collection");
        window.location.hash = "#collection/" + encodeURIComponent(cid);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      var openBtn = e.target.closest("[data-open-item]");
      if (openBtn) {
        openItem(openBtn.getAttribute("data-open-item"));
        return;
      }

      if (e.target.closest("#detailBackBtn") || e.target.closest("#detailBackBottomBtn")) {
        goBackToList();
        return;
      }

      var tocBtn = e.target.closest("[data-scroll-sec]");
      if (tocBtn) {
        var targetSec = document.getElementById(tocBtn.getAttribute("data-scroll-sec"));
        if (targetSec) {
          targetSec.scrollIntoView({ behavior: "smooth", block: "start" });
          var details = tocBtn.closest("details");
          if (details) details.removeAttribute("open");
        }
        return;
      }

      var zoomTarget = e.target.closest("[data-zoom-img]");
      if (zoomTarget) {
        openLightbox(
          zoomTarget.getAttribute("data-zoom-img"),
          zoomTarget.getAttribute("data-zoom-caption") || ""
        );
        return;
      }

      if (e.target.closest("#lightboxClose") || e.target.id === "lightboxOverlay" || e.target.id === "lightboxImg") {
        closeLightbox();
        return;
      }

      var copyPromptBtn = e.target.closest("[data-copy-prompt]");
      if (copyPromptBtn) {
        var parts = copyPromptBtn.getAttribute("data-copy-prompt").split(":");
        var art = ARTICLES[parts[0]];
        var blockIdx = parseInt(parts[1], 10);
        if (art && art.blocks && art.blocks[blockIdx]) {
          copyText(art.blocks[blockIdx].text, "已复制提示词到剪贴板");
        }
        return;
      }

      if (e.target.closest("#detailShareBtn")) {
        var shareItem = getItemById(state.itemId);
        if (shareItem) {
          var base = CONFIG.siteUrl || (window.location.href.split("#")[0]);
          copyText(base + "#item/" + encodeURIComponent(shareItem.id), "已复制本文分享链接");
        }
        return;
      }

      if (e.target.closest("#copySavedMdBtn")) {
        var savedList = ITEMS.filter(function (i) { return state.savedIds.has(i.id); });
        copyText(buildSavedMarkdown(savedList), "已复制 Markdown 书单到剪贴板");
        return;
      }

      if (e.target.closest("#downloadSavedMdBtn")) {
        var listToExport = ITEMS.filter(function (i) { return state.savedIds.has(i.id); });
        var md = buildSavedMarkdown(listToExport);
        var blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "reading-list.md";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("已导出 reading-list.md");
        return;
      }

      if (e.target.closest("#copySubmitTemplateBtn")) {
        var tpl = [
          "【向" + (CONFIG.name || "野径") + "推荐内容】",
          "- 标题：",
          "- 原始链接：",
          "- 领域（AI工具·Skill/MCP / AI工程 / AI前沿 / AI视频 / 个人成长）：",
          "- 形态（开源项目 / X精选 / 优质视频）：",
          "- 推荐理由（1-3 句真实感受）：",
          "- 希望署名的昵称："
        ].join("\n");
        copyText(tpl, "已复制推荐模板，可直接粘贴提交");
        return;
      }
    });

    // 键盘支持：/ 聚焦搜索、回车打开卡片
    document.addEventListener("keydown", function (e) {
      var tagName = document.activeElement ? document.activeElement.tagName.toLowerCase() : "";
      var isTyping = tagName === "input" || tagName === "textarea";

      if (e.key === "Escape") {
        var lb = document.getElementById("lightboxOverlay");
        if (lb && lb.classList.contains("is-open")) {
          closeLightbox();
          return;
        }
        if (isTyping) {
          document.activeElement.blur();
          return;
        }
      }

      if (e.key === "/" && !isTyping) {
        if (desktopSearchInput && window.innerWidth >= 768) {
          e.preventDefault();
          desktopSearchInput.focus();
        }
        return;
      }

      if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.hasAttribute("data-open-item")) {
        e.preventDefault();
        openItem(document.activeElement.getAttribute("data-open-item"));
      }
    });
  }

  // ---------- 初始化站点元数据 ----------
  function initSiteMeta() {
    if (CONFIG.accent && CONFIG.accent !== "terracotta") {
      document.documentElement.setAttribute("data-accent", CONFIG.accent);
    }
    if (CONFIG.name) {
      document.title = CONFIG.name + " " + (CONFIG.enName || "") + " · " + (CONFIG.subtitle || "");
      var nameEl = document.getElementById("brandName");
      var enEl = document.getElementById("brandEn");
      var subEl = document.getElementById("brandSubtitle");
      var fBrand = document.getElementById("footerBrand");
      var fNote = document.getElementById("footerNote");
      if (nameEl) nameEl.textContent = CONFIG.name;
      if (enEl) enEl.textContent = CONFIG.enName || "";
      if (subEl) subEl.textContent = CONFIG.subtitle || "";
      if (fBrand) fBrand.textContent = CONFIG.name + " " + (CONFIG.enName || "");
      if (fNote && CONFIG.footerNote) fNote.textContent = CONFIG.footerNote;
    }
  }

  initSiteMeta();
  bindEvents();
  parseHash();
})();
