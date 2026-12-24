// =========================================================================== //
// Every blog post, newest first. The blog page, the home page and the engine
// page all read this list.
//
// Adding a post:
//   1. Copy /blog/_post-template/ to /blog/<slug>/ and write it.
//   2. Add it to the top of this list. tags: "audio", "engine", "personal"
//      (as many as fit). date is year-month-day.
//   3. Add it to /blog/feed.xml (RSS) and /sitemap.xml.
// =========================================================================== //

window.SHERBERT_POSTS = [
    {
        slug: "what-sherbert-engine-can-do",
        title: "What Sherbert Engine can do now",
        date: "2026-12-24",
        tags: ["engine"],
        summary: "A tour of the engine as it stands: rendering, physics, 2D, game UI and multiplayer, and what's still missing.",
    },
    {
        slug: "how-game-audio-loops",
        title: "Where a loop point actually lives",
        date: "2026-12-24",
        tags: ["audio"],
        summary: "Why a track that loops perfectly in your DAW clicks, gaps or restarts from the intro in a game, and how to write loop points that work.",
    },
    {
        slug: "the-compiler-deleted-a-minus-sign",
        title: "The compiler deleted a minus sign",
        date: "2026-12-24",
        tags: ["engine"],
        summary: "A physics joint came apart, but only in optimised builds. I fixed it, explained it, and got the explanation wrong.",
    },
    {
        slug: "earshield-assumes-youll-make-a-mistake",
        title: "EarShield assumes you'll make a mistake",
        date: "2026-12-24",
        tags: ["audio"],
        summary: "How a hearing safety plugin is put together: what order things happen in, what it leaves out, and why it never waits for anything.",
    },
    {
        slug: "why-my-worlds-looked-flat",
        title: "Why my worlds looked flat",
        date: "2026-12-24",
        tags: ["engine"],
        summary: "The colours were right, the shadows were in the right place, and everything still looked like cardboard. One missing division by π.",
    },
    {
        slug: "freeze-on-the-first-shot",
        title: "The freeze on the first shot",
        date: "2026-12-24",
        tags: ["engine"],
        summary: "Fire the rocket launcher, and the whole game stops for half a second. Once. Two faults, and an experiment that never happened.",
    },
    {
        slug: "a-hundred-guards",
        title: "A hundred guards walk into a room",
        date: "2026-12-24",
        tags: ["engine"],
        summary: "I went to pick a limit for how many sight checks my AI could make each frame. The measurement said I was asking the wrong question.",
    },
];
