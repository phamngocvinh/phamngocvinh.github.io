// Bondforge — Shared UI Helpers (Card Renderer & Mobile Nav)

window.BondforgeUI = {
  renderCard(card, assetPrefix = "./assets/cards/") {
    const data = window.BONDFORGE_DATA;
    const accent = data.groupColors[card.group] || "#d4af37";
    const groupLabel = data.groupLabels[card.group] || card.group;
    const isSpell = card.type === "spell";

    const artHtml = card.art
      ? `<img src="${assetPrefix}${card.art}" alt="${card.name}" loading="lazy">`
      : `<div class="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-3 text-center">
           <span class="font-mono-chem text-3xl font-bold" style="color:${accent}">${card.symbol}</span>
           <span class="text-[11px] uppercase tracking-widest text-slate-400 mt-1">${groupLabel}</span>
         </div>`;

    const keywordsHtml = (card.keywords || [])
      .map(k => `<span class="keyword-pill">${k.replace("_", " ")}</span>`)
      .join("");

    const statsHtml = isSpell
      ? `<div class="mt-auto pt-2 flex items-center justify-between text-xs text-purple-300 font-semibold uppercase tracking-wider">
           <span>Reaction Spell</span>
           <span class="font-mono-chem text-slate-400">${card.symbol}</span>
         </div>`
      : `<div class="mt-auto pt-3 flex items-center justify-between">
           <div class="card-stat-atk" title="Attack">${card.attack}</div>
           <span class="text-[10px] uppercase tracking-widest text-slate-400">${groupLabel}</span>
           <div class="card-stat-hp" title="Health">${card.health}</div>
         </div>`;

    return `
      <article class="game-card" style="--card-accent: ${accent}">
        <div class="card-mana-gem" title="Mana Cost">${card.mana}</div>
        <div class="card-art-frame">
          ${artHtml}
          <span class="card-symbol-badge">${card.symbol}</span>
        </div>
        <div class="mt-2.5 flex-1 flex flex-col">
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="font-display text-sm font-bold text-slate-100 leading-tight">${card.name}</h3>
            ${card.z ? `<span class="font-mono-chem text-[11px] text-slate-400">Z=${card.z}</span>` : ""}
          </div>
          ${keywordsHtml ? `<div class="flex flex-wrap gap-1 mt-1.5">${keywordsHtml}</div>` : ""}
          <p class="text-xs text-slate-300/90 mt-2 leading-relaxed">${card.desc}</p>
          ${statsHtml}
        </div>
      </article>
    `;
  },

  initMobileMenu() {
    const btn = document.getElementById("bf-mobile-menu-btn");
    const menu = document.getElementById("bf-mobile-menu");
    if (btn && menu) {
      btn.addEventListener("click", () => {
        menu.classList.toggle("hidden");
      });
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.BondforgeUI.initMobileMenu();
});
