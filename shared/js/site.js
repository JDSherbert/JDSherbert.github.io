// =========================================================================== //
// Shared site script (loaded with `defer` on every page)
//
//  - Fills every <div data-include="/path/to/file.html"> with that file.
//    Navbars and the footer are kept as single files this way.
//  - Mobile menu toggle, and highlights the current page in the navbar.
//
// Scripts inside included files do NOT run (innerHTML never runs them),
// so any behaviour for included markup belongs in this file.
// =========================================================================== //

(function () {

    async function includeAll() {
        const slots = document.querySelectorAll("[data-include]");
        await Promise.all([...slots].map(async (slot) => {
            try {
                const res = await fetch(slot.dataset.include);
                if (!res.ok) throw new Error(res.status);
                slot.outerHTML = await res.text();
            } catch (err) {
                console.warn("Couldn't include", slot.dataset.include, err);
            }
        }));
        markCurrentPage();
        document.dispatchEvent(new Event("site:included"));
    }

    // aria-current="page" on the navbar link that best matches this URL.
    // Links marked data-exact (a section's home) only match their own page.
    function markCurrentPage() {
        const here = location.pathname.replace(/index\.html$/, "");
        let best = null;
        document.querySelectorAll(".nav-links a[href^='/']").forEach((a) => {
            const href = a.getAttribute("href").split("#")[0];
            const match = a.hasAttribute("data-exact") ? here === href : here.startsWith(href);
            if (match && (!best || href.length > best.getAttribute("href").length)) best = a;
        });
        if (best) best.setAttribute("aria-current", "page");
    }

    // Mobile menu (event delegation, because the navbar arrives later)
    document.addEventListener("click", (e) => {
        const toggle = e.target.closest(".nav-toggle");
        if (!toggle) return;
        const nav = toggle.closest(".navbar");
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });

    // Footer year
    document.addEventListener("site:included", () => {
        document.querySelectorAll("[data-year]").forEach((el) => {
            el.textContent = new Date().getFullYear();
        });
    });

    includeAll();

})();
