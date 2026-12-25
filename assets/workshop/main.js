"use strict";

// The static gallery doubles as the no-script catalog. Keep its IDs stable for bookmarks.
const items = Array.from(document.querySelectorAll("#gallery .template-card"), (link) => {
  const text = (selector) => link.querySelector(selector).textContent.trim();
  const href = link.getAttribute("href");
  return {
    id: Number(link.querySelector("h2").id.replace("template-", "")),
    href,
    cat: link.dataset.category,
    title: text("h2"),
    desc: text(".card-description"),
    key: link.dataset.name + " " + text(".card-tag"),
    img: link.querySelector("img")?.getAttribute("src"),
    external: href.startsWith("https://"),
  };
});
document.querySelectorAll("[data-total]").forEach((el) => (el.textContent = items.length));
document.querySelector("[data-previews]").textContent = items.filter((x) => x.img).length;

const cats = [
  {
    id: "cards",
    name: "图文卡片",
    en: "Cards & Editorial",
    desc: "将文字、图片与排版组成一份有温度的视觉作品。适合公众号、知识内容与图文创作。",
    note: "把内容放进一张好卡片。",
    echo: "Give every idea a frame.",
    symbol: "▧",
  },
  {
    id: "data",
    name: "数据与后台",
    en: "Dashboards & Data",
    desc: "用清楚的结构呈现复杂信息。从管理面板到统计大屏，把数据变成可读的画面。",
    note: "数字，也有叙事的方式。",
    echo: "Let the numbers tell the story.",
    symbol: "▥",
  },
  {
    id: "covers",
    name: "视频封面",
    en: "Cover & Poster Studio",
    desc: "从视频封面到视觉生成工具，给你的内容一个更鲜明的第一印象。",
    note: "第一眼，就应该让人停下来。",
    echo: "Make the first frame count.",
    symbol: "▣",
  },
  {
    id: "sites",
    name: "网站与动效",
    en: "Web & Motion Lab",
    desc: "探索 3D 翻页、全屏滚动、悬浮导航与落地页。每个作品都保留可打开的原始演示。",
    note: "滚动，不止是向下移动。",
    echo: "A page can become a journey.",
    symbol: "◈",
  },
  {
    id: "tools",
    name: "工具与应用",
    en: "Tools & Experiments",
    desc: "从加密流程、网络监测到图形引擎，让实用工具也成为值得探索的设计作品。",
    note: "好工具，是日常的小发明。",
    echo: "Small inventions for daily work.",
    symbol: "⌘",
  },
];
const lookup = Object.fromEntries(cats.map((c) => [c.id, c]));
const counts = Object.fromEntries(
  cats.map((c) => [c.id, items.filter((x) => x.cat === c.id).length]),
);
const $ = (id) => document.getElementById(id),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m],
    ),
  norm = (s) =>
    String(s ?? "")
      .normalize("NFKC")
      .toLocaleLowerCase()
      .trim();
