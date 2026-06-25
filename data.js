/* =========================================================================
   PORTFOLIO — content config
   -------------------------------------------------------------------------
   Everything on the site is rendered from this one file. Edit the values
   below to update your portfolio — no other file needs touching.

   ⚠️  = things only you can fill in. Search for "EDIT ME".
   ========================================================================= */
window.PORTFOLIO = {

  /* ── IDENTITY ───────────────────────────────────────────────────────── */
  name:     "Ehichioya Amedu",
  initials: "EA",
  role:     "Full-Stack Developer & Technical Architect",
  // The big hero line. Keep it punchy.
  tagline:  "I design scalable systems and build efficient full-stack web apps — turning business requirements into clean, working software.",
  // A short paragraph for the About section.
  about:    "I'm a full-stack developer and technical architect who enjoys designing " +
            "scalable systems and building efficient server-side applications, with a " +
            "sharp eye for clean frontend integration. I hold a B.Eng. in Mechanical " +
            "Engineering and bring analytical, detail-focused thinking to every project — " +
            "recent work includes a car marketplace with escrow payments and a movie " +
            "app translated into 12 languages.",
  location: "Nigeria · Remote",

  /* ── CONTACT & SOCIAL ───────────────────────────────────────────────── */
  email:    "ameduosas@gmail.com",
  resumeUrl: "",                         // ⚠️ optional — drop a CV PDF in assets/ and link it
  socials: {
    github:   "Eh1zzz",                  // your GitHub username
    figma:    "https://www.figma.com/@ehichioya_64710",
    linkedin: "",                        // ⚠️ full URL (optional)
    x:        "",                        // ⚠️ full URL (optional)
    dribbble: "",                        // ⚠️ optional
  },

  /* ── SKILLS (shown as a moving marquee) ─────────────────────────────── */
  skills: [
    "JavaScript", "TypeScript", "Node.js", "Express", "MySQL", "Supabase",
    "Socket.IO", "Next.js", "RESTful APIs", "HTML/CSS", "Responsive Design",
    "System Architecture", "Figma", "Git/GitHub", "Postman", "Problem Solving",
  ],

  /* ── FEATURED PROJECTS (curated — your best work) ────────────────────
     theme:  [c1, c2, c3] — three colours the WHOLE PAGE smoothly retints to
             when this card is hovered (also used for the card's cover gradient).
     image:  optional screenshot path (drop files in assets/ and reference
             them like "assets/4kautos.png"). Leave "" for a gradient cover. */
  featured: [
    {
      title: "4kautos",
      tagline: "A car marketplace with escrow payments & real-time chat",
      description:
        "Full-stack vehicle marketplace: list and buy cars with buyer-protected " +
        "escrow (Flutterwave) and multi-rail payouts, real-time buyer–seller chat " +
        "over Socket.IO, image storage on Cloudflare R2, and server-rendered " +
        "search/detail pages with Next.js. Live on Railway.",
      tech: ["Node.js", "Express", "MySQL", "Socket.IO", "Next.js", "Flutterwave", "Cloudflare R2"],
      links: { live: "https://4kautos-production.up.railway.app/", repo: "https://github.com/Eh1zzz/4kautos" },
      theme: ["#ff6b4d", "#ff3d77", "#b15dff"],   // warm / fiery
      image: "",
    },
    {
      title: "moviezDB",
      tagline: "Movie & TV discovery app — in 12 languages",
      description:
        "A fast, static movie/TV browser on the TMDB API with trailers and " +
        "'where to watch' providers. Adds accounts, ratings, reviews and " +
        "discussions via Supabase, and a full UI translation layer covering " +
        "12 languages including right-to-left Arabic.",
      tech: ["Vanilla JS", "TMDB API", "Supabase", "i18n", "GitHub Pages"],
      links: { live: "https://eh1zzz.github.io/moviezDB/", repo: "https://github.com/Eh1zzz/moviezDB" },
      theme: ["#3dd7ff", "#6d8cff", "#c77dff"],   // cool / icy
      image: "",
    },
    // ⚠️ Add more featured projects here as needed (copy a block above).
  ],

  /* ── FIGMA DESIGNS (embedded, interactive) ──────────────────────────
     For each one: open the file in Figma → Share → set "Anyone with the
     link can view" → Copy link, and paste it as `link` below.
     (You can paste a file link OR a prototype "Present" link.) */
  figma: [
    // A published Figma Site (live website) — embeds directly.
    { title: "Web Design", description: "An interactive site designed & published in Figma.", link: "https://teal-putt-88610557.figma.site/" },  // ⚠️ rename title/description to match what this is
    // Add design FILES too: open in Figma → Share → Anyone with the link → Copy link → paste as `link`:
    // { title: "Project name", description: "Short blurb", link: "https://www.figma.com/file/XXXX/..." },
  ],

  /* ── LIVE GITHUB GRID (auto-pulled from the GitHub API) ─────────────── */
  github: {
    username: "Eh1zzz",
    max: 9,                 // how many repos to show
    excludeForks: true,     // hide forked repos
    // repos you don't want in the live grid (already featured, or private/junk):
    exclude: ["moviezDB", "4kautos"],
  },
};
