(function () {
  const DATA = window.ENGLISH_DATA;
  if (!DATA) return;

  const state = {
    activeTab: "grammar",
    viewMode: "beginner", // "beginner" | "unit" | "group"
    activeUnit: 21,
    activeGroup: "被动语态",
    expandedGroups: new Set(["被动语态"]),
    unitSearch: "",
    connSearch: "",
    connType: "all",
    connUnit: "all",
    expandedConns: new Set(),
    storySearch: "",
    storyTopic: "all",
    expandedStories: new Set(),
    filterUnit: "all",
    filterUnitsGroup: null,
    filterTag: "all",
    mistakeSearch: "",
    mistakeQuiz: true,
    showAllAnswers: false,
    mistakeDrafts: {},
    revealedMistakes: new Set(),
    verbSearch: "",
    verbSort: "count",
    verbQuiz: false,
    highlightMistakeId: null,
    highlightVerbBase: null
  };

  const els = {
    metaSummary: document.getElementById("meta-summary"),
    badgeConnections: document.getElementById("badge-connections"),
    badgeStories: document.getElementById("badge-stories"),
    badgeMistakes: document.getElementById("badge-mistakes"),
    badgeVerbs: document.getElementById("badge-verbs"),
    legendBar: document.getElementById("legend-bar"),
    tabBtns: document.querySelectorAll(".tab-btn"),
    panels: {
      grammar: document.getElementById("panel-grammar"),
      connections: document.getElementById("panel-connections"),
      stories: document.getElementById("panel-stories"),
      mistakes: document.getElementById("panel-mistakes"),
      verbs: document.getElementById("panel-verbs")
    },
    unitSidebar: document.getElementById("unit-sidebar"),
    unitDetail: document.getElementById("unit-detail"),
    mistakeStoriesBox: document.getElementById("mistake-stories-box"),
    connectionsList: document.getElementById("connections-list"),
    connSearch: document.getElementById("conn-search"),
    connTypeFilters: document.getElementById("conn-type-filters"),
    connTopicFilters: document.getElementById("conn-topic-filters"),
    btnResetConn: document.getElementById("btn-reset-conn"),
    storySearch: document.getElementById("story-search"),
    storyTopicFilters: document.getElementById("story-topic-filters"),
    btnResetStories: document.getElementById("btn-reset-stories"),
    filterUnit: document.getElementById("filter-unit"),
    mistakeSearch: document.getElementById("mistake-search"),
    tagFilterBar: document.getElementById("tag-filter-bar"),
    tagGuideBox: document.getElementById("tag-guide-box"),
    toggleMistakeQuiz: document.getElementById("toggle-mistake-quiz"),
    btnToggleAllAnswers: document.getElementById("btn-toggle-all-answers"),
    btnResetMistakes: document.getElementById("btn-reset-mistakes"),
    mistakesMeta: document.getElementById("mistakes-meta"),
    mistakesList: document.getElementById("mistakes-list"),
    verbSearch: document.getElementById("verb-search"),
    verbSort: document.getElementById("verb-sort"),
    toggleVerbQuiz: document.getElementById("toggle-verb-quiz"),
    verbTbody: document.getElementById("verb-tbody")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    let html = escapeHtml(str);
    html = html.replace(/\[\[(.+?)\]\]/g, '<span class="hl-warn">$1</span>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<span class="hl-key">$1</span>');
    return html;
  }

  function renderTokens(tokens) {
    if (!tokens || !tokens.length) return "";
    return (
      '<div class="token-line">' +
      tokens
        .map(([text, role]) => `<span class="tok tok-${escapeHtml(role)}">${escapeHtml(text)}</span>`)
        .join("") +
      "</div>"
    );
  }

  function initHeaderAndLegend() {
    const readyCount = DATA.units.filter((u) => u.status === "ready").length;
    els.metaSummary.textContent =
      `${DATA.meta.book} · 已建 ${DATA.units.length} 节目录（已精讲 ${readyCount} 节）· 最近更新 ${DATA.meta.lastUpdated}`;
    if (els.badgeConnections) els.badgeConnections.textContent = (DATA.connections || []).length;
    if (els.badgeStories) els.badgeStories.textContent = (DATA.mistakeStories || []).length;
    els.badgeMistakes.textContent = DATA.mistakes.length;
    els.badgeVerbs.textContent = DATA.verbs.length;

    els.legendBar.innerHTML =
      '<span class="legend-title">句子成分配色（实框=主干 / 虚线框=修饰）：</span>' +
      DATA.meta.roleLegend
        .map((r) => `<span class="tok tok-sm tok-${escapeHtml(r.key)}">${escapeHtml(r.label)}</span>`)
        .join("");
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    els.tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabName;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    Object.entries(els.panels).forEach(([key, panel]) => {
      panel.classList.toggle("is-active", key === tabName);
    });
    els.legendBar.style.display = tabName === "verbs" ? "none" : "flex";
  }

  // ===== 1. 核心语法 =====
  function renderSidebar() {
    const groups = [];
    const groupMap = new Map();
    const q = state.unitSearch.trim().toLowerCase();

    DATA.units.forEach((u) => {
      if (q) {
        const hay = `u${u.unit} unit ${u.unit} ${u.group} ${u.title} ${u.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return;
      }
      if (!groupMap.has(u.group)) {
        const list = [];
        groupMap.set(u.group, list);
        groups.push([u.group, list]);
      }
      groupMap.get(u.group).push(u);
    });

    const overviewMap = new Map((DATA.groupOverviews || []).map((g) => [g.group, g]));

    const beginnerBtnHtml = `<button type="button" class="beginner-btn ${state.viewMode === "beginner" ? "is-active" : ""}" id="btn-beginner-guide">第 0 站 · 英语全局启蒙（必看）</button>`;
    const searchHtml = `<input type="search" id="unit-search-input" class="unit-search" placeholder="搜索 Unit / 关键词 (如 U14, 被动)..." value="${escapeHtml(state.unitSearch)}" />`;

    const groupsHtml = groups.length
      ? groups
          .map(([groupName, list]) => {
            const ov = overviewMap.get(groupName);
            const rangeText = ov ? ov.range : `U${list[0].unit}-${list[list.length - 1].unit}`;
            const isGroupActive = state.viewMode === "group" && state.activeGroup === groupName;
            const isExpanded = Boolean(q) || state.expandedGroups.has(groupName);

            const itemsHtml = list
              .map((u) => {
                const activeCls =
                  state.viewMode === "unit" && u.unit === state.activeUnit ? "is-active" : "";
                const dotCls = u.status === "ready" ? "is-ready" : "";
                return `
                  <button type="button" class="unit-nav-item ${activeCls}" data-unit="${u.unit}">
                    <span class="unit-nav-left">
                      <span class="unit-num">U${u.unit}</span>
                      <span class="unit-name">${escapeHtml(u.title)}</span>
                    </span>
                    <span class="status-dot ${dotCls}" title="${u.status === "ready" ? "已整理" : "待补充"}"></span>
                  </button>`;
              })
              .join("");

            return `
              <button type="button" class="unit-group-btn ${isGroupActive ? "is-active" : ""}" data-group="${escapeHtml(groupName)}" title="点击查看本章大节串讲">
                <span>${escapeHtml(groupName)} · 串讲</span>
                <span class="unit-group-range">${escapeHtml(rangeText)}</span>
              </button>
              <div class="unit-group-items ${isExpanded ? "" : "is-collapsed"}">${itemsHtml}</div>`;
          })
          .join("")
      : `<div class="pending-hint">未找到匹配的章节。</div>`;

    els.unitSidebar.innerHTML = beginnerBtnHtml + searchHtml + groupsHtml;

    const searchInput = document.getElementById("unit-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.unitSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderSidebar();
        const nextInput = document.getElementById("unit-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }
  }

  function renderGroupOverview(groupName) {
    const ov = (DATA.groupOverviews || []).find((g) => g.group === groupName);
    const groupUnits = DATA.units.filter((u) => u.group === groupName);
    const unitSet = new Set(groupUnits.map((u) => u.unit));
    const groupMistakes = DATA.mistakes.filter((m) => unitSet.has(m.unit));

    const svgHtml =
      ov && ov.svg
        ? `<div class="svg-card">${ov.svg}</div>`
        : "";

    const storyHtml =
      ov && ov.story
        ? `<h3 class="section-heading">${escapeHtml(ov.story.title)}</h3>
           <div class="story-box">
             ${(ov.story.steps || [])
               .map(
                 (st) => `
               <div class="story-step">
                 <div class="story-scene">${escapeHtml(st.scene)}</div>
                 <p class="story-text">${formatRichText(st.text)}</p>
                 ${
                   st.tokens || st.en
                     ? `<div class="story-example">
                          ${st.tokens ? renderTokens(st.tokens) : `<div class="story-en">${escapeHtml(st.en)}</div>`}
                          ${st.zh ? `<div class="story-zh">${escapeHtml(st.zh)}</div>` : ""}
                        </div>`
                     : ""
                 }
               </div>`
               )
               .join("")}
           </div>`
        : "";

    const diffHtml =
      ov && ov.differences && ov.differences.length
        ? `<h3 class="section-heading">最容易搞混的差别</h3>
           <div class="diff-grid">
             ${ov.differences
               .map(
                 (d) => `
               <div class="diff-card">
                 <div class="diff-title">${escapeHtml(d.title)}</div>
                 <div class="diff-item">• ${escapeHtml(d.a)}</div>
                 <div class="diff-item">• ${escapeHtml(d.b)}</div>
               </div>`
               )
               .join("")}
           </div>`
        : "";

    const cardsHtml = `
      <h3 class="section-heading">包含小节（点击进入单节精讲）</h3>
      <div class="group-unit-grid">
        ${groupUnits
          .map(
            (u) => `
          <button type="button" class="group-unit-card" data-unit="${u.unit}">
            <div class="group-unit-card-title">Unit ${u.unit} · ${escapeHtml(u.title)}</div>
            <div class="group-unit-card-sub">${escapeHtml(u.subtitle)}</div>
          </button>`
          )
          .join("")}
      </div>`;

    els.unitDetail.innerHTML = `
      <div class="unit-header">
        <div>
          <div class="unit-kicker">
            <span>大节串讲 · ${escapeHtml(ov ? ov.range : "")}</span>
            <span class="status-pill is-ready">共 ${groupUnits.length} 节</span>
          </div>
          <h2 class="unit-heading">${escapeHtml(groupName)}</h2>
          <p class="unit-sub">把本大章的所有知识点用故事与图解串起来</p>
        </div>
        ${groupMistakes.length ? `<span class="count-badge">本章累计 ${groupMistakes.length} 道错题</span>` : ""}
      </div>

      <div class="core-box">
        <div class="core-box-label">用人话讲透本章</div>
        <p class="core-box-text">${escapeHtml(ov ? ov.core : "")}</p>
      </div>

      ${svgHtml}
      ${storyHtml}
      ${diffHtml}
      ${cardsHtml}
    `;

    els.unitDetail.querySelectorAll(".group-unit-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = "unit";
        state.activeUnit = Number(btn.dataset.unit);
        state.expandedGroups.add(groupName);
        renderSidebar();
        renderUnitDetail();
      });
    });
  }

  function renderBeginnerGuide() {
    const bg = DATA.beginnerGuide;
    if (!bg) return;

    const blocksHtml = (bg.blocks || [])
      .map(
        (b) => `
      <div class="story-step" style="margin-bottom:14px;">
        <h3 class="section-heading" style="margin-top:0;">${escapeHtml(b.heading)}</h3>
        <p class="story-text">${escapeHtml(b.intro)}</p>
        <div class="formula-list" style="margin-top:10px;">
          ${(b.examples || [])
            .map(
              (ex) => `
            <div class="formula-card">
              <div class="formula-label">${escapeHtml(ex.label)}</div>
              ${renderTokens(ex.tokens)}
              ${ex.note ? `<p class="formula-note">${escapeHtml(ex.note)}</p>` : ""}
            </div>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");

    els.unitDetail.innerHTML = `
      <div class="unit-header">
        <div>
          <div class="unit-kicker">
            <span>全局启蒙 · 新手入门必读</span>
            <span class="status-pill is-ready">总览</span>
          </div>
          <h2 class="unit-heading">${escapeHtml(bg.title)}</h2>
          <p class="unit-sub">${escapeHtml(bg.subtitle)}</p>
        </div>
      </div>

      <div style="margin-top:16px;">${blocksHtml}</div>

      <h3 class="section-heading">五、英语时态全景九宫格（一张图看懂所有时间与状态）</h3>
      <div class="svg-card">${bg.tenseSvg || ""}</div>
    `;
  }

  function renderUnitDetail() {
    if (state.viewMode === "beginner") {
      renderBeginnerGuide();
      return;
    }
    if (state.viewMode === "group") {
      renderGroupOverview(state.activeGroup);
      return;
    }
    const u = DATA.units.find((item) => item.unit === state.activeUnit) || DATA.units[0];
    if (!u) return;

    const unitMistakes = DATA.mistakes.filter((m) => m.unit === u.unit);
    const isReady = u.status === "ready";

    const formulasHtml =
      u.formulas && u.formulas.length
        ? `<h3 class="section-heading">句子成分拆解（主干 vs 修饰）</h3>
           <div class="formula-list">
             ${u.formulas
               .map(
                 (f) => `
               <div class="formula-card">
                 <div class="formula-label">${escapeHtml(f.label)}</div>
                 ${renderTokens(f.tokens)}
                 ${f.coreSummary ? `<p class="core-summary">${escapeHtml(f.coreSummary)}</p>` : ""}
                 ${f.note ? `<p class="formula-note">${escapeHtml(f.note)}</p>` : ""}
               </div>`
               )
               .join("")}
           </div>`
        : "";

    const classicsHtml =
      u.classics && u.classics.length
        ? `<h3 class="section-heading">经典案例</h3>
           <div class="formula-list">
             ${u.classics
               .map(
                 (c) => `
               <div class="formula-card">
                 <div class="classic-zh">${escapeHtml(c.zh)}</div>
                 ${renderTokens(c.tokens)}
                 ${c.note ? `<p class="formula-note">${escapeHtml(c.note)}</p>` : ""}
               </div>`
               )
               .join("")}
           </div>`
        : "";

    const pitfallsHtml =
      u.pitfalls && u.pitfalls.length
        ? `<h3 class="section-heading">最容易踩的坑</h3>
           <ul class="pitfall-list">
             ${u.pitfalls.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
           </ul>`
        : "";

    const pendingHtml = !isReady
      ? `<div class="pending-hint">本节目前为目录骨架占位。等你学到这里或发来练习题后，我们会把本节的「核心画面 + 主干/修饰拆解 + 经典案例」补充完整。</div>`
      : "";

    const jumpBtnHtml = unitMistakes.length
      ? `<button type="button" class="btn-primary-sm" id="btn-jump-unit-mistakes">查看本节 ${unitMistakes.length} 道错题 →</button>`
      : "";

    els.unitDetail.innerHTML = `
      <div class="unit-header">
        <div>
          <div class="unit-kicker">
            <span>Unit ${u.unit} · ${escapeHtml(u.group)}</span>
            <span class="status-pill ${isReady ? "is-ready" : "is-pending"}">${isReady ? "已精讲" : "待补充"}</span>
          </div>
          <h2 class="unit-heading">${escapeHtml(u.title)}</h2>
          <p class="unit-sub">${escapeHtml(u.subtitle)}</p>
        </div>
        ${jumpBtnHtml}
      </div>

      <div class="core-box">
        <div class="core-box-label">核心本质（一句话记牢）</div>
        <p class="core-box-text">${escapeHtml(u.coreIdea)}</p>
      </div>

      ${formulasHtml}
      ${classicsHtml}
      ${pitfallsHtml}
      ${pendingHtml}
    `;

    const jumpBtn = document.getElementById("btn-jump-unit-mistakes");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        state.filterUnit = String(u.unit);
        state.filterTag = "all";
        els.filterUnit.value = state.filterUnit;
        renderTagFilters();
        renderTagGuide();
        renderMistakes();
        switchTab("mistakes");
      });
    }
  }

  // ===== 2. 每日小结 =====
  function renderStoryFilters() {
    if (!els.storyTopicFilters) return;
    const topicCounts = new Map();
    const stories = DATA.mistakeStories || [];
    stories.forEach((s) => {
      (s.topics || []).forEach((t) => topicCounts.set(t, (topicCounts.get(t) || 0) + 1));
    });
    const topics = [...topicCounts.entries()].sort((a, b) => b[1] - a[1]);
    els.storyTopicFilters.innerHTML =
      `<button type="button" class="pill ${state.storyTopic === "all" ? "is-active" : ""}" data-story-topic="all">全部主题 (${stories.length})</button>` +
      topics
        .map(
          ([t, cnt]) =>
            `<button type="button" class="pill ${state.storyTopic === t ? "is-active" : ""}" data-story-topic="${escapeHtml(t)}">${escapeHtml(t)} (${cnt})</button>`
        )
        .join("");
  }

  function renderMistakeStories() {
    const allStories = DATA.mistakeStories || [];
    if (!els.mistakeStoriesBox) return;

    const q = state.storySearch.trim().toLowerCase();
    const stories = allStories.filter((s) => {
      if (state.storyTopic !== "all" && !(s.topics || []).includes(state.storyTopic)) return false;
      if (q) {
        const hay = `${s.title} ${s.tag} ${(s.topics || []).join(" ")} ${(s.steps || []).map((st) => st.text).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!stories.length) {
      els.mistakeStoriesBox.innerHTML = `<div class="pending-hint">当前筛选条件下暂无串联故事。</div>`;
      return;
    }

    els.mistakeStoriesBox.innerHTML = `
      <div class="tree-header">
        <h2 class="tree-title">错题串联故事（当前显示 ${stories.length} / ${allStories.length} 篇）</h2>
        <p class="tree-sub">点击任意故事标题即可展开阅读详细故事与下方语法高亮块</p>
      </div>
      <div class="ms-grid">
        ${stories
          .map((s) => {
            const isOpen = state.expandedStories.has(s.id);
            return `
          <article class="ms-card ${isOpen ? "" : "is-collapsed-card"}" data-story-id="${escapeHtml(s.id)}">
            <button type="button" class="collapse-trigger" data-toggle-story="${escapeHtml(s.id)}">
              <div>
                <h3 class="ms-title">${escapeHtml(s.title)}</h3>
                <div style="margin-top:6px;"><span class="ms-tag-pill">${escapeHtml(s.tag)}</span></div>
              </div>
              <span class="collapse-caret">${isOpen ? "收起 ▴" : "展开阅读 ▾"}</span>
            </button>
            <div class="collapse-body">
              <div class="story-box" style="margin:0;gap:14px;">
                ${(s.steps || [])
                  .map(
                    (st) => `
                  <div class="story-step">
                    <div class="story-scene">${escapeHtml(st.scene)}</div>
                    ${st.phenomenon ? `<div class="story-phenomenon">背后的语法现象：${formatRichText(st.phenomenon)}</div>` : ""}
                    ${st.text ? `<p class="story-text">${formatRichText(st.text)}</p>` : ""}
                    ${
                      st.points && st.points.length
                        ? `<div class="story-points">
                             ${st.points
                               .map(
                                 (pt) => `
                               <div class="story-point">
                                 <div class="story-point-head">${escapeHtml(pt.label)}</div>
                                 <div class="story-point-ex">${formatRichText(pt.detail)}</div>
                               </div>`
                               )
                               .join("")}
                           </div>`
                        : ""
                    }
                    ${
                      st.examples && st.examples.length
                        ? `<div class="story-example">
                             ${st.examples
                               .map(
                                 (ex) => `
                               <div class="story-ex-row">
                                 ${renderTokens(ex.tokens)}
                                 ${ex.zh ? `<div class="story-zh">${escapeHtml(ex.zh)}</div>` : ""}
                               </div>`
                               )
                               .join("")}
                           </div>`
                        : st.tokens
                          ? `<div class="story-example">
                               ${renderTokens(st.tokens)}
                               ${st.zh ? `<div class="story-zh">${escapeHtml(st.zh)}</div>` : ""}
                             </div>`
                          : ""
                    }
                  </div>`
                  )
                  .join("")}
              </div>
              ${
                s.grammarBlocks && s.grammarBlocks.length
                  ? `<div class="grammar-blocks" style="margin-top:12px;">
                       ${s.grammarBlocks
                         .map(
                           (gb) => `
                         <div class="grammar-hl-block">
                           <div class="grammar-hl-title">${escapeHtml(gb.title)}</div>
                           <p class="grammar-hl-rule">${escapeHtml(gb.rule)}</p>
                           ${gb.contrast ? `<div class="grammar-hl-contrast">${escapeHtml(gb.contrast)}</div>` : ""}
                         </div>`
                         )
                         .join("")}
                     </div>`
                  : ""
              }
            </div>
          </article>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderConnTopicFilters() {
    if (!els.connTopicFilters) return;
    const unitSet = new Set();
    (DATA.connections || []).forEach((c) => (c.relatedUnits || []).forEach((u) => unitSet.add(u)));
    const units = [...unitSet].sort((a, b) => a - b);
    els.connTopicFilters.innerHTML =
      `<button type="button" class="pill ${state.connUnit === "all" ? "is-active" : ""}" data-conn-unit="all">全部关联章节</button>` +
      units
        .map(
          (u) =>
            `<button type="button" class="pill ${state.connUnit === String(u) ? "is-active" : ""}" data-conn-unit="${u}">Unit ${u}</button>`
        )
        .join("");
  }

  function renderConnections() {
    const allItems = DATA.connections || [];
    const q = state.connSearch.trim().toLowerCase();
    const items = allItems.filter((item) => {
      if (state.connType !== "all" && item.type !== state.connType) return false;
      if (state.connUnit !== "all" && !(item.relatedUnits || []).includes(Number(state.connUnit))) return false;
      if (q) {
        const hay = `${item.title} ${item.subtitle || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!items.length) {
      els.connectionsList.innerHTML = `<div class="pending-hint">当前筛选条件下暂无每日小结卡片。</div>`;
      return;
    }

    els.connectionsList.innerHTML = items
      .map((item) => {
        const unitBtns = (item.relatedUnits || [])
          .map((num) => `<button type="button" class="conn-unit-btn" data-unit="${num}">Unit ${num}</button>`)
          .join("");

        let bodyHtml = "";
        if (item.steps && item.steps.length) {
          bodyHtml += `<div class="evo-steps">
            ${item.steps
              .map(
                (st) => `
              <div class="evo-step">
                <div class="evo-stage">${escapeHtml(st.stage)}</div>
                ${renderTokens(st.tokens)}
                <p class="evo-explain">${escapeHtml(st.explain)}</p>
              </div>`
              )
              .join("")}
          </div>`;
        }
        if (item.columns && item.rows) {
          bodyHtml += `<div class="matrix-wrap" style="margin-top:${item.steps ? "14px" : "0"};">
            <table class="matrix-table">
              <thead>
                <tr>${item.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${item.rows
                  .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>`;
        }

        const isOpen = state.expandedConns.has(item.id);
        return `
          <article class="conn-card ${isOpen ? "" : "is-collapsed-card"}">
            <button type="button" class="collapse-trigger" data-toggle-conn="${escapeHtml(item.id)}">
              <div>
                <h2 class="conn-title">${escapeHtml(item.title)}</h2>
                <p class="conn-sub">${escapeHtml(item.subtitle || "")}</p>
              </div>
              <span class="collapse-caret">${isOpen ? "收起 ▴" : "展开阅读 ▾"}</span>
            </button>
            <div class="collapse-body">
              ${unitBtns ? `<div class="conn-units" style="margin-bottom:12px;">${unitBtns}</div>` : ""}
              ${bodyHtml}
            </div>
          </article>`;
      })
      .join("");
  }

  // ===== 3. 错题整理 =====
  function formatUnitLabel(num) {
    return num === 0 ? "U1-8 综合自测" : `Unit ${num}`;
  }

  const BOOK_EXERCISE_TYPES = {
    "1.3": "完成句子",
    "1.6": "按真实情况写肯定或否定句",
    "2.2": "连词成疑问句",
    "2.3": "完成疑问句",
    "3.2": "用所给动词完成句子",
    "3.4": "按真实情况造句",
    "5.4": "用所给词语造句",
    "6.1": "写出否定句",
    "8.2": "填入 am/is/are 或 do/does",
    "8.3": "现在进行时或一般现在时",
    "14.2": "过去进行时或一般过去时",
    "20.1": "完成回答",
    "20.2": "判断对错并改正",
    "20.3": "现在完成时或一般过去时",
    "21.1": "用括号中的词语造句",
    "21.2": "改正句子",
    "21.3": "用被动语态完成句子",
    "21.4": "写出出生地",
    "22.1": "看图完成句子",
    "22.2": "看图说正在发生或已经发生",
    "22.3": "用括号中的词语完成句子"
  };

  const BOOK_WORD_BANKS = {
    "3.2": ["build", "cook", "go", "have", "stand", "stay", "swim", "work"]
  };

  function wordBankFor(mistake) {
    const match = String(mistake.exercise || "").match(/(\d+\.\d+)/);
    return match ? BOOK_WORD_BANKS[match[1]] || null : null;
  }

  function questionTypeFor(mistake) {
    const exercise = String(mistake.exercise || "");
    if (exercise.startsWith("概念")) return "概念问答";
    if (exercise.startsWith("自测")) return "综合填空";
    const match = exercise.match(/(\d+\.\d+)/);
    if (match && BOOK_EXERCISE_TYPES[match[1]]) return BOOK_EXERCISE_TYPES[match[1]];
    return inferQuestionType(mistake.prompt);
  }

  function inferQuestionType(prompt) {
    const text = String(prompt || "").trim();
    if (text.startsWith("改错")) return "改错";
    if (text.includes("写成否定")) return "改写否定句";
    if (text.includes("看图造句")) return "看图造句";
    if (text.includes("为什么")) return "概念问答";
    if (text.includes("按真实情况")) return "按提示造句";

    if (/^\([^)]+\)$/.test(text)) {
      const parts = text
        .slice(1, -1)
        .split("/")
        .map((part) => part.trim().replace(/[?]/g, "").toLowerCase());
      const reorderWords = new Set(["why", "how", "when", "where", "what", "are", "is", "am", "usually", "often", "always"]);
      if (parts.some((part) => reorderWords.has(part))) return "连词成句";
      return "用所给词造句";
    }

    if (text.includes("___") && /\([^)]+\)/.test(text)) return "动词填空";
    if (text.includes("___")) return "填空";
    return "造句";
  }

  function normalizeAnswer(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[.,!?;:]+/g, "")
      .replace(/\s+/g, " ");
  }

  function answersMatch(draft, correct) {
    const left = normalizeAnswer(draft);
    const right = normalizeAnswer(correct);
    return Boolean(left) && left === right;
  }

  function initUnitFilterSelect() {
    const unitSet = [...new Set(DATA.mistakes.map((m) => m.unit))].sort((a, b) => a - b);
    els.filterUnit.innerHTML =
      '<option value="all">全部章节</option>' +
      unitSet.map((num) => `<option value="${num}">${formatUnitLabel(num)}</option>`).join("");
  }

  function renderTagFilters() {
    const tagCounts = new Map();
    DATA.mistakes.forEach((m) => {
      if (state.filterUnit !== "all" && String(m.unit) !== state.filterUnit) return;
      m.tags.forEach((t) => tagCounts.set(t, (tagCounts.get(t) || 0) + 1));
    });

    const totalForUnit =
      state.filterUnit === "all"
        ? DATA.mistakes.length
        : DATA.mistakes.filter((m) => String(m.unit) === state.filterUnit).length;

    const tags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]);

    els.tagFilterBar.innerHTML =
      `<button type="button" class="pill ${state.filterTag === "all" ? "is-active" : ""}" data-tag="all">全部标签 (${totalForUnit})</button>` +
      tags
        .map(
          ([tag, cnt]) =>
            `<button type="button" class="pill ${state.filterTag === tag ? "is-active" : ""}" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)} (${cnt})</button>`
        )
        .join("");
  }

  function renderTagGuide() {
    if (state.filterTag === "all") {
      els.tagGuideBox.hidden = true;
      els.tagGuideBox.innerHTML = "";
      return;
    }

    const guide = (DATA.tagGuides || {})[state.filterTag];
    if (!guide) {
      els.tagGuideBox.hidden = true;
      return;
    }

    els.tagGuideBox.hidden = false;
    els.tagGuideBox.innerHTML = `
      <div class="tag-guide-title">知识点速览 · ${escapeHtml(state.filterTag)}</div>
      <p class="tag-guide-summary">${escapeHtml(guide.summary)}</p>
      ${guide.example ? `<p class="tag-guide-example">${escapeHtml(guide.example)}</p>` : ""}
    `;
  }

  function renderMistakes() {
    const q = state.mistakeSearch.trim().toLowerCase();
    const filtered = DATA.mistakes.filter((m) => {
      if (state.filterUnitsGroup && !state.filterUnitsGroup.includes(m.unit)) return false;
      if (!state.filterUnitsGroup && state.filterUnit !== "all" && String(m.unit) !== state.filterUnit) return false;
      if (state.filterTag !== "all" && !m.tags.includes(state.filterTag)) return false;
      if (q) {
        const hay = `${formatUnitLabel(m.unit)} ${m.exercise} ${m.prompt} ${m.userAnswer} ${m.correctAnswer} ${m.reason} ${m.summary || ""} ${(m.tags || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const groupDesc = state.filterUnitsGroup
      ? `技能树分支（U${state.filterUnitsGroup[0]}–U${state.filterUnitsGroup[state.filterUnitsGroup.length - 1]}）· `
      : "";
    els.mistakesMeta.textContent = `${groupDesc}当前显示 ${filtered.length} 道错题（共 ${DATA.mistakes.length} 道）`;

    if (!filtered.length) {
      els.mistakesList.innerHTML = `<div class="pending-hint">当前筛选条件下暂无错题。</div>`;
      return;
    }

    els.mistakesList.innerHTML = filtered
      .map((m) => {
        const verbBtns = (m.verbs || [])
          .map(
            (v) =>
              `<button type="button" class="verb-link-btn" data-verb="${escapeHtml(v)}">动词：${escapeHtml(v)}</button>`
          )
          .join("");

        const tagsHtml = m.tags
          .map((t) => `<button type="button" class="tag-chip" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`)
          .join("");
        const questionType = questionTypeFor(m);
        const wordBank = wordBankFor(m);
        const wordBankHtml = wordBank
          ? `<div class="mistake-bank"><span class="mistake-bank-label">用下列动词</span>${wordBank
              .map((word) => `<span class="mistake-bank-word">${escapeHtml(word)}</span>`)
              .join("")}</div>`
          : "";
        const revealed = state.showAllAnswers || !state.mistakeQuiz || state.revealedMistakes.has(m.id);
        const quizCls = revealed ? "" : "is-quiz-hidden";
        const hlCls = state.highlightMistakeId === m.id ? "is-highlighted" : "";
        const draft = state.mistakeDrafts[m.id] || "";
        const verdict = draft
          ? answersMatch(draft, m.correctAnswer)
            ? "和正解一致"
            : "和正解不一样，对照下面看"
          : "还没写答案";

        return `
          <article class="mistake-card ${quizCls} ${hlCls}" id="mistake-${escapeHtml(m.id)}" data-mistake-id="${escapeHtml(m.id)}">
            <div class="mistake-head">
              <span class="mistake-loc">${formatUnitLabel(m.unit)} · ${escapeHtml(m.exercise.replace(/\s*#/g, "-"))}<span class="qtype-chip">${escapeHtml(questionType)}</span></span>
              <span>${escapeHtml(m.date)}</span>
            </div>
            ${wordBankHtml}
            <div class="mistake-prompt">${escapeHtml(m.prompt)}</div>
            <div class="mistake-write">
              <label class="mistake-write-label" for="draft-${escapeHtml(m.id)}">先写下你的答案</label>
              <textarea id="draft-${escapeHtml(m.id)}" class="mistake-draft" data-mistake-id="${escapeHtml(m.id)}" rows="2" placeholder="用英文写一遍，写完再看答案">${escapeHtml(draft)}</textarea>
              <button type="button" class="quiz-reveal-btn">写好了，看答案</button>
            </div>
            <div class="mistake-answer-box">
              <div class="ans-row">
                <span class="ans-label ans-mine-label">我写的</span>
                <span class="attempt-text">${escapeHtml(draft || "（未填写）")}</span>
              </div>
              <p class="attempt-verdict">${escapeHtml(verdict)}</p>
              <div class="ans-row">
                <span class="ans-label ans-wrong-label">原答</span>
                <span class="ans-wrong-text">${escapeHtml(m.userAnswer)}</span>
              </div>
              <div class="ans-row">
                <span class="ans-label ans-right-label">正解</span>
                <span class="ans-right-text">${escapeHtml(m.correctAnswer)}</span>
              </div>
              ${renderTokens(m.tokens)}
              <p class="mistake-reason"><strong>解析：</strong>${escapeHtml(m.reason)}</p>
              ${m.summary ? `<p class="mistake-summary"><strong>语法小结：</strong>${escapeHtml(m.summary)}</p>` : ""}
            </div>
            <div class="mistake-foot">
              <div class="tag-list">${tagsHtml}</div>
              <div>${verbBtns}</div>
            </div>
          </article>`;
      })
      .join("");
  }

  // ===== 4. 过去式 & 过去分词表 =====
  function renderVerbs() {
    const mistakeMap = new Map(DATA.mistakes.map((m) => [m.id, m]));
    const q = state.verbSearch.trim().toLowerCase();

    const list = DATA.verbs.filter((v) => {
      if (!q) return true;
      const hay = `${v.base} ${v.past} ${v.pp} ${v.meaning} ${v.tip || ""}`.toLowerCase();
      return hay.includes(q);
    }).sort((a, b) => {
      if (state.verbSort === "count") {
        const diff = (b.mistakeIds || []).length - (a.mistakeIds || []).length;
        if (diff !== 0) return diff;
      }
      return a.base.localeCompare(b.base);
    });

    els.verbTbody.innerHTML = list
      .map((v) => {
        const ids = v.mistakeIds || [];
        const refsHtml = ids
          .map((id) => {
            const m = mistakeMap.get(id);
            const rawLabel = m ? `U${m.unit} ${m.exercise}` : id;
            const label = rawLabel.replace(/\s*#/g, "-");
            return `<button type="button" class="ref-btn" data-mistake-id="${escapeHtml(id)}">${escapeHtml(label)}</button>`;
          })
          .join("");

        const maskCls = state.verbQuiz ? "is-masked" : "";
        const hlCls = state.highlightVerbBase === v.base ? "is-highlighted" : "";

        return `
          <tr class="${hlCls}" id="verb-row-${escapeHtml(v.base)}">
            <td>
              <div class="verb-base">${escapeHtml(v.base)}</div>
              <div class="verb-meaning">${escapeHtml(v.meaning)}</div>
            </td>
            <td><span class="verb-form ${maskCls}" data-reveal>${escapeHtml(v.past)}</span></td>
            <td><span class="verb-form ${maskCls}" data-reveal>${escapeHtml(v.pp)}</span></td>
            <td><span class="verb-tip ${maskCls}" data-reveal>${escapeHtml(v.tip || "")}</span></td>
            <td>
              <span class="count-badge">错 ${ids.length} 次</span>
              <div>${refsHtml}</div>
            </td>
          </tr>`;
      })
      .join("");
  }

  // ===== 事件绑定 =====
  function bindEvents() {
    els.tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    els.unitSidebar.addEventListener("click", (e) => {
      const beginnerBtn = e.target.closest("#btn-beginner-guide");
      if (beginnerBtn) {
        state.viewMode = "beginner";
        renderSidebar();
        renderUnitDetail();
        return;
      }

      const groupBtn = e.target.closest(".unit-group-btn");
      if (groupBtn) {
        const gName = groupBtn.dataset.group;
        state.viewMode = "group";
        state.activeGroup = gName;
        if (state.expandedGroups.has(gName)) {
          state.expandedGroups.delete(gName);
        } else {
          state.expandedGroups.add(gName);
        }
        renderSidebar();
        renderUnitDetail();
        return;
      }

      const item = e.target.closest(".unit-nav-item");
      if (!item) return;
      state.viewMode = "unit";
      state.activeUnit = Number(item.dataset.unit);
      const unitObj = DATA.units.find((u) => u.unit === state.activeUnit);
      if (unitObj) state.expandedGroups.add(unitObj.group);
      renderSidebar();
      renderUnitDetail();
    });

    els.connectionsList.addEventListener("click", (e) => {
      const toggleConn = e.target.closest("[data-toggle-conn]");
      if (toggleConn) {
        const id = toggleConn.dataset.toggleConn;
        if (state.expandedConns.has(id)) state.expandedConns.delete(id);
        else state.expandedConns.add(id);
        renderConnections();
        return;
      }

      const uBtn = e.target.closest(".conn-unit-btn");
      if (!uBtn) return;
      state.viewMode = "unit";
      state.activeUnit = Number(uBtn.dataset.unit);
      const uObj = DATA.units.find((u) => u.unit === state.activeUnit);
      if (uObj) state.expandedGroups.add(uObj.group);
      renderSidebar();
      renderUnitDetail();
      switchTab("grammar");
    });

    if (els.connSearch) {
      els.connSearch.addEventListener("input", () => {
        state.connSearch = els.connSearch.value;
        renderConnections();
      });
    }

    if (els.connTypeFilters) {
      els.connTypeFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-conn-type]");
        if (!btn) return;
        state.connType = btn.dataset.connType;
        els.connTypeFilters.querySelectorAll(".pill").forEach((p) => {
          p.classList.toggle("is-active", p === btn);
        });
        renderConnections();
      });
    }

    if (els.connTopicFilters) {
      els.connTopicFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-conn-unit]");
        if (!btn) return;
        state.connUnit = btn.dataset.connUnit;
        renderConnTopicFilters();
        renderConnections();
      });
    }

    if (els.btnResetConn) {
      els.btnResetConn.addEventListener("click", () => {
        state.connSearch = "";
        state.connType = "all";
        state.connUnit = "all";
        if (els.connSearch) els.connSearch.value = "";
        if (els.connTypeFilters) {
          els.connTypeFilters.querySelectorAll(".pill").forEach((p) => {
            p.classList.toggle("is-active", p.dataset.connType === "all");
          });
        }
        renderConnTopicFilters();
        renderConnections();
      });
    }

    if (els.storySearch) {
      els.storySearch.addEventListener("input", () => {
        state.storySearch = els.storySearch.value;
        renderMistakeStories();
      });
    }

    if (els.mistakeStoriesBox) {
      els.mistakeStoriesBox.addEventListener("click", (e) => {
        const toggleStory = e.target.closest("[data-toggle-story]");
        if (!toggleStory) return;
        const id = toggleStory.dataset.toggleStory;
        if (state.expandedStories.has(id)) state.expandedStories.delete(id);
        else state.expandedStories.add(id);
        renderMistakeStories();
      });
    }

    if (els.storyTopicFilters) {
      els.storyTopicFilters.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-story-topic]");
        if (!btn) return;
        state.storyTopic = btn.dataset.storyTopic;
        renderStoryFilters();
        renderMistakeStories();
      });
    }

    if (els.btnResetStories) {
      els.btnResetStories.addEventListener("click", () => {
        state.storySearch = "";
        state.storyTopic = "all";
        if (els.storySearch) els.storySearch.value = "";
        renderStoryFilters();
        renderMistakeStories();
      });
    }

    if (els.mistakeSearch) {
      els.mistakeSearch.addEventListener("input", () => {
        state.mistakeSearch = els.mistakeSearch.value;
        renderMistakes();
      });
    }

    els.filterUnit.addEventListener("change", () => {
      state.filterUnitsGroup = null;
      state.filterUnit = els.filterUnit.value;
      state.filterTag = "all";
      renderTagFilters();
      renderTagGuide();
      renderMistakes();
    });

    els.tagFilterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      state.filterTag = btn.dataset.tag;
      renderTagFilters();
      renderTagGuide();
      renderMistakes();
    });

    function answersAreOpen() {
      return state.showAllAnswers || !state.mistakeQuiz;
    }

    function syncAllAnswersButton() {
      const open = answersAreOpen();
      els.btnToggleAllAnswers.textContent = open ? "关闭全部答案" : "显示全部答案";
      els.btnToggleAllAnswers.setAttribute("aria-pressed", open ? "true" : "false");
      els.btnToggleAllAnswers.classList.toggle("is-active", open);
    }

    els.toggleMistakeQuiz.addEventListener("change", () => {
      state.mistakeQuiz = els.toggleMistakeQuiz.checked;
      if (state.mistakeQuiz) state.showAllAnswers = false;
      syncAllAnswersButton();
      renderMistakes();
    });

    els.btnToggleAllAnswers.addEventListener("click", () => {
      if (answersAreOpen()) {
        state.showAllAnswers = false;
        state.mistakeQuiz = true;
        els.toggleMistakeQuiz.checked = true;
        state.revealedMistakes.clear();
      } else {
        state.showAllAnswers = true;
      }
      syncAllAnswersButton();
      renderMistakes();
    });

    els.btnResetMistakes.addEventListener("click", () => {
      state.filterUnitsGroup = null;
      state.filterUnit = "all";
      state.filterTag = "all";
      state.mistakeSearch = "";
      state.highlightMistakeId = null;
      els.filterUnit.value = "all";
      if (els.mistakeSearch) els.mistakeSearch.value = "";
      renderTagFilters();
      renderTagGuide();
      renderMistakes();
    });

    els.mistakesList.addEventListener("input", (e) => {
      const draftBox = e.target.closest(".mistake-draft");
      if (!draftBox) return;
      state.mistakeDrafts[draftBox.dataset.mistakeId] = draftBox.value;
    });

    els.mistakesList.addEventListener("click", (e) => {
      const revealBtn = e.target.closest(".quiz-reveal-btn");
      if (revealBtn) {
        const card = revealBtn.closest(".mistake-card");
        const id = card.dataset.mistakeId;
        const draftBox = card.querySelector(".mistake-draft");
        const draft = draftBox ? draftBox.value : "";
        state.mistakeDrafts[id] = draft;
        state.revealedMistakes.add(id);
        const mistake = DATA.mistakes.find((item) => item.id === id);
        const attempt = card.querySelector(".attempt-text");
        const verdict = card.querySelector(".attempt-verdict");
        if (attempt) attempt.textContent = draft.trim() || "（未填写）";
        if (verdict && mistake) {
          if (!draft.trim()) verdict.textContent = "还没写答案";
          else if (answersMatch(draft, mistake.correctAnswer)) verdict.textContent = "和正解一致";
          else verdict.textContent = "和正解不一样，对照下面看";
        }
        card.classList.remove("is-quiz-hidden");
        return;
      }

      const tagChip = e.target.closest(".tag-chip");
      if (tagChip) {
        state.filterTag = tagChip.dataset.tag;
        renderTagFilters();
        renderTagGuide();
        renderMistakes();
        els.tagGuideBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      const verbBtn = e.target.closest(".verb-link-btn");
      if (verbBtn) {
        state.highlightVerbBase = verbBtn.dataset.verb;
        renderVerbs();
        switchTab("verbs");
        const row = document.getElementById(`verb-row-${state.highlightVerbBase}`);
        if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    if (els.verbSearch) {
      els.verbSearch.addEventListener("input", () => {
        state.verbSearch = els.verbSearch.value;
        renderVerbs();
      });
    }

    els.verbSort.addEventListener("change", () => {
      state.verbSort = els.verbSort.value;
      renderVerbs();
    });

    els.toggleVerbQuiz.addEventListener("change", () => {
      state.verbQuiz = els.toggleVerbQuiz.checked;
      renderVerbs();
    });

    els.verbTbody.addEventListener("click", (e) => {
      const masked = e.target.closest("[data-reveal].is-masked");
      if (masked) {
        masked.classList.remove("is-masked");
        return;
      }

      const refBtn = e.target.closest(".ref-btn");
      if (refBtn) {
        state.highlightMistakeId = refBtn.dataset.mistakeId;
        state.filterUnit = "all";
        state.filterTag = "all";
        els.filterUnit.value = "all";
        renderTagFilters();
        renderTagGuide();
        renderMistakes();
        switchTab("mistakes");
        const card = document.getElementById(`mistake-${state.highlightMistakeId}`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  initHeaderAndLegend();
  renderSidebar();
  renderUnitDetail();
  renderStoryFilters();
  renderMistakeStories();
  renderConnTopicFilters();
  renderConnections();
  initUnitFilterSelect();
  renderTagFilters();
  renderTagGuide();
  renderMistakes();
  renderVerbs();
  bindEvents();
})();