const star =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3.7 14.6 9l5.8.8-4.2 4.1 1 5.8L12 17l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>';
for (const c of cats) $("category").add(new Option(c.name + " (" + counts[c.id] + ")", c.id));
$("category").addEventListener("change", renderSearch);
function resetSearch() {
  $("searchInput").value = "";
  $("category").value = "";
  $("favoriteOnly").checked = false;
}
$("reset-filters").addEventListener("click", () => {
  resetSearch();
  renderSearch();
  $("searchInput").focus();
});
let favorites = new Set();
try {
  favorites = new Set(
    JSON.parse(localStorage.getItem("fwt-workshop-favorites") || "[]").filter((id) =>
      items.some((x) => x.id === id),
    ),
  );
} catch {}
function saveFav() {
  try {
    localStorage.setItem("fwt-workshop-favorites", JSON.stringify([...favorites]));
  } catch {}
}
function favButton(x) {
  return (
    '<button type="button" class="fav" data-fav="' +
    x.id +
    '" aria-pressed="' +
    favorites.has(x.id) +
    '" aria-label="' +
    (favorites.has(x.id) ? "取消收藏 " : "收藏 ") +
    esc(x.title) +
    '">' +
    star +
    "</button>"
  );
}
function imageMarkup(x) {
  return x.img
    ? '<img loading="lazy" decoding="async" src="' +
        esc(x.img) +
        '" alt="' +
        esc(x.title) +
        '的实际模板预览">'
    : '<div class="blank-grid" aria-hidden="true"></div><span class="blank-number">' +
        String(x.id).padStart(2, "0") +
        ' / FWT</span><div class="blank-symbol" aria-label="暂无预览图">' +
        lookup[x.cat].symbol +
        "<small>暂无原始预览图</small></div>";
}
function demo(x, label = x.external ? "CodePen 原版 ↗" : "打开演示 ↗") {
  return (
    '<a href="' +
    esc(x.href) +
    '" target="_blank" rel="noopener noreferrer" aria-label="' +
    esc(x.title) +
    "，" +
    esc(label) +
    '">' +
    esc(label) +
    "</a>"
  );
}
function card(x) {
  return (
    '<article class="card" data-id="' +
    x.id +
    '"><button type="button" class="cover ' +
    (x.img ? "" : "blank") +
    '" data-detail="' +
    x.id +
    '" aria-label="预览 ' +
    esc(x.title) +
    '">' +
    imageMarkup(x) +
    '<span class="view-icon">详情 ↗</span></button><div class="card-line"><button type="button" class="card-title" data-detail="' +
    x.id +
    '">' +
    esc(x.title) +
    "</button>" +
    favButton(x) +
    '</div><div class="card-tail"><span>' +
    (x.img ? "真实预览" : "待补充截图") +
    "</span>" +
    demo(x) +
    "</div></article>"
  );
}
function renderStations() {
  $("toc").innerHTML = cats
    .map(
      (c, i) =>
        '<li><a href="#station-' +
        c.id +
        '"><em>0' +
        (i + 1) +
        "</em>" +
        esc(c.name) +
        "<i></i><small>" +
        counts[c.id] +
        "</small></a></li>",
    )
    .join("");
  $("stations").innerHTML = cats
    .map(
      (c, i) =>
        '<section class="chapter station" id="station-' +
        c.id +
        '" data-scene="' +
        (i + 1) +
        '" aria-labelledby="title-' +
        c.id +
        '"><div class="station-content"><div class="eyebrow">工位 0' +
        (i + 1) +
        " / 05 · " +
        counts[c.id] +
        ' 个模板</div><h2 id="title-' +
        c.id +
        '"><span class="number">0' +
        (i + 1) +
        "</span>" +
        esc(c.name) +
        '</h2><span class="en">' +
        esc(c.en) +
        '</span><p class="station-desc">' +
        esc(c.desc) +
        '</p><div class="gallery">' +
        items
          .filter((x) => x.cat === c.id)
          .map(card)
          .join("") +
        '</div></div><p class="station-note">' +
        esc(c.note) +
        "<small>" +
        esc(c.echo) +
        "</small></p></section>",
    )
    .join("");
  $("trackList").innerHTML =
    '<li><a data-track="0" href="#top" aria-current="true"><span>入口</span></a></li>' +
    cats
      .map(
        (c, i) =>
          '<li><a data-track="' +
          (i + 1) +
          '" href="#station-' +
          c.id +
          '" aria-label="工位 0' +
          (i + 1) +
          " " +
          esc(c.name) +
          '"><span>0' +
          (i + 1) +
          " " +
          esc(c.name) +
          "</span></a></li>",
      )
      .join("");
  $("favCount").textContent = favorites.size;
}
function filterItems(query = "", only = false) {
  const tokens = norm(query).split(/\s+/).filter(Boolean);
  return items.filter(
    (x) =>
      (!$("category").value || x.cat === $("category").value) &&
      (!only || favorites.has(x.id)) &&
      tokens.every((t) =>
        norm([x.title, x.desc, x.key, lookup[x.cat].name, lookup[x.cat].en].join(" ")).includes(t),
      ),
  );
}
function renderSearch() {
  const found = filterItems($("searchInput").value, $("favoriteOnly").checked);
  $("searchCount").textContent = "找到 " + found.length + " 个模板";
  $("searchResults").innerHTML = found.length
    ? found
        .map(
          (x) =>
            '<div class="search-row"><div class="search-thumb">' +
            (x.img
              ? '<img loading="lazy" src="' + esc(x.img) + '" alt="">'
              : '<span aria-hidden="true">' + lookup[x.cat].symbol + "</span>") +
            '</div><button class="search-result-btn" type="button" data-detail="' +
            x.id +
            '"><strong>' +
            esc(x.title) +
            "</strong><small>" +
            esc(lookup[x.cat].name) +
            " · " +
            (x.img ? "真实预览" : "暂无原始预览图") +
            '</small></button><div class="search-actions">' +
            demo(x, "演示 ↗") +
            favButton(x) +
            "</div></div>",
        )
        .join("")
    : '<p class="no-results">没有匹配的模板，试试其他关键词。</p>';
}
function openSearch(only = false) {
  const d = $("searchDialog");
  if (d.open) {
    $("favoriteOnly").checked = only;
    renderSearch();
    $("searchInput").focus();
    return;
  }
  $("favoriteOnly").checked = only;
  renderSearch();
  d.showModal();
  $("searchInput").focus();
}
let returnToSearch = false;
function openDetail(id) {
  const x = items.find((y) => y.id === id);
  if (!x) return;
  returnToSearch = $("searchDialog").open;
  if (returnToSearch) $("searchDialog").close();
  $("detailContent").innerHTML =
    '<div class="dialog-head"><span class="detail-tag">' +
    esc(lookup[x.cat].name) +
    " / " +
    String(x.id).padStart(2, "0") +
    '</span><button class="close" type="button" data-close="detail" aria-label="关闭详情">×</button></div><div class="detail-img">' +
    (x.img
      ? '<img src="' + esc(x.img) + '" alt="' + esc(x.title) + '的实际预览">'
      : '<div class="blank-symbol">' +
        lookup[x.cat].symbol +
        "<small>暂无原始预览图</small></div>") +
    '</div><div class="detail-body"><span class="detail-tag">' +
    (x.external ? "原作者外部作品" : "FAST WEB TEMPLATE") +
    '</span><h2 id="detailTitle">' +
    esc(x.title) +
    "</h2><p>" +
    esc(x.desc) +
    '</p><div class="detail-actions"><a class="primary" href="' +
    esc(x.href) +
    '" target="_blank" rel="noopener noreferrer">打开' +
    (x.external ? " CodePen 原版" : "原始演示") +
    " ↗</a>" +
    favButton(x) +
    '<button type="button" class="secondary" data-jump="' +
    x.cat +
    '">前往对应工位 ↓</button></div><p style="font-size:11px">演示将在新标签页打开。</p></div>';
  $("detailDialog").showModal();
}
function syncFavorites() {
  document.querySelectorAll("[data-fav]").forEach((el) => {
    const x = items.find((y) => y.id === Number(el.dataset.fav));
    if (x) {
      el.setAttribute("aria-pressed", String(favorites.has(x.id)));
      el.setAttribute("aria-label", (favorites.has(x.id) ? "取消收藏 " : "收藏 ") + x.title);
    }
  });
  $("favCount").textContent = favorites.size;
}
const prefers = window.matchMedia("(prefers-reduced-motion: reduce)");
let motion = !prefers.matches,
  chosen = false;
