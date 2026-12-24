// =========================================================================== //
// Sherbert Audio - renders plugin cards and buy boxes from plugins.js
//
//   <div data-plugin-grid></div>                    every plugin
//   <div data-plugin-grid="available"></div>        only that status
//   <div data-plugin-grid data-filters></div>       with category filter chips
//   <aside data-buy-box="prismeq"></aside>          a plugin page's buy box
// =========================================================================== //

(function () {

    const plugins  = window.SHERBERT_PLUGINS || [];
    const defaults = window.SHERBERT_PLUGIN_DEFAULTS || {};

    const STATUS = {
        "available":      { label: "Available",      order: 0 },
        "coming-soon":    { label: "Coming soon",    order: 1 },
        "in-development": { label: "In development", order: 2 },
    };

    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const shortName = (p) => p.name.replace(/^Sherbert\s+/, "");

    function badge(p) {
        const s = STATUS[p.status] || { label: p.status };
        if (p.status === "available" && p.price === "Free") {
            return `<span class="badge badge-free">Free</span>`;
        }
        return `<span class="badge badge-${esc(p.status)}">${esc(s.label)}</span>`;
    }

    function thumb(p) {
        if (p.image) {
            return `<div class="thumb"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></div>`;
        }
        return `<div class="thumb thumb-tile">${esc(shortName(p))}</div>`;
    }

    function card(p) {
        const price = p.status === "available" && p.price ? `<span class="muted">${esc(p.price)}</span>` : "";
        return `
            <a class="card media-card" href="/audio/plugins/${esc(p.slug)}/" data-category="${esc(p.category)}">
                ${thumb(p)}
                <div class="card-body">
                    <div class="card-row">${badge(p)}${price}</div>
                    <h3>${esc(shortName(p))}</h3>
                    <ul class="tags"><li class="tag">${esc(p.category)}</li></ul>
                    <p>${esc(p.tagline)}</p>
                    <span class="card-link">Details →</span>
                </div>
            </a>`;
    }

    function renderGrid(el) {
        const only = el.dataset.pluginGrid;
        const list = plugins
            .filter((p) => !only || p.status === only)
            .sort((a, b) => (STATUS[a.status]?.order ?? 9) - (STATUS[b.status]?.order ?? 9));

        const grid = document.createElement("div");
        grid.className = "grid";
        grid.innerHTML = list.map(card).join("");

        if (el.hasAttribute("data-filters")) {
            const cats = [...new Set(list.map((p) => p.category))].sort();
            const bar = document.createElement("div");
            bar.className = "filters";
            bar.setAttribute("role", "group");
            bar.setAttribute("aria-label", "Filter by category");
            bar.innerHTML = ["All", ...cats]
                .map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`)
                .join("");
            bar.addEventListener("click", (e) => {
                const btn = e.target.closest("button");
                if (!btn) return;
                bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
                grid.querySelectorAll("[data-category]").forEach((c) => {
                    c.hidden = btn.dataset.cat !== "All" && c.dataset.category !== btn.dataset.cat;
                });
            });
            el.append(bar);
        }

        el.append(grid);
    }

    function renderBuyBox(el) {
        const p = plugins.find((x) => x.slug === el.dataset.buyBox);
        if (!p) { el.hidden = true; return; }

        let action;
        if (p.status === "available" && p.store) {
            const label = p.price === "Free" ? "Download free" : "Buy on itch.io";
            action = `
                <a class="btn btn-primary btn-block" href="${esc(p.store)}" target="_blank" rel="noopener">${label}</a>
                <p class="note">Try before you buy: without a licence key the plugin runs as a demo, fully working but with 3 seconds of silence once a minute. <a href="/audio/help/">How licensing works</a></p>`;
        } else if (p.status === "coming-soon") {
            action = `
                <a class="btn btn-block" href="https://jdsherbert.itch.io/" target="_blank" rel="noopener">Follow on itch.io</a>
                <p class="note">Nearly ready. Follow on itch.io to hear when it launches.</p>`;
        } else {
            action = `
                <span class="btn btn-block" aria-disabled="true">In development</span>
                <p class="note">Still being built. Watch the <a href="/blog/#audio">devlog</a> for progress.</p>`;
        }

        el.innerHTML = `
            ${badge(p)}
            ${p.status === "available" && p.price ? `<div class="price">${esc(p.price)}</div>` : `<div style="height:16px"></div>`}
            ${action}
            <dl>
                <dt>Formats</dt>   <dd>${esc(p.formats || defaults.formats)}</dd>
                <dt>Platforms</dt> <dd>${esc(p.platforms || defaults.platforms)}</dd>
                <dt>Version</dt>   <dd>${esc(p.version)}</dd>
                <dt>Type</dt>      <dd>${esc(p.category)}</dd>
            </dl>`;
    }

    document.querySelectorAll("[data-plugin-grid]").forEach(renderGrid);
    document.querySelectorAll("[data-buy-box]").forEach(renderBuyBox);

})();
