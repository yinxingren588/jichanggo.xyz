// 机场GO (jichanggo.xyz) — 全站交互、榜单、横向对比与详情渲染引擎

(function () {
  const THEME_KEY = "jichanggo_theme";

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeIcon(theme);
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.innerHTML = theme === "dark" ? "☀️" : "🌙";
    btn.title = theme === "dark" ? "切换为浅色模式" : "切换为深色模式";
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeIcon(next);
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const nav = document.getElementById("navLinks");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => nav.classList.toggle("open"));
  }

  function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;
    window.addEventListener("scroll", () => {
      if (window.scrollY > 360) btn.classList.add("visible");
      else btn.classList.remove("visible");
    });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function showToast(msg) {
    let toast = document.getElementById("globalToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "globalToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  window.copyCoupon = function (code, brandName) {
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        showToast(`已复制 ${brandName} 优惠码：${code}`);
      }).catch(() => fallbackCopy(code, brandName));
    } else {
      fallbackCopy(code, brandName);
    }
  };

  function fallbackCopy(code, brandName) {
    const input = document.createElement("input");
    input.value = code;
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      showToast(`已复制 ${brandName} 优惠码：${code}`);
    } catch (e) {
      showToast(`优惠码：${code}`);
    }
    document.body.removeChild(input);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSpotlightCard(item, badgeText) {
    if (!item) return "";
    const shortMark = item.name.slice(0, 1).toUpperCase();
    const couponHtml = item.coupon
      ? `<div class="coupon-row">
           <span>专属优惠码：<strong class="coupon-code">${escapeHtml(item.coupon)}</strong></span>
           <button type="button" class="copy-btn" onclick="copyCoupon('${escapeHtml(item.coupon)}','${escapeHtml(item.name)}')">复制</button>
         </div>`
      : `<div class="coupon-placeholder">${escapeHtml(item.lineType)}</div>`;

    return `
      <div class="spotlight-card">
        <span class="spotlight-badge">${escapeHtml(badgeText || "本月精选机场推荐")}</span>
        <div class="spotlight-head">
          <div class="spotlight-title">
            <span class="avatar-mark">${escapeHtml(shortMark)}</span>
            <span>${escapeHtml(item.name)}</span>
          </div>
          <span class="rating-pill">★ ${item.rating.toFixed(1)}</span>
        </div>
        <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">${escapeHtml(item.summary)}</p>
        <div style="display:flex;justify-content:space-between;align-items:baseline;font-size:0.86rem;padding:8px 10px;border-radius:8px;background:var(--bg-muted);">
          <span>起步：<strong style="color:var(--success);font-size:0.98rem;">${escapeHtml(item.startPrice)}</strong></span>
          <span style="color:var(--text-muted);">峰值 ${escapeHtml(item.peakSpeed)} · ${escapeHtml(item.latency)}</span>
        </div>
        <div class="tag-list">
          <span class="tag tag-accent">${escapeHtml(item.trafficRange)}</span>
          <span class="tag">${escapeHtml(item.sla)} SLA</span>
        </div>
        ${couponHtml}
        <div class="spotlight-footer">
          <a href="airport.html?id=${encodeURIComponent(item.id)}" style="font-size:0.86rem;font-weight:600;color:var(--primary);">查看套餐与评测 →</a>
          <a href="${escapeHtml(item.affUrl)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">访问官网 ↗</a>
        </div>
      </div>
    `;
  }

  function createAirportCard(item) {
    const tagsHtml = (item.tags || []).slice(0, 3).map((t) => {
      const cls = t === "有优惠码" || t === "主力推荐" ? " tag-accent" : "";
      return `<span class="tag${cls}">${escapeHtml(t)}</span>`;
    }).join("");

    const couponHtml = item.coupon
      ? `<div class="coupon-row">
           <span>优惠码：<strong class="coupon-code">${escapeHtml(item.coupon)}</strong></span>
           <button type="button" class="copy-btn" onclick="copyCoupon('${escapeHtml(item.coupon)}','${escapeHtml(item.name)}')">复制</button>
         </div>`
      : `<div class="coupon-placeholder">全套餐不限设备 · 1.0x 真实倍率</div>`;

    return `
      <article class="airport-card">
        <div class="card-head">
          <h3 class="airport-name">
            <span class="rank-badge">#${item.rank}</span>
            <a href="airport.html?id=${encodeURIComponent(item.id)}">${escapeHtml(item.name)}</a>
          </h3>
          <span class="rating-pill">★ ${item.rating.toFixed(1)}</span>
        </div>
        <p class="card-summary">${escapeHtml(item.summary)}</p>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;padding:8px 10px;border-radius:8px;background:var(--bg-muted);font-size:0.8rem;">
          <span><strong style="color:var(--success);font-size:0.92rem;">${escapeHtml(item.startPrice)}</strong> <span style="color:var(--text-muted);">/ 年付 ${escapeHtml(item.annualMonthly.split(" ")[0])}</span></span>
          <span style="color:var(--text-secondary);">峰值 ${escapeHtml(item.peakSpeed)}</span>
        </div>
        <div style="font-size:0.79rem;color:var(--text-muted);">流量：${escapeHtml(item.trafficRange)} · 延迟 ${escapeHtml(item.latency)}</div>
        <div class="tag-list">${tagsHtml}</div>
        ${couponHtml}
        <div class="card-actions">
          <a class="btn btn-subtle btn-sm" href="airport.html?id=${encodeURIComponent(item.id)}">套餐详情</a>
          <a class="btn btn-primary btn-sm" href="${escapeHtml(item.affUrl)}" target="_blank" rel="noopener noreferrer nofollow">访问官网 ↗</a>
        </div>
      </article>
    `;
  }

  function createArticleRowCard(article) {
    return `
      <article class="article-row-card">
        <div class="article-meta">
          <span class="article-cat">${escapeHtml(article.category)}</span>
          <span>${escapeHtml(article.date)}</span>
          <span>${escapeHtml(article.readTime)}</span>
        </div>
        <h3><a href="article.html?id=${encodeURIComponent(article.id)}">${escapeHtml(article.title)}</a></h3>
        <p>${escapeHtml(article.summary)}</p>
      </article>
    `;
  }

  // 首页渲染
  function initHomePage() {
    if (!window.AIRPORTS_DATA) return;

    const spotlightSlot = document.getElementById("heroSpotlight");
    if (spotlightSlot) {
      spotlightSlot.innerHTML = renderSpotlightCard(window.AIRPORTS_DATA[0], "11月精选主力机场");
    }

    const topGrid = document.getElementById("curatedTopGrid");
    if (topGrid) {
      const top4 = window.AIRPORTS_DATA.filter((a) => (a.tags || []).includes("主力推荐")).slice(0, 4);
      topGrid.innerHTML = top4.map(createAirportCard).join("");
    }

    const couponGrid = document.getElementById("curatedCouponGrid");
    if (couponGrid) {
      const coupon4 = window.AIRPORTS_DATA.filter((a) => Boolean(a.coupon)).slice(0, 4);
      couponGrid.innerHTML = coupon4.map(createAirportCard).join("");
    }

    const grid = document.getElementById("airportGrid");
    if (!grid) return;

    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");
    const chips = document.querySelectorAll("#filterChips .chip");
    const resultCount = document.getElementById("resultCount");

    let activeTag = "全部";
    let searchTerm = "";
    let sortBy = "rank";

    function applyFilter(tag) {
      activeTag = tag;
      chips.forEach((c) => {
        c.classList.toggle("active", (c.dataset.tag || "全部") === tag);
      });
      render();
    }

    function render() {
      let list = window.AIRPORTS_DATA.slice();

      if (activeTag === "有优惠码") {
        list = list.filter((a) => Boolean(a.coupon));
      } else if (activeTag === "月付20内") {
        list = list.filter((a) => {
          const m = String(a.startPrice || "").match(/[\d.]+/);
          return m && parseFloat(m[0]) <= 20;
        });
      } else if (activeTag === "年付百元内") {
        list = list.filter((a) => {
          const m = String(a.annualMonthly || "").match(/¥([\d.]+)\/年/);
          return m && parseFloat(m[1]) <= 100;
        });
      } else if (activeTag !== "全部") {
        list = list.filter((a) => (a.tags || []).includes(activeTag));
      }

      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        list = list.filter((a) =>
          a.name.toLowerCase().includes(q) ||
          (a.enName && a.enName.toLowerCase().includes(q)) ||
          (a.coupon && a.coupon.toLowerCase().includes(q)) ||
          (a.summary && a.summary.toLowerCase().includes(q)) ||
          (a.tags || []).some((t) => t.toLowerCase().includes(q))
        );
      }

      if (sortBy === "rating") {
        list.sort((a, b) => b.rating - a.rating || a.rank - b.rank);
      } else if (sortBy === "coupon") {
        list.sort((a, b) => Number(Boolean(b.coupon)) - Number(Boolean(a.coupon)) || a.rank - b.rank);
      } else {
        list.sort((a, b) => a.rank - b.rank);
      }

      if (resultCount) resultCount.textContent = `共匹配 ${list.length} 家机场`;

      if (list.length === 0) {
        grid.innerHTML = `<div class="empty-state">没有找到符合条件的机场，请尝试更换关键词或清除筛选标签。</div>`;
        return;
      }
      grid.innerHTML = list.map(createAirportCard).join("");
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => applyFilter(chip.dataset.tag || "全部"));
    });

    document.querySelectorAll("[data-facet-tag]").forEach((el) => {
      el.addEventListener("click", () => {
        applyFilter(el.dataset.facetTag);
        const sec = document.getElementById("airport-list");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value;
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        sortBy = e.target.value;
        render();
      });
    }

    render();

    const homeArticles = document.getElementById("homeArticlesGrid");
    if (homeArticles && window.ARTICLES_DATA) {
      homeArticles.innerHTML = window.ARTICLES_DATA.map(createArticleRowCard).join("");
    }
  }

  // 横向对比页
  function initComparePage() {
    const tbody = document.getElementById("compareTableBody");
    if (!tbody || !window.AIRPORTS_DATA) return;

    const searchInput = document.getElementById("compareSearch");
    const onlyCoupon = document.getElementById("compareOnlyCoupon");

    function render() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const couponFilter = onlyCoupon ? onlyCoupon.checked : false;

      let list = window.AIRPORTS_DATA.slice();
      if (couponFilter) list = list.filter((a) => Boolean(a.coupon));
      if (q) {
        list = list.filter((a) =>
          a.name.toLowerCase().includes(q) ||
          (a.lineType && a.lineType.toLowerCase().includes(q)) ||
          (a.coupon && a.coupon.toLowerCase().includes(q))
        );
      }

      tbody.innerHTML = list.map((item) => {
        const monthlyPlan = (item.plans || []).find((p) => String(p.price).includes("/月")) || (item.plans || [])[1] || (item.plans || [])[0];
        let perGb = "—";
        if (monthlyPlan) {
          const pm = String(monthlyPlan.price).match(/[\d.]+/);
          const qm = String(monthlyPlan.quota).match(/([\d.]+)\s*(TB|GB|G)/i);
          if (pm && qm) {
            const pVal = parseFloat(pm[0]);
            const qVal = parseFloat(qm[1]) * (qm[2].toUpperCase() === "TB" ? 1000 : 1);
            if (qVal > 0) perGb = `¥${(pVal / qVal).toFixed(2)}/G`;
          }
        }
        return `
        <tr>
          <td><strong>#${item.rank}</strong></td>
          <td><strong><a href="airport.html?id=${encodeURIComponent(item.id)}" style="color:var(--primary);">${escapeHtml(item.name)}</a></strong></td>
          <td><strong style="color:var(--success);">${escapeHtml(item.startPrice)}</strong></td>
          <td><strong style="color:var(--primary);">${escapeHtml(perGb)}</strong></td>
          <td>${escapeHtml(item.annualMonthly)}</td>
          <td>${escapeHtml(item.trafficRange)}</td>
          <td>${escapeHtml(item.peakSpeed)} · ${escapeHtml(item.latency)}</td>
          <td>${escapeHtml(item.lineType)}</td>
          <td>${item.coupon
            ? `<button type="button" class="copy-btn" onclick="copyCoupon('${escapeHtml(item.coupon)}','${escapeHtml(item.name)}')">${escapeHtml(item.coupon)} 📋</button>`
            : `<span style="color:var(--text-muted);">—</span>`
          }</td>
          <td style="white-space:nowrap;">
            <a href="airport.html?id=${encodeURIComponent(item.id)}" style="color:var(--primary);font-weight:600;margin-right:10px;">套餐</a>
            <a href="${escapeHtml(item.affUrl)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">官网 ↗</a>
          </td>
        </tr>
      `;
      }).join("");
    }

    if (searchInput) searchInput.addEventListener("input", render);
    if (onlyCoupon) onlyCoupon.addEventListener("change", render);

    const exportBtn = document.getElementById("exportCompareCsv");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const headers = ["排名", "机场品牌", "起步月付", "年付折合", "流量跨度", "峰值速率", "亚太延迟", "SLA", "线路架构", "优惠码", "官网链接"];
        const rows = window.AIRPORTS_DATA.map((a) => [
          a.rank, a.name, a.startPrice, a.annualMonthly, a.trafficRange, a.peakSpeed, a.latency, a.sla, a.lineType, a.coupon || "", a.affUrl
        ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
        const csv = "\uFEFF" + headers.join(",") + "\n" + rows.join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "jichanggo-34-airports.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast("已导出 34 家机场对比表 (CSV)");
      });
    }

    render();
  }

  // 机场详情页（2-Column + 评分分解 + 右侧边栏）
  function initAirportDetailPage() {
    const container = document.getElementById("airportDetailContainer");
    if (!container || !window.AIRPORTS_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const airport = window.AIRPORTS_DATA.find((a) => a.id === id) || window.AIRPORTS_DATA[0];

    document.title = `${airport.name} 深度评测与优惠码 - 机场GO`;
    const bcName = document.getElementById("breadcrumbName");
    const titleEl = document.getElementById("detailTitle");
    const subEl = document.getElementById("detailSubtitle");
    if (bcName) bcName.textContent = airport.name;
    if (titleEl) titleEl.textContent = `${airport.name}${airport.enName ? ` (${airport.enName})` : ""}`;
    if (subEl) subEl.textContent = airport.summary;

    const baseScore = Math.round(airport.rating * 20);
    const stability = Math.min(99, baseScore);
    const speed = Math.min(98, baseScore - 1);
    const unlockScore = (airport.tags || []).includes("流媒体解锁") ? 96 : 90;
    const valueScore = airport.coupon ? 95 : 88;

    const couponBlock = airport.coupon
      ? `<div class="coupon-row" style="margin-bottom:14px;">
           <span>专属优惠码：<strong class="coupon-code">${escapeHtml(airport.coupon)}</strong></span>
           <button type="button" class="copy-btn" onclick="copyCoupon('${escapeHtml(airport.coupon)}','${escapeHtml(airport.name)}')">一键复制</button>
         </div>`
      : `<div class="coupon-placeholder" style="margin-bottom:14px;">暂无额外优惠码，点击下方按钮直达官网查看最新套餐。</div>`;

    const relatedArticles = (window.ARTICLES_DATA || []).slice(0, 4);
    const spotlightBackup = window.AIRPORTS_DATA.find((a) => a.id !== airport.id && a.coupon) || window.AIRPORTS_DATA[1];

    container.innerHTML = `
      <div class="detail-layout">
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="panel">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:16px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <span class="avatar-mark" style="width:46px;height:46px;font-size:1.1rem;">${escapeHtml(airport.name.slice(0, 1))}</span>
                <div>
                  <div style="font-size:1.25rem;font-weight:800;">${escapeHtml(airport.name)}</div>
                  <div style="font-size:0.86rem;color:var(--text-muted);">排名 #${airport.rank} · ${escapeHtml(airport.lineType)}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="rating-pill" style="font-size:0.92rem;padding:5px 12px;">★ ${airport.rating.toFixed(1)}</span>
                <a class="btn btn-primary" href="${escapeHtml(airport.affUrl)}" target="_blank" rel="noopener noreferrer nofollow">访问官网 ↗</a>
              </div>
            </div>
            ${couponBlock}
            <div class="tag-list">
              ${(airport.tags || []).map((t) => `<span class="tag tag-accent">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>

          <div class="panel">
            <h2 class="sidebar-widget-title" style="font-size:1.15rem;">性能参考与评分分解</h2>
            <div class="kpi-strip" style="margin-bottom:16px;">
              <div class="kpi-card"><div class="kpi-value" style="font-size:1.1rem;">${escapeHtml(airport.peakSpeed)}</div><div class="kpi-label">单节点参考峰值</div></div>
              <div class="kpi-card"><div class="kpi-value" style="font-size:1.1rem;">${escapeHtml(airport.latency)}</div><div class="kpi-label">亚太参考延迟</div></div>
              <div class="kpi-card"><div class="kpi-value" style="font-size:1.1rem;">${escapeHtml(airport.sla)}</div><div class="kpi-label">SLA 在线率</div></div>
              <div class="kpi-card"><div class="kpi-value" style="font-size:1.1rem;">1.0x</div><div class="kpi-label">真实计费倍率</div></div>
            </div>
            <div class="score-bar-row"><span>稳定性 (40%)</span><div class="score-track"><div class="score-fill" style="width:${stability}%"></div></div><strong>${stability}</strong></div>
            <div class="score-bar-row"><span>速度 (30%)</span><div class="score-track"><div class="score-fill" style="width:${speed}%"></div></div><strong>${speed}</strong></div>
            <div class="score-bar-row"><span>解锁 (15%)</span><div class="score-track"><div class="score-fill" style="width:${unlockScore}%"></div></div><strong>${unlockScore}</strong></div>
            <div class="score-bar-row"><span>性价比 (15%)</span><div class="score-track"><div class="score-fill" style="width:${valueScore}%"></div></div><strong>${valueScore}</strong></div>
          </div>

          <div class="panel prose">
            <h2>品牌简介与实测点评</h2>
            <p>${escapeHtml(airport.detail)}</p>
            <h2>套餐价格与流量一览</h2>
            <div id="planFilterTabs" class="filter-chips" style="margin-bottom:12px;">
              <button type="button" class="chip active" data-plan-type="all">全部套餐</button>
              <button type="button" class="chip" data-plan-type="cycle">周期订阅</button>
              <button type="button" class="chip" data-plan-type="buyout">永久买断</button>
            </div>
            <div class="table-wrap" style="margin-bottom:18px;">
              <table class="data-table" style="min-width:0;">
                <thead>
                  <tr><th>套餐名称</th><th>周期</th><th>参考价格</th><th>流量配额</th><th>备注</th></tr>
                </thead>
                <tbody id="airportPlansBody">
                  ${(airport.plans || []).map((p) => `
                    <tr>
                      <td><strong>${escapeHtml(p.name)}</strong></td>
                      <td>${escapeHtml(p.cycle)}</td>
                      <td><strong style="color:var(--success);">${escapeHtml(p.price)}</strong></td>
                      <td>${escapeHtml(p.quota)}</td>
                      <td style="color:var(--text-muted);">${escapeHtml(p.note)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            <h2>购后规则与客服反馈模板</h2>
            <ul>
              <li><strong>流量重置机制</strong>：周期套餐每 30 天自动重置流量；若当月提前用完，可在后台购买流量重置包；一次性买断包流量用完即止，不按月清零。</li>
              <li><strong>续费与优惠码</strong>：${airport.coupon ? `下单结账时输入专属优惠码 <code>${escapeHtml(airport.coupon)}</code> 即可核验折扣；` : ""}建议先单月实测满意后再考虑季付或年付。</li>
            </ul>
            <details class="faq-item" style="background:var(--bg-muted);padding:12px 16px;border-radius:10px;border:none;margin-bottom:16px;">
              <summary>展开售后/故障反馈工单参考模板（切勿附带密码与订阅链接）<span>+</span></summary>
              <p style="font-family:ui-monospace,monospace;font-size:0.82rem;white-space:pre-line;margin-top:10px;" id="ticketTemplateText">【故障反馈】
1. 使用地区与运营商：例（广东电信 / 北京联通）
2. 使用客户端与版本：例（Clash Verge Rev / Shadowrocket）
3. 异常现象：例（全部节点超时 / 仅某地区无法连接 / 晚高峰丢包）
4. 已尝试排查：已核对系统时间准确，已更新最新订阅</p>
              <button type="button" class="copy-btn" style="margin-top:8px;" onclick="copyCoupon(document.getElementById('ticketTemplateText').innerText,'工单模板')">一键复制工单模板</button>
            </details>
            <h2>核心规格参数</h2>
            <table class="data-table" style="min-width:0;">
              <tr><th>起步月付 / 年付折合</th><td>${escapeHtml(airport.startPrice)} / ${escapeHtml(airport.annualMonthly)}</td></tr>
              <tr><th>流量跨度</th><td>${escapeHtml(airport.trafficRange)}</td></tr>
              <tr><th>实测峰值 / 亚太延迟 / SLA</th><td>${escapeHtml(airport.peakSpeed)} · ${escapeHtml(airport.latency)} · ${escapeHtml(airport.sla)}</td></tr>
              <tr><th>在线设备限制</th><td>${escapeHtml(airport.deviceLimit)}</td></tr>
              <tr><th>线路架构</th><td>${escapeHtml(airport.lineType)}</td></tr>
              <tr><th>地区覆盖</th><td>${escapeHtml(airport.regions)}</td></tr>
              <tr><th>流媒体 / AI 解锁</th><td>${escapeHtml(airport.unlock)}</td></tr>
              <tr><th>支持客户端</th><td>${escapeHtml(airport.clients)}</td></tr>
            </table>
            <h2>优点与注意事项</h2>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:16px;">
              <div style="padding:14px;border-radius:10px;background:var(--success-soft);border:1px solid rgba(5,150,105,0.25);">
                <strong style="color:var(--success);">核心优势</strong>
                <ul style="margin:8px 0 0;padding-left:18px;font-size:0.86rem;">
                  <li>${escapeHtml(airport.lineType)}</li>
                  <li>峰值 ${escapeHtml(airport.peakSpeed)} · 延迟 ${escapeHtml(airport.latency)}</li>
                  <li>${escapeHtml(airport.deviceLimit)}</li>
                </ul>
              </div>
              <div style="padding:14px;border-radius:10px;background:var(--warning-soft);border:1px solid rgba(217,119,6,0.25);">
                <strong style="color:var(--warning);">选购建议</strong>
                <ul style="margin:8px 0 0;padding-left:18px;font-size:0.86rem;">
                  <li>首次建议先月付实测晚高峰本地宽带表现</li>
                  <li>使用 ChatGPT / Claude 优先选日美新节点</li>
                  <li>${airport.coupon ? `结账记得输入优惠码 ${escapeHtml(airport.coupon)}` : "多周期套餐通常自带阶梯折扣"}</li>
                </ul>
              </div>
            </div>
            <h2>选买建议</h2>
            <ul>
              <li>首次入手建议优先选择月付套餐，测试本地宽带（电信/联通/移动）晚高峰连接稳定性。</li>
              <li>日常使用 ChatGPT、Claude 或 Gemini，优先切换至日本、新加坡或美国节点。</li>
            </ul>
          </div>
        </div>

        <aside style="display:flex;flex-direction:column;gap:18px;">
          ${renderSpotlightCard(spotlightBackup, "同级热门备选")}
          <div class="panel">
            <h3 class="sidebar-widget-title">相关使用教程</h3>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${relatedArticles.map((art) => `
                <a href="article.html?id=${encodeURIComponent(art.id)}" style="font-size:0.88rem;color:var(--text-secondary);padding:6px 0;border-bottom:1px solid var(--border);">
                  ${escapeHtml(art.title)}
                </a>
              `).join("")}
            </div>
          </div>
          <div class="panel">
            <h3 class="sidebar-widget-title">横向对比</h3>
            <p style="font-size:0.86rem;color:var(--text-secondary);margin:0 0 12px;">想和另外 33 家机场同屏对比线路与优惠码？</p>
            <a href="compare.html" class="btn btn-outline" style="width:100%;">进入 34 家横向对比表 →</a>
          </div>
        </aside>
      </div>
    `;

    const planChips = document.querySelectorAll("#planFilterTabs .chip");
    const plansBody = document.getElementById("airportPlansBody");
    if (planChips.length && plansBody) {
      planChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          planChips.forEach((c) => c.classList.remove("active"));
          chip.classList.add("active");
          const type = chip.dataset.planType;
          const filtered = (airport.plans || []).filter((p) => {
            const isBuyout = (p.cycle || "").includes("永久");
            if (type === "buyout") return isBuyout;
            if (type === "cycle") return !isBuyout;
            return true;
          });
          plansBody.innerHTML = filtered.length
            ? filtered.map((p) => `
                <tr>
                  <td><strong>${escapeHtml(p.name)}</strong></td>
                  <td>${escapeHtml(p.cycle)}</td>
                  <td><strong style="color:var(--success);">${escapeHtml(p.price)}</strong></td>
                  <td>${escapeHtml(p.quota)}</td>
                  <td style="color:var(--text-muted);">${escapeHtml(p.note)}</td>
                </tr>
              `).join("")
            : `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">该品牌暂无此分类套餐</td></tr>`;
        });
      });
    }
  }

  // 教程列表页（支持分类筛选）
  function initGuidesPage() {
    const grid = document.getElementById("guidesGrid");
    if (!grid || !window.ARTICLES_DATA) return;

    const chips = document.querySelectorAll("#guideCategoryChips .chip");
    function render(cat) {
      const list = cat === "全部"
        ? window.ARTICLES_DATA
        : window.ARTICLES_DATA.filter((a) => a.category === cat);
      grid.innerHTML = list.map(createArticleRowCard).join("");
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        render(chip.dataset.cat || "全部");
      });
    });

    render("全部");
  }

  // 文章正文页（带 TL;DR 直接回答 + 侧边栏）
  function initArticleDetailPage() {
    const container = document.getElementById("articleDetailContainer");
    if (!container || !window.ARTICLES_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const article = window.ARTICLES_DATA.find((a) => a.id === id) || window.ARTICLES_DATA[0];

    document.title = `${article.title} - 机场GO`;
    const bc = document.getElementById("articleBreadcrumb");
    const titleEl = document.getElementById("articleTitle");
    const metaEl = document.getElementById("articleMeta");
    if (bc) bc.textContent = article.category;
    if (titleEl) titleEl.textContent = article.title;
    if (metaEl) metaEl.textContent = `${article.category} · ${article.date} · ${article.readTime}`;

    const others = window.ARTICLES_DATA.filter((a) => a.id !== article.id).slice(0, 4);
    const featured = (window.AIRPORTS_DATA || [])[0];

    container.innerHTML = `
      <div class="detail-layout">
        <article class="panel prose">
          <div class="tldr-box">
            <strong>直接回答：</strong>${escapeHtml(article.summary)}
          </div>
          <div id="articleTocBox" style="display:none;padding:12px 16px;border-radius:10px;background:var(--bg-muted);margin-bottom:18px;">
            <strong style="font-size:0.88rem;">本文目录</strong>
            <div id="articleTocLinks" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;"></div>
          </div>
          ${article.content}
        </article>
        <aside style="display:flex;flex-direction:column;gap:18px;">
          ${featured ? renderSpotlightCard(featured, "推荐搭配机场") : ""}
          <div class="panel">
            <h3 class="sidebar-widget-title">相关教程与指南</h3>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${others.map((o) => `
                <a href="article.html?id=${encodeURIComponent(o.id)}" style="padding:8px 0;border-bottom:1px solid var(--border);font-size:0.88rem;font-weight:600;">
                  ${escapeHtml(o.title)}
                </a>
              `).join("")}
            </div>
          </div>
        </aside>
      </div>
    `;

    const h2List = container.querySelectorAll("article.prose h2");
    const tocBox = document.getElementById("articleTocBox");
    const tocLinks = document.getElementById("articleTocLinks");
    if (h2List.length && tocBox && tocLinks) {
      tocBox.style.display = "block";
      tocLinks.innerHTML = Array.from(h2List).map((h2, idx) => {
        const anchor = `sec-${idx + 1}`;
        h2.id = anchor;
        return `<a href="#${anchor}" class="quick-pill" style="font-size:0.8rem;">${escapeHtml(h2.textContent)}</a>`;
      }).join("");
    }
  }

  // 优惠码专区
  function initCouponsPage() {
    const tbody = document.getElementById("couponTableBody");
    if (!tbody || !window.AIRPORTS_DATA) return;

    const withCoupon = window.AIRPORTS_DATA.filter((a) => Boolean(a.coupon));
    const countEl = document.getElementById("couponCount");
    if (countEl) countEl.textContent = `当前共收录 ${withCoupon.length} 家提供专属优惠码的机场`;

    tbody.innerHTML = withCoupon.map((item) => `
      <tr>
        <td><strong><a href="airport.html?id=${encodeURIComponent(item.id)}" style="color:var(--primary);">${escapeHtml(item.name)}</a></strong></td>
        <td>${escapeHtml(item.lineType)}</td>
        <td><span class="coupon-code">${escapeHtml(item.coupon)}</span></td>
        <td>${escapeHtml(item.couponDesc || "下单时输入优惠码享折扣")}</td>
        <td style="white-space:nowrap;">
          <button type="button" class="copy-btn" onclick="copyCoupon('${escapeHtml(item.coupon)}','${escapeHtml(item.name)}')">复制优惠码</button>
          <a class="btn btn-primary btn-sm" style="margin-left:6px;" href="${escapeHtml(item.affUrl)}" target="_blank" rel="noopener noreferrer nofollow">去使用 ↗</a>
        </td>
      </tr>
    `).join("");
  }

  // 实用工具箱页
  function initToolsPage() {
    const priceInput = document.getElementById("calcPrice");
    const quotaInput = document.getElementById("calcQuota");
    const discountInput = document.getElementById("calcDiscount");
    if (priceInput && quotaInput && discountInput) {
      const updateCalc = () => {
        const price = Math.max(0, parseFloat(priceInput.value) || 0);
        const quota = Math.max(1, parseFloat(quotaInput.value) || 1);
        const disc = Math.min(1, Math.max(0.1, parseFloat(discountInput.value) || 1));
        const finalPrice = price * disc;
        const perGb = finalPrice / quota;
        const dailyGb = quota / 30;
        const elFinal = document.getElementById("resFinalPrice");
        const elPerGb = document.getElementById("resPerGb");
        const elDaily = document.getElementById("resDailyGb");
        if (elFinal) elFinal.textContent = `¥${finalPrice.toFixed(2)}`;
        if (elPerGb) elPerGb.textContent = `¥${perGb.toFixed(2)}`;
        if (elDaily) elDaily.textContent = `${dailyGb.toFixed(1)} GB`;
      };
      [priceInput, quotaInput, discountInput].forEach((el) => el.addEventListener("input", updateCalc));
      updateCalc();
    }

    const matchGoal = document.getElementById("matchGoal");
    const matchList = document.getElementById("matchResultList");
    if (matchGoal && matchList && window.AIRPORTS_DATA) {
      const updateMatch = () => {
        const tag = matchGoal.value;
        const matched = window.AIRPORTS_DATA.filter((a) =>
          tag === "有优惠码" ? Boolean(a.coupon) : (a.tags || []).includes(tag)
        ).slice(0, 4);
        matchList.innerHTML = matched.map((m) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px;border-radius:10px;background:var(--bg-muted);">
            <div>
              <strong><a href="airport.html?id=${encodeURIComponent(m.id)}" style="color:var(--primary);">${escapeHtml(m.name)}</a></strong>
              <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(m.startPrice)} · ${escapeHtml(m.peakSpeed)} · ${m.coupon ? `优惠码 ${escapeHtml(m.coupon)}` : "不限设备"}</div>
            </div>
            <a href="${escapeHtml(m.affUrl)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">官网 ↗</a>
          </div>
        `).join("");
      };
      matchGoal.addEventListener("change", updateMatch);
      updateMatch();
    }
  }

  // 流媒体与 AI 解锁专题页
  function initStreamingPage() {
    const resGrid = document.getElementById("streamingResidentialGrid");
    const aiGrid = document.getElementById("streamingAiGrid");
    const mediaGrid = document.getElementById("streamingMediaGrid");
    if (!resGrid || !aiGrid || !mediaGrid || !window.AIRPORTS_DATA) return;

    const residentialIds = new Set(["lingmao", "xingdaomeng", "guangsuyun", "yuzhouyun", "sogoyun", "feimao", "weifeng", "shandianshu"]);
    const resList = window.AIRPORTS_DATA.filter((a) => residentialIds.has(a.id)).slice(0, 4);
    const aiList = window.AIRPORTS_DATA.filter((a) => (a.tags || []).includes("AI友好")).slice(0, 9);
    const mediaList = window.AIRPORTS_DATA.filter((a) => (a.tags || []).includes("流媒体解锁")).slice(0, 9);

    resGrid.innerHTML = resList.map(createAirportCard).join("");
    aiGrid.innerHTML = aiList.map(createAirportCard).join("");
    mediaGrid.innerHTML = mediaList.map(createAirportCard).join("");
  }

  // 多维度排行榜页面
  function initRankingsPage() {
    const grid = document.getElementById("rankingsGrid");
    if (!grid || !window.AIRPORTS_DATA) return;

    const tabs = document.querySelectorAll("#rankingTabs .chip");
    const subtitle = document.getElementById("rankingSubtitle");

    function parsePrice(str) {
      const m = String(str || "").match(/[\d.]+/);
      return m ? parseFloat(m[0]) : 999;
    }

    function parseLatency(str) {
      const m = String(str || "").match(/\d+/);
      return m ? parseInt(m[0], 10) : 999;
    }

    function renderMode(mode) {
      let list = window.AIRPORTS_DATA.slice();
      let desc = "";

      if (mode === "cheap") {
        list.sort((a, b) => parsePrice(a.startPrice) - parsePrice(b.startPrice) || a.rank - b.rank);
        desc = "按起步月付价格从低到高排列（最低 ¥15.00/月起），适合预算敏感与轻中度用户。";
      } else if (mode === "latency") {
        list.sort((a, b) => parseLatency(a.latency) - parseLatency(b.latency) || a.rank - b.rank);
        desc = "按亚太参考延迟从低到高排列（最低 18 ms 起），适合电竞加速、SSH 与实时交互。";
      } else if (mode === "buyout") {
        list = list.filter((a) => (a.trafficRange || "").includes("买断") || (a.plans || []).some((p) => (p.cycle || "").includes("永久")));
        desc = `共收录 ${list.length} 家提供「一次性永久买断不限时流量包」的品牌，适合备用与低频使用。`;
      } else {
        list.sort((a, b) => a.rank - b.rank);
        desc = "综合稳定性 (40%)、速度 (30%)、性价比 (15%) 与解锁售后 (15%) 排名的全部 34 家机场。";
      }

      if (subtitle) subtitle.textContent = desc;
      const chartBox = document.getElementById("rankingChartBox");
      if (chartBox) {
        const top8 = list.slice(0, 8);
        chartBox.innerHTML = `
          <h3 class="sidebar-widget-title" style="margin-bottom:14px;">Top 8 亚太参考延迟与峰值对比</h3>
          <div style="display:grid;gap:10px;">
            ${top8.map((item) => {
              const ms = parseLatency(item.latency);
              const pct = Math.max(15, Math.min(100, Math.round((1 - ms / 70) * 100)));
              return `
                <div style="display:grid;grid-template-columns:130px 1fr 140px;align-items:center;gap:10px;font-size:0.84rem;">
                  <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><a href="airport.html?id=${encodeURIComponent(item.id)}">${escapeHtml(item.name)}</a></strong>
                  <div class="score-track"><div class="score-fill" style="width:${pct}%"></div></div>
                  <span style="text-align:right;color:var(--text-muted);">${escapeHtml(item.latency)} · ${escapeHtml(item.peakSpeed)}</span>
                </div>
              `;
            }).join("")}
          </div>
        `;
      }
      grid.innerHTML = list.map(createAirportCard).join("");
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderMode(tab.dataset.rankMode || "overall");
      });
    });

    renderMode("overall");
  }

  // 全球节点地区与协议导航页
  function initRegionsPage() {
    const grid = document.getElementById("regionsGrid");
    if (!grid || !window.AIRPORTS_DATA) return;

    const chips = document.querySelectorAll("#regionChips .chip");
    const countEl = document.getElementById("regionCount");

    function renderRegion(key) {
      let list = window.AIRPORTS_DATA.slice();
      if (key !== "全部") {
        list = list.filter((a) => {
          const hay = `${a.regions} ${a.lineType} ${a.detail}`.toLowerCase();
          if (key === "香港") return hay.includes("香港") || hay.includes("港(") || hay.includes("覆盖 15+");
          if (key === "日本") return hay.includes("日本") || hay.includes("日(") || hay.includes("覆盖 15+");
          if (key === "新加坡") return hay.includes("新加坡") || hay.includes("新(") || hay.includes("覆盖 15+");
          if (key === "台湾") return hay.includes("台湾") || hay.includes("台(") || hay.includes("覆盖 15+");
          if (key === "美国") return hay.includes("美国") || hay.includes("美(") || hay.includes("覆盖 15+");
          if (key === "欧洲") return hay.includes("欧洲") || hay.includes("英国") || hay.includes("德国") || hay.includes("全球多国");
          if (key === "VLESS") return hay.includes("vless");
          if (key === "双 ISP") return hay.includes("双 isp");
          return hay.includes(key.toLowerCase());
        });
      }
      if (countEl) countEl.textContent = `当前筛选「${key}」共匹配 ${list.length} 家机场`;
      grid.innerHTML = list.map(createAirportCard).join("");
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderRegion(chip.dataset.region || "全部");
      });
    });

    renderRegion("全部");
  }

  // 全局悬浮「快捷目录」抽屉 & FAQ 页面搜索/展开
  function initQuickDrawer() {
    if (document.getElementById("quickDrawerBtn")) return;
    const btn = document.createElement("button");
    btn.id = "quickDrawerBtn";
    btn.className = "quick-drawer-btn";
    btn.type = "button";
    btn.innerHTML = "📑 快捷目录";

    const backdrop = document.createElement("div");
    backdrop.className = "quick-drawer-backdrop";

    const drawer = document.createElement("aside");
    drawer.className = "quick-drawer";
    const brandsHtml = (window.AIRPORTS_DATA || []).map((a) => `
      <a href="airport.html?id=${encodeURIComponent(a.id)}" class="drawer-brand-link" data-bname="${escapeHtml(a.name.toLowerCase())}" style="font-size:0.8rem;padding:4px 8px;border-radius:6px;background:var(--bg-muted);">${escapeHtml(a.name)}</a>
    `).join("");

    drawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-size:1.05rem;">机场GO · 快捷目录</strong>
        <button type="button" id="closeQuickDrawer" class="icon-btn" aria-label="关闭目录">✕</button>
      </div>
      <div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:8px;font-weight:700;">全站核心栏目</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:0.86rem;">
          <a href="index.html" class="quick-pill">🏠 首页导航</a>
          <a href="rankings.html" class="quick-pill">🏆 排行榜</a>
          <a href="compare.html" class="quick-pill">📊 横向对比</a>
          <a href="coupons.html" class="quick-pill">🎟️ 优惠码</a>
          <a href="regions.html" class="quick-pill">🌏 地区协议</a>
          <a href="streaming.html" class="quick-pill">🎬 流媒体/AI</a>
          <a href="downloads.html" class="quick-pill">⬇️ 客户端</a>
          <a href="tools.html" class="quick-pill">🧮 单价计算</a>
          <a href="faq.html" class="quick-pill">❓ 20问FAQ</a>
          <a href="guides.html" class="quick-pill">📖 10篇教程</a>
          <a href="methodology.html" class="quick-pill">📐 测评方法</a>
          <a href="contact.html" class="quick-pill">✉️ 联系纠错</a>
        </div>
      </div>
      ${brandsHtml ? `
      <div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:8px;font-weight:700;">全部 34 家机场直达</div>
        <input id="drawerBrandFilter" type="search" placeholder="快速定位品牌..." class="sort-select" style="width:100%;margin-bottom:8px;padding:7px 10px;" />
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${brandsHtml}</div>
      </div>` : ""}
    `;

    document.body.appendChild(btn);
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    const drawerFilter = document.getElementById("drawerBrandFilter");
    if (drawerFilter) {
      drawerFilter.addEventListener("input", (e) => {
        const q = e.target.value.trim().toLowerCase();
        drawer.querySelectorAll(".drawer-brand-link").forEach((el) => {
          el.style.display = !q || (el.dataset.bname || "").includes(q) ? "" : "none";
        });
      });
    }

    const toggle = (open) => {
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
    };
    btn.addEventListener("click", () => toggle(true));
    backdrop.addEventListener("click", () => toggle(false));
    const closeBtn = document.getElementById("closeQuickDrawer");
    if (closeBtn) closeBtn.addEventListener("click", () => toggle(false));
  }

  function initFaqPage() {
    const search = document.getElementById("faqSearch");
    const expandBtn = document.getElementById("faqExpandAll");
    const collapseBtn = document.getElementById("faqCollapseAll");
    const items = document.querySelectorAll(".faq-item");
    if (!items.length) return;

    if (search) {
      search.addEventListener("input", (e) => {
        const q = e.target.value.trim().toLowerCase();
        items.forEach((it) => {
          const text = it.innerText.toLowerCase();
          it.style.display = !q || text.includes(q) ? "" : "none";
        });
      });
    }
    if (expandBtn) expandBtn.addEventListener("click", () => items.forEach((it) => { it.open = true; }));
    if (collapseBtn) collapseBtn.addEventListener("click", () => items.forEach((it) => { it.open = false; }));
  }

  function initBrandLogo() {
    if (!document.querySelector('link[rel="icon"]')) {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/jpeg";
      link.href = "assets/img/logo.jpg";
      document.head.appendChild(link);
    }
    document.querySelectorAll(".brand-logo").forEach((el) => {
      if (!el.querySelector("img")) {
        el.innerHTML = `<img src="assets/img/logo.jpg" alt="机场GO Logo" />`;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initBrandLogo();
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
    initMobileMenu();
    initBackToTop();
    initQuickDrawer();

    initHomePage();
    initComparePage();
    initAirportDetailPage();
    initGuidesPage();
    initArticleDetailPage();
    initCouponsPage();
    initToolsPage();
    initStreamingPage();
    initRankingsPage();
    initRegionsPage();
    initFaqPage();
  });
})();