try {
  const setting = localStorage.getItem("fwt-cinema-motion");
  if (setting !== null) {
    motion = setting === "true";
    chosen = true;
  }
} catch {}
let currentScene = -1,
  frame = 0,
  sections = [],
  images = [];
const sceneTitle = (i) =>
  i === 0 ? "入口 / 下一站 01 " + cats[0].name : "工位 0" + i + " / 05 " + cats[i - 1].name;
function setMotion() {
  document.body.classList.toggle("motion-on", motion && !prefers.matches);
  document.body.classList.toggle("motion-off", !motion || prefers.matches);
  document.documentElement.style.scrollBehavior = motion && !prefers.matches ? "smooth" : "auto";
  const b = $("motionToggle");
  const effective = motion && !prefers.matches;
  b.disabled = prefers.matches;
  b.setAttribute("aria-pressed", String(effective));
  b.setAttribute(
    "aria-label",
    prefers.matches ? "已遵循系统减少动态效果设置" : effective ? "关闭动效" : "开启动效",
  );
  b.querySelector(".motion-label").textContent = effective
    ? "动效：开"
    : prefers.matches
      ? "动效：减弱"
      : "动效：关";
  schedule();
}
function sceneIndexAt(positions, threshold) {
  let i = 0;
  for (let n = 0; n < positions.length; n++) {
    if (positions[n] <= threshold) i = n;
    else break;
  }
  return i;
}
function blendAt(positions, view, span) {
  const index = sceneIndexAt(positions, view);
  const next = index + 1;
  if (index > 0 && view - positions[index] < span)
    return { a: index - 1, b: index, t: 0.5 + (0.5 * (view - positions[index])) / span, index };
  if (next < positions.length && positions[next] - view < span)
    return { a: index, b: next, t: 0.5 * (1 - (positions[next] - view) / span), index };
  return { a: index, b: index, t: 0, index };
}
function paint() {
  frame = 0;
  const y = window.scrollY || 0,
    h = window.innerHeight || 1,
    max = Math.max(1, document.documentElement.scrollHeight - h),
    progress = Math.min(1, y / max),
    view = y + h * 0.38;
  const pos = sections.map((s) => s.getBoundingClientRect().top + y),
    active = motion && !prefers.matches && window.innerWidth > 760,
    mix = blendAt(pos, view, h * 0.28);
  const section = sections[mix.index],
    scene = Number(section.dataset.scene);
  document.documentElement.style.setProperty("--progress", progress.toFixed(4));
  $("topnav").classList.toggle("scrolled", y > 20);
  const chapterKey = section.id;
  if (chapterKey !== currentScene) {
    currentScene = chapterKey;
    document.querySelectorAll("[data-track]").forEach((a) => {
      if (section.id !== "end" && Number(a.dataset.track) === scene) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    $("trackState").textContent = section.id === "end" ? "工坊结束 / 返回入口" : sceneTitle(scene);
  }
  let a = active ? Number(sections[mix.a].dataset.scene) : scene,
    b = active ? Number(sections[mix.b].dataset.scene) : scene,
    t = active ? Math.max(0, Math.min(1, mix.t)) : 0;
  // Two layers share a scroll-bound crossfade; only the backgrounds move, never the readable content.
  images.forEach((im, i) => {
    let opacity = i === a ? 1 : i === b ? t : 0;
    if (a === b) opacity = i === a ? 1 : 0;
    im.style.opacity = String(opacity);
    im.style.zIndex = i === b ? "2" : "1";
    im.classList.toggle("visible", opacity > 0);
    if (active && opacity > 0) {
      const targetPos = i === b ? pos[mix.b] : pos[mix.a],
        targetSection = i === b ? sections[mix.b] : sections[mix.a],
        hp = Math.max(h, targetSection.offsetHeight),
        p = Math.max(0, Math.min(1, (y - targetPos + h * 0.17) / hp));
      im.style.setProperty("--tx", (p * (i % 2 ? 24 : -24)).toFixed(1) + "px");
      im.style.setProperty("--ty", (-p * 30).toFixed(1) + "px");
      im.style.setProperty("--zoom", (1.035 + p * 0.065).toFixed(4));
    }
  });
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(paint);
}
function observeCards() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("reveal");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll(".card,.station-content").forEach((el, i) => {
    el.style.setProperty("--delay", (i % 3) * 60 + "ms");
    observer.observe(el);
  });
}
renderStations();
sections = [...document.querySelectorAll(".chapter")];
images = [...document.querySelectorAll(".stage-image")];
sections.forEach((section) => {
  const bg = images[Number(section.dataset.scene)];
  section.style.setProperty("--still", "url(" + JSON.stringify(bg.src) + ")");
});
setMotion();
observeCards();
window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", schedule, { passive: true });
$("searchTrigger").addEventListener("click", () => openSearch(false));
$("favoritesTrigger").addEventListener("click", () => {
  resetSearch();
  openSearch(true);
});
$("searchInput").addEventListener("input", renderSearch);
$("favoriteOnly").addEventListener("change", renderSearch);
$("motionToggle").addEventListener("click", () => {
  motion = !motion;
  chosen = true;
  try {
    localStorage.setItem("fwt-cinema-motion", String(motion));
  } catch {}
  setMotion();
});
prefers.addEventListener("change", () => {
  if (!chosen) motion = !prefers.matches;
  setMotion();
});
document.addEventListener("keydown", (e) => {
  if (e.isComposing) return;
  if (e.key === "Escape" && $("searchDialog").open) {
    e.preventDefault();
    $("searchDialog").close();
    return;
  }
  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) &&
    !$("detailDialog").open
  ) {
    e.preventDefault();
    openSearch(false);
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.detail) {
    openDetail(Number(b.dataset.detail));
    return;
  }
  if (b.dataset.fav) {
    const id = Number(b.dataset.fav);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    saveFav();
    syncFavorites();
    if ($("searchDialog").open) {
      const only = $("favoriteOnly").checked;
      if (only) renderSearch();
    }
    return;
  }
  if (b.dataset.close === "search") $("searchDialog").close();
  if (b.dataset.close === "detail") $("detailDialog").close();
  if (b.dataset.jump) {
    const id = b.dataset.jump;
    returnToSearch = false;
    $("detailDialog").close();
    location.hash = "station-" + id;
    const station = $("station-" + id);
    station.tabIndex = -1;
    station.focus({ preventScroll: true });
    station.scrollIntoView();
  }
});
$("detailDialog").addEventListener("close", () => {
  if (returnToSearch) {
    returnToSearch = false;
    openSearch($("favoriteOnly").checked);
  }
});
for (const d of [$("searchDialog"), $("detailDialog")])
  d.addEventListener("click", (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        d.close();
    }
  });
