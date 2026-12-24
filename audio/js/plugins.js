// =========================================================================== //
// Sherbert Audio - plugin catalogue
//
// The ONE place to change a plugin's status, price or store link. The plugin
// grid (/audio/, /audio/plugins/) and each plugin page's buy box read this.
//
//   status   "available"       on sale: shows the Buy button (needs `store`)
//            "coming-soon"     finished / nearly finished, not on sale yet
//            "in-development"  still being built
//   price    "£19" or "$19" (shown as-is), "Free", or null to hide it
//   store    itch.io page URL for now. Later: your Stripe checkout URL.
//   image    /audio/images/plugins/<slug>.gif|png, or null for a text tile
//
// Adding a plugin: add an entry here, then copy any /audio/plugins/<slug>/
// folder, rename it, and edit its text and its data-plugin="<slug>".
// =========================================================================== //

window.SHERBERT_PLUGINS = [
    {
        slug: "earshield",
        name: "Sherbert EarShield",
        category: "Utility",
        tagline: "A real-time hearing safety limiter: automatic loudness control, a hard ceiling and an instant clamp on sudden jumps.",
        status: "available",
        price: null,
        store: "https://jdsherbert.itch.io/sherbert-earshield",
        image: "/audio/images/plugins/earshield.gif",
        version: "1.0.0",
    },
    {
        slug: "sweetener",
        name: "Sherbert Sweetener",
        category: "Enhancer",
        tagline: "One knob. Multiband saturation, transparent compression and emphasis that make a mix fuller, warmer and more polished.",
        status: "available",
        price: null,
        store: "https://jdsherbert.itch.io/sherbert-sweetener",
        image: "/audio/images/plugins/sweetener.gif",
        version: "1.0.1",
    },
    {
        slug: "squeeze",
        name: "Sherbert Squeeze",
        category: "Dynamics",
        tagline: "A clean, versatile compressor with soft knee, sidechain high-pass, dual-mono mode and a mix knob for parallel compression.",
        status: "coming-soon",
        price: null,
        store: null,
        image: null,
        version: "1.0.0",
    },
    {
        slug: "clipper",
        name: "Sherbert Clipper",
        category: "Dynamics",
        tagline: "A 4x oversampled clipper for catching peaks and adding loudness, with a guaranteed output ceiling.",
        status: "available",
        price: "£4.99",
        store: "https://jdsherbert.itch.io/sherbert-clipper",
        image: null,
        version: "1.0.0",
    },
    {
        slug: "trifle",
        name: "Sherbert Trifle",
        category: "EQ",
        tagline: "A simple, musical three-band EQ in the style of a console channel strip, with a live spectrum analyser.",
        status: "coming-soon",
        price: null,
        store: null,
        image: null,
        version: "1.0.0",
    },
    {
        slug: "stereo-spreader",
        name: "Sherbert Stereo Spreader",
        category: "Stereo",
        tagline: "Widen or narrow a stereo signal, rebalance or flip each side and pan the result, with input and output meters.",
        status: "coming-soon",
        price: null,
        store: null,
        image: null,
        version: "1.0.0",
    },
    {
        slug: "prismeq",
        name: "Sherbert PrismEQ",
        category: "EQ",
        tagline: "A visual 16-band EQ with a live input/output spectrum analyser and drag-and-drop nodes.",
        status: "in-development",
        price: null,
        store: null,
        image: null,
        version: "0.0.11",
    },
    {
        slug: "pixilator",
        name: "Sherbert Pixilator",
        category: "Lo-Fi",
        tagline: "A retro bit-crusher with an arcade-cabinet look: fold, clip or wrap the signal, then crush its bit depth and sample rate.",
        status: "in-development",
        price: null,
        store: null,
        image: "/audio/images/plugins/pixilator.gif",
        version: "0.0.11",
    },
    {
        slug: "arcadion",
        name: "Sherbert Arcadion",
        category: "Instrument",
        tagline: "An arcade wave synth: chiptune-style waves layered four deep, with pitch sweeps, a bit crusher and retro presets.",
        status: "in-development",
        price: null,
        store: null,
        image: null,
        version: "0.0.1",
    },
    {
        slug: "sampler",
        name: "Sherbert Sampler",
        category: "Instrument",
        tagline: "A lightweight sampler: load samples and play them from a MIDI controller or the on-screen keyboard.",
        status: "in-development",
        price: null,
        store: null,
        image: null,
        version: "0.0.11",
    },
];

// Shared by every plugin
window.SHERBERT_PLUGIN_DEFAULTS = {
    formats: "VST3, AU, Standalone",
    platforms: "Windows, macOS, Linux",
};
