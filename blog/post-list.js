// =========================================================================== //
// Blog - renders post cards from posts.js
//
//   <div data-post-list></div>                              every post, with filter chips
//   <div data-latest-posts data-count="3"></div>            the newest few
//   <div data-latest-posts="engine" data-count="3"></div>   the newest few with that tag
// =========================================================================== //

(function () {

    const TAGS = { audio: "Sherbert Audio", engine: "Sherbert Engine", personal: "Personal" };
    const posts = window.SHERBERT_POSTS || [];

    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const niceDate = (iso) => new Date(iso + "T00:00:00Z")
        .toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

    const card = (p) => `
        <a class="card" href="/blog/${esc(p.slug)}/" data-tags="${esc(p.tags.join(" "))}">
            <span class="post-meta">${niceDate(p.date)} · ${p.tags.map((t) => esc(TAGS[t] || t)).join(", ")}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
        </a>`;

    document.querySelectorAll("[data-latest-posts]").forEach((el) => {
        const tag = el.dataset.latestPosts;
        const list = posts.filter((p) => !tag || p.tags.includes(tag)).slice(0, Number(el.dataset.count) || 3);
        el.innerHTML = `<div class="grid grid-3">${list.map(card).join("")}</div>`;
    });

    document.querySelectorAll("[data-post-list]").forEach((el) => {
        const used = Object.keys(TAGS).filter((t) => posts.some((p) => p.tags.includes(t)));
        el.innerHTML = `
            <div class="filters" role="group" aria-label="Filter posts">
                ${["all", ...used].map((t) => `<button type="button" data-tag="${t}">${t === "all" ? "All" : TAGS[t]}</button>`).join("")}
            </div>
            <div class="grid" style="grid-template-columns: 1fr;">${posts.map(card).join("")}</div>`;

        const buttons = [...el.querySelectorAll(".filters button")];
        const cards = el.querySelectorAll("[data-tags]");

        function show(tag) {
            buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tag === tag)));
            cards.forEach((c) => { c.hidden = tag !== "all" && !c.dataset.tags.split(" ").includes(tag); });
        }
        function fromHash() {
            const hash = location.hash.slice(1);
            show(used.includes(hash) ? hash : "all");
        }

        buttons.forEach((b) => b.addEventListener("click", () => {
            history.replaceState(null, "", b.dataset.tag === "all" ? location.pathname : "#" + b.dataset.tag);
            show(b.dataset.tag);
        }));
        window.addEventListener("hashchange", fromHash);
        fromHash();
    });

})();
