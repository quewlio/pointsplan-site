// js/app.js
document.addEventListener("DOMContentLoaded", () => {
  const data = window.POINTSPLAN_DATA;
  if (!data) return;

  // Update timestamps
  document.querySelectorAll("[data-site-updated]").forEach(el => {
    el.textContent = data.siteUpdated;
  });

  // Helper: Article Card HTML
  const renderArticleCard = (article) => `
    <article class="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-brand-violet/50 hover:shadow-md transition-all">
      <div>
        <div class="flex items-center justify-between gap-2 text-xs mb-3">
          <span class="px-2.5 py-1 rounded-full font-semibold bg-brand-lavender text-brand-violet">${article.category}</span>
          <span class="text-slate-400">${article.readTime}</span>
        </div>
        <h3 class="font-display text-lg font-bold text-brand-indigo leading-snug mb-2">
          <a href="article.html?slug=${encodeURIComponent(article.slug)}" class="hover:text-brand-violet transition-colors">${article.title}</a>
        </h3>
        <p class="text-sm text-slate-600 line-clamp-3">${article.excerpt}</p>
      </div>
      <div class="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs">
        <span class="text-slate-400">${article.publishedDate}</span>
        <a href="article.html?slug=${encodeURIComponent(article.slug)}" class="font-semibold text-brand-violet inline-flex items-center gap-1 hover:underline">
          Read Guide <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    </article>
  `;

  // 1. Homepage: Featured Articles
  const featuredGrid = document.getElementById("featuredArticlesGrid");
  if (featuredGrid) {
    featuredGrid.innerHTML = data.articles
      .filter(a => a.featured)
      .slice(0, 3)
      .map(renderArticleCard)
      .join("");
  }

  // 2. Homepage: Short-Form Rail (9:16 & 4:5 Vertical Cards)
  const shortFormRail = document.getElementById("shortFormRail");
  if (shortFormRail) {
    shortFormRail.innerHTML = data.shortForm.map(item => `
      <div class="snap-start shrink-0 w-64 sm:w-72 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="relative aspect-[9/12] bg-gradient-to-br ${item.gradient} p-5 flex flex-col justify-between text-white group">
          <div class="flex items-center justify-between text-xs">
            <span class="px-2.5 py-1 rounded-full bg-black/30 backdrop-blur font-semibold">${item.platform}</span>
            <span class="font-mono bg-white/20 px-2 py-0.5 rounded">${item.duration}</span>
          </div>
          <div class="my-auto flex justify-center">
            <span class="w-12 h-12 rounded-full bg-white/20 group-hover:bg-brand-violet group-hover:scale-110 transition-all flex items-center justify-center backdrop-blur">
              <i data-lucide="play" class="w-5 h-5 fill-white text-white ml-0.5"></i>
            </span>
          </div>
          <div>
            <div class="text-[11px] text-indigo-200 mb-1">${item.views} · ${item.format}</div>
            <h3 class="font-display font-bold text-base leading-snug">${item.title}</h3>
          </div>
        </a>
        <div class="p-4 flex-1 flex flex-col justify-between bg-white">
          <p class="text-xs text-slate-600"><strong class="text-brand-indigo">TL;DR:</strong> ${item.takeaway}</p>
          <a href="article.html?slug=${encodeURIComponent(item.relatedArticleSlug)}" class="mt-3 pt-2.5 border-t border-slate-100 text-xs font-semibold text-brand-violet inline-flex items-center gap-1 hover:underline">
            Read full breakdown <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    `).join("");
  }

  // 3. Homepage: Credit Cards & Comparison Drawer
  const cardsGrid = document.getElementById("cardsGrid");
  const selectedCompare = new Set();
  const compareCountEl = document.getElementById("compareCount");

  const updateCompareUI = () => {
    if (compareCountEl) compareCountEl.textContent = selectedCompare.size;
    document.querySelectorAll("[data-compare-id]").forEach(btn => {
      const id = btn.getAttribute("data-compare-id");
      const active = selectedCompare.has(id);
      btn.textContent = active ? "Selected ✓" : "+ Compare";
      btn.className = active
        ? "w-full py-2 rounded-lg text-xs font-semibold bg-brand-indigo text-white transition-colors"
        : "w-full py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors";
    });
  };

  if (cardsGrid) {
    cardsGrid.innerHTML = data.cards.map(card => `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-lavender text-brand-violet mb-3">${card.badge}</span>
          <h3 class="font-display font-bold text-lg text-brand-indigo leading-snug">${card.name}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${card.issuer} · ${card.program}</p>

          <div class="my-4 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
            <div class="flex justify-between"><span class="text-slate-500">Welcome Bonus:</span><strong class="font-mono text-brand-violet">${card.welcomeBonus}</strong></div>
            <div class="flex justify-between"><span class="text-slate-500">Annual Fee:</span><strong>${card.annualFee}</strong></div>
          </div>

          <ul class="space-y-1.5 text-xs text-slate-600 mb-4">
            ${card.earnHighlights.map(h => `<li class="flex items-start gap-1.5"><span class="text-brand-violet font-bold">•</span><span>${h}</span></li>`).join("")}
          </ul>
        </div>

        <div class="space-y-2 pt-3 border-t border-slate-100">
          <a href="${card.applyUrl}" class="block text-center w-full py-2.5 rounded-xl text-xs font-bold bg-brand-violet hover:bg-violet-700 text-white transition-colors">View Offer Details</a>
          <button type="button" data-compare-id="${card.id}" class="w-full py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800">+ Compare</button>
        </div>
      </div>
    `).join("");

    cardsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-compare-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-compare-id");
      if (selectedCompare.has(id)) {
        selectedCompare.delete(id);
      } else if (selectedCompare.size < 3) {
        selectedCompare.add(id);
      }
      updateCompareUI();
    });
  }

  // Compare Modal
  const compareModal = document.getElementById("compareModal");
  const openCompareBtn = document.getElementById("openCompareBtn");
  const closeCompareBtn = document.getElementById("closeCompareBtn");
  const compareTableContainer = document.getElementById("compareTableContainer");

  if (openCompareBtn && compareModal) {
    openCompareBtn.addEventListener("click", () => {
      const chosen = data.cards.filter(c => selectedCompare.has(c.id));
      if (!chosen.length) {
        compareTableContainer.innerHTML = `<p class="text-sm text-slate-600 py-6 text-center">Click <strong>+ Compare</strong> on up to 3 credit cards first.</p>`;
      } else {
        compareTableContainer.innerHTML = `
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm border-collapse">
              <thead>
                <tr class="border-b border-slate-200">
                  <th class="py-3 pr-4 text-slate-500 font-medium">Feature</th>
                  ${chosen.map(c => `<th class="py-3 px-4 font-display font-bold text-brand-indigo">${c.name}</th>`).join("")}
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr><td class="py-3 pr-4 font-medium text-slate-500">Program</td>${chosen.map(c => `<td class="py-3 px-4">${c.program}</td>`).join("")}</tr>
                <tr><td class="py-3 pr-4 font-medium text-slate-500">Annual Fee</td>${chosen.map(c => `<td class="py-3 px-4">${c.annualFee}</td>`).join("")}</tr>
                <tr><td class="py-3 pr-4 font-medium text-slate-500">Welcome Bonus</td>${chosen.map(c => `<td class="py-3 px-4 font-mono font-bold text-brand-violet">${c.welcomeBonus}</td>`).join("")}</tr>
                <tr><td class="py-3 pr-4 font-medium text-slate-500">Est. Point Value</td>${chosen.map(c => `<td class="py-3 px-4 font-mono">${c.pointValueCents}¢ CAD</td>`).join("")}</tr>
              </tbody>
            </table>
          </div>`;
      }
      compareModal.classList.remove("hidden");
    });
    closeCompareBtn?.addEventListener("click", () => compareModal.classList.add("hidden"));
  }

  // 4. Homepage: Points Estimator
  const inputFood = document.getElementById("inputFood");
  const inputTravel = document.getElementById("inputTravel");
  const inputOther = document.getElementById("inputOther");
  const recalcPoints = () => {
    if (!inputFood) return;
    const f = Number(inputFood.value);
    const t = Number(inputTravel.value);
    const o = Number(inputOther.value);
    document.getElementById("valFood").textContent = f.toLocaleString();
    document.getElementById("valTravel").textContent = t.toLocaleString();
    document.getElementById("valOther").textContent = o.toLocaleString();
    const annualPts = (f * 5 + t * 2 + o * 1) * 12;
    const estCad = Math.round(annualPts * 0.021);
    document.getElementById("estPoints").textContent = `${annualPts.toLocaleString()} pts`;
    document.getElementById("estValue").textContent = estCad.toLocaleString();
  };
  [inputFood, inputTravel, inputOther].forEach(el => el?.addEventListener("input", recalcPoints));

  // 5. Articles Archive Page (`articles.html`)
  const allArticlesGrid = document.getElementById("allArticlesGrid");
  const categoryFilters = document.getElementById("categoryFilters");
  const articleSearchInput = document.getElementById("articleSearchInput");
  if (allArticlesGrid && categoryFilters) {
    let activeCat = "All";
    const categories = ["All", ...new Set(data.articles.map(a => a.category))];

    const renderArchive = () => {
      const q = (articleSearchInput?.value || "").toLowerCase().trim();
      const filtered = data.articles.filter(a => {
        const matchesCat = activeCat === "All" || a.category === activeCat;
        const matchesQuery = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      });
      allArticlesGrid.innerHTML = filtered.length
        ? filtered.map(renderArticleCard).join("")
        : `<p class="col-span-3 text-center text-slate-500 py-12">No guides match that filter yet.</p>`;
      if (window.lucide) window.lucide.createIcons();
    };

    const renderPills = () => {
      categoryFilters.innerHTML = categories.map(cat => `
        <button type="button" data-cat="${cat}" class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
          cat === activeCat ? "bg-brand-violet text-white" : "bg-white border border-slate-200 text-slate-700 hover:border-brand-violet"
        }">${cat}</button>
      `).join("");
    };

    categoryFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCat = btn.getAttribute("data-cat");
      renderPills();
      renderArchive();
    });
    articleSearchInput?.addEventListener("input", renderArchive);

    renderPills();
    renderArchive();
  }

  // 6. Single Article Reader (`article.html`)
  const readerContainer = document.getElementById("articleReaderContainer");
  if (readerContainer) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const article = data.articles.find(a => a.slug === slug) || data.articles[0];
    const relatedCard = data.cards.find(c => c.id === article.relatedCardId);

    document.title = `${article.title} — PointsPlan Canada`;
    readerContainer.innerHTML = `
      <div class="grid lg:grid-cols-12 gap-10">
        <article class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div class="flex items-center gap-3 text-xs mb-4">
            <span class="px-3 py-1 rounded-full font-semibold bg-brand-lavender text-brand-violet">${article.category}</span>
            <span class="text-slate-500">${article.publishedDate}</span>
            <span class="text-slate-400">• ${article.readTime}</span>
          </div>
          <h1 class="font-display text-2xl sm:text-4xl font-extrabold text-brand-indigo leading-tight mb-4">${article.title}</h1>
          <p class="text-base sm:text-lg text-slate-600 pb-6 mb-6 border-b border-slate-100">${article.excerpt}</p>
          <div class="space-y-6 text-slate-700 leading-relaxed">
            ${article.sections.map(sec => `
              <section>
                <h2 class="font-display text-xl font-bold text-brand-indigo mb-2">${sec.heading}</h2>
                <p>${sec.body}</p>
              </section>
            `).join("")}
          </div>
        </article>

        <aside class="lg:col-span-4 space-y-6">
          ${relatedCard ? `
            <div class="bg-brand-indigo text-white rounded-2xl p-6 sticky top-24">
              <span class="text-[11px] uppercase tracking-wider font-bold text-indigo-300">Featured Card for This Strategy</span>
              <h3 class="font-display text-xl font-extrabold mt-1">${relatedCard.name}</h3>
              <p class="text-xs text-indigo-200 mt-1">${relatedCard.welcomeBonus} · ${relatedCard.annualFee}</p>
              <ul class="mt-4 space-y-2 text-xs text-slate-200">
                ${relatedCard.earnHighlights.map(h => `<li>• ${h}</li>`).join("")}
              </ul>
              <a href="${relatedCard.applyUrl}" class="mt-5 block text-center py-2.5 rounded-xl bg-brand-violet hover:bg-violet-500 text-white text-xs font-bold transition-colors">Check Card Offer</a>
            </div>
          ` : ""}
        </aside>
      </div>
    `;
  }

  if (window.lucide) window.lucide.createIcons();
});
