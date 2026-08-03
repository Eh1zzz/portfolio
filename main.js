/* =========================================================================
   PORTFOLIO — main.js
   Renders the whole page from window.PORTFOLIO (see data.js), pulls live
   repos from the GitHub API, builds interactive Figma embeds, and wires up
   nav + scroll-reveal animations.
   ========================================================================= */
(function () {
  'use strict';
  const D = window.PORTFOLIO || {};
  const $ = sel => document.querySelector(sel);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  /* ── ICONS ──────────────────────────────────────────────────────────── */
  const ICON = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7 0-.7 0-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.6 18.4.5 12 .5z"/></svg>',
    figma: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 24a4 4 0 0 0 4-4v-4h-4a4 4 0 1 0 0 8z"/><path d="M4.5 12a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4z" opacity=".7"/><path d="M4.5 4a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4z" opacity=".5"/><path d="M12.5 0h4a4 4 0 0 1 0 8h-4V0z" opacity=".8"/><circle cx="16.5" cy="12" r="4" opacity=".9"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    repo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
  };

  /* ── NAV / HERO / FOOTER text ──────────────────────────────────────── */
  function renderIdentity() {
    if (D.initials) $('#nav-logo').textContent = D.initials;
    if (D.role)     $('#hero-eyebrow').textContent = D.role;
    if (D.name)     { $('#hero-title').textContent = D.name; document.title = `${D.name} — Portfolio`; $('#footer-name').textContent = `© ${new Date().getFullYear()} ${D.name}`; }
    if (D.tagline)  $('#hero-tagline').textContent = D.tagline;

    const cta = $('#hero-cta');
    const btns = [];
    btns.push(`<a class="btn btn-primary" href="#work">View work ${ICON.code}</a>`);
    if (D.socials?.github) btns.push(`<a class="btn btn-ghost" target="_blank" rel="noopener" href="https://github.com/${esc(D.socials.github)}">${ICON.github} GitHub</a>`);
    if (D.socials?.figma)  btns.push(`<a class="btn btn-ghost" target="_blank" rel="noopener" href="${esc(D.socials.figma)}">${ICON.figma} Figma</a>`);
    cta.innerHTML = btns.join('');
  }

  /* ── FEATURED PROJECTS ─────────────────────────────────────────────── */
  function renderFeatured() {
    const wrap = $('#featured');
    const list = D.featured || [];
    wrap.innerHTML = list.map(p => {
      const theme = (Array.isArray(p.theme) && p.theme.length >= 3) ? p.theme : ['#ff5d73', '#b15dff', '#3dd7ff'];
      const coverGrad = `linear-gradient(135deg, ${theme[0]}, ${theme[1]} 55%, ${theme[2]})`;
      const cover = p.image
        ? `<img class="cover-img" src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`
        : `<div class="cover-grad" style="background:${coverGrad}"></div><div class="cover-mono">${esc(p.title)}</div>`;
      const tech = (p.tech || []).map(t => `<span class="chip">${esc(t)}</span>`).join('');
      const live = p.links?.live
        ? `<a class="proj-link" target="_blank" rel="noopener" href="${esc(p.links.live)}">${ICON.ext} Live</a>`
        : `<span class="proj-link disabled">${ICON.ext} Live soon</span>`;
      const repo = p.links?.repo
        ? `<a class="proj-link" target="_blank" rel="noopener" href="${esc(p.links.repo)}">${ICON.repo} Code</a>` : '';
      return `<article class="proj reveal" data-theme='${JSON.stringify(theme)}'>
        <div class="proj-cover">${cover}</div>
        <div class="proj-body">
          <h3 class="proj-title">${esc(p.title)}</h3>
          <p class="proj-tagline">${esc(p.tagline || '')}</p>
          <p class="proj-desc">${esc(p.description || '')}</p>
          <div class="proj-tech">${tech}</div>
          <div class="proj-links">${live}${repo}</div>
        </div>
      </article>`;
    }).join('');
  }

  /* ── FIGMA EMBEDS ──────────────────────────────────────────────────── */
  // Accepts a normal Figma share link OR a ready-made embed URL.
  function toEmbed(link) {
    if (!link) return '';
    // Published Figma Sites (*.figma.site) and ready-made embed URLs are framed directly;
    // design/prototype FILE links go through Figma's embed endpoint.
    if (/(embed\.figma\.com|figma\.com\/embed|\.figma\.site)/.test(link)) return link;
    return 'https://www.figma.com/embed?embed_host=portfolio&url=' + encodeURIComponent(link);
  }
  function renderFigma() {
    const wrap = $('#figma-list');
    const list = (D.figma || []).filter(f => f && f.link);
    if (!list.length) {
      wrap.innerHTML = `<div class="figma-empty">
        <p><strong>No Figma files linked yet.</strong></p>
        <p style="margin-top:.6rem">In Figma: <em>Share → Anyone with the link → Copy link</em>, then add it to
        the <code>figma</code> list in <code>data.js</code> and it'll embed here automatically.</p>
      </div>`;
      return;
    }
    wrap.innerHTML = list.map(f => `<div class="figma-item reveal">
      <div class="figma-meta">
        <span class="figma-title">${esc(f.title || 'Untitled')}</span>
        ${f.description ? `<span class="figma-desc">${esc(f.description)}</span>` : ''}
        <a class="figma-open" href="${esc(f.link)}" target="_blank" rel="noopener">Open ${ICON.ext}</a>
      </div>
      <div class="figma-frame"><iframe loading="lazy" allowfullscreen src="${esc(toEmbed(f.link))}"></iframe></div>
    </div>`).join('');
  }

  /* ── ABOUT + SKILLS MARQUEE ────────────────────────────────────────── */
  function renderAbout() {
    if (D.about) $('#about-text').textContent = D.about;
    const meta = $('#about-meta');
    const rows = [];
    if (D.location) rows.push(['Based in', esc(D.location)]);
    if (D.email)    rows.push(['Email', `<a href="mailto:${esc(D.email)}">${esc(D.email)}</a>`]);
    if (D.socials?.github) rows.push(['GitHub', `<a target="_blank" rel="noopener" href="https://github.com/${esc(D.socials.github)}">@${esc(D.socials.github)}</a>`]);
    if (D.socials?.figma)  rows.push(['Figma', `<a target="_blank" rel="noopener" href="${esc(D.socials.figma)}">View profile</a>`]);
    if (D.resumeUrl) rows.push(['Résumé', `<a target="_blank" rel="noopener" href="${esc(D.resumeUrl)}">Download</a>`]);
    meta.innerHTML = rows.map(([k, v]) => `<div class="row"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('');

    const skills = D.skills || [];
    if (skills.length) {
      const one = skills.map(s => `<span class="mq-item">${esc(s)}<span class="sep">/</span></span>`).join('');
      $('#marquee-track').innerHTML = one + one;   // duplicated for a seamless loop
    }
  }

  /* ── CONTACT ───────────────────────────────────────────────────────── */
  function renderContact() {
    const mail = $('#contact-mail');
    if (D.email) { mail.textContent = D.email; mail.href = `mailto:${D.email}`; }
    else { mail.textContent = 'add your email in data.js'; mail.href = '#'; mail.style.fontSize = 'clamp(1.4rem,5vw,2.6rem)'; }

    const s = D.socials || {};
    const links = [];
    if (D.email)    links.push(`<a href="mailto:${esc(D.email)}">Email</a>`);
    if (s.github)   links.push(`<a target="_blank" rel="noopener" href="https://github.com/${esc(s.github)}">GitHub</a>`);
    if (s.figma)    links.push(`<a target="_blank" rel="noopener" href="${esc(s.figma)}">Figma</a>`);
    if (s.linkedin) links.push(`<a target="_blank" rel="noopener" href="${esc(s.linkedin)}">LinkedIn</a>`);
    if (s.x)        links.push(`<a target="_blank" rel="noopener" href="${esc(s.x)}">X / Twitter</a>`);
    if (s.dribbble) links.push(`<a target="_blank" rel="noopener" href="${esc(s.dribbble)}">Dribbble</a>`);
    $('#contact-socials').innerHTML = links.join('');
  }

  /* ── LIVE GITHUB REPOS ─────────────────────────────────────────────── */
  async function renderRepos() {
    const wrap = $('#repos');
    const cfg = D.github || {};
    if (!cfg.username) { wrap.innerHTML = `<p class="repos-msg">Set a GitHub username in data.js.</p>`; return; }
    wrap.innerHTML = `<p class="repos-msg">Loading repositories…</p>`;
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(cfg.username)}/repos?per_page=100&sort=updated`);
      if (!res.ok) throw new Error('GitHub ' + res.status);
      let repos = await res.json();
      if (!Array.isArray(repos)) throw new Error('bad response');
      if (cfg.excludeForks) repos = repos.filter(r => !r.fork);
      const ex = (cfg.exclude || []).map(x => String(x).toLowerCase());
      repos = repos.filter(r => !ex.includes(r.name.toLowerCase()));
      repos.sort((a, b) => (b.stargazers_count - a.stargazers_count) || (new Date(b.pushed_at) - new Date(a.pushed_at)));
      repos = repos.slice(0, cfg.max || 9);
      if (!repos.length) { wrap.innerHTML = `<p class="repos-msg">No public repositories to show.</p>`; return; }
      wrap.innerHTML = repos.map(r => {
        const theme = LANG_THEME[r.language] || DEFAULT_REPO_THEME;
        return `<a class="repo reveal" data-theme='${JSON.stringify(theme)}' target="_blank" rel="noopener" href="${esc(r.html_url)}">
        <div class="repo-top">${ICON.repo}<span class="repo-name">${esc(r.name)}</span></div>
        <p class="repo-desc">${esc(r.description || 'No description.')}</p>
        <div class="repo-foot">
          ${r.language ? `<span><span class="dot" style="background:${theme[0]}"></span>${esc(r.language)}</span>` : ''}
          ${r.stargazers_count ? `<span>★ ${r.stargazers_count}</span>` : ''}
        </div>
      </a>`;
      }).join('');
      revealObserve(wrap.querySelectorAll('.reveal'));
      wrap.querySelectorAll('.repo').forEach(bindHoverTheme);
      if (MOTION) ScrollTrigger.refresh();
    } catch (e) {
      wrap.innerHTML = `<p class="repos-msg">Couldn't load repositories right now (${esc(e.message)}). See
        <a style="color:var(--c2)" target="_blank" rel="noopener" href="https://github.com/${esc(cfg.username)}">github.com/${esc(cfg.username)}</a>.</p>`;
    }
  }

  /* ── NAV BEHAVIOUR ─────────────────────────────────────────────────── */
  function initNav() {
    const nav = $('#nav'), burger = $('#nav-burger'), links = $('#nav-links');
    addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', false);
    }));
    // active-section highlight
    const sections = [...document.querySelectorAll('main section[id]')];
    const navMap = {}; links.querySelectorAll('a').forEach(a => { navMap[a.getAttribute('href').slice(1)] = a; });
    const so = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) {
        links.querySelectorAll('a').forEach(a => a.classList.remove('active'));
        navMap[en.target.id]?.classList.add('active');
      }});
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => so.observe(s));
  }

  /* ── CREATIVE FX (cursor glow, sheen, page retint on hover) ────────── */
  // Per-language palettes — a repo retints the page to its language's colours.
  const LANG_THEME = {
    JavaScript: ['#f7df1e', '#ffb84d', '#ff8a3d'],
    TypeScript: ['#3178c6', '#5d8cff', '#8a7dff'],
    HTML:       ['#e34f26', '#ff6b4d', '#ff3d77'],
    CSS:        ['#2965f1', '#3dd7ff', '#5d8cff'],
    SCSS:       ['#c6538c', '#ff3d77', '#c77dff'],
    Python:     ['#3776ab', '#4dd0a0', '#ffd43b'],
    Java:       ['#f89820', '#ff6b4d', '#b15dff'],
    'C++':      ['#00599c', '#5d8cff', '#c77dff'],
    C:          ['#5d6d7e', '#8a9bb5', '#b15dff'],
    'C#':       ['#9b4f96', '#b15dff', '#6d8cff'],
    Shell:      ['#4dd0a0', '#3dd7ff', '#6d8cff'],
    PHP:        ['#777bb4', '#b15dff', '#c77dff'],
    Vue:        ['#42b883', '#3dd7ff', '#6d8cff'],
    Go:         ['#00add8', '#3dd7ff', '#5d8cff'],
    Ruby:       ['#cc342d', '#ff3d77', '#ff6b4d'],
    Dart:       ['#0175c2', '#3dd7ff', '#5d8cff'],
    Kotlin:     ['#a97bff', '#b15dff', '#ff6b4d'],
  };
  const DEFAULT_REPO_THEME = ['#b15dff', '#6d8cff', '#3dd7ff'];

  // Bind cursor sheen (--mx/--my) + whole-page retint (from data-theme) to a card.
  function bindHoverTheme(card) {
    const root = document.documentElement;
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
    let theme = null;
    try { theme = JSON.parse(card.dataset.theme || 'null'); } catch (e) {}
    if (!(Array.isArray(theme) && theme.length >= 3)) return;
    card.addEventListener('pointerenter', () => {
      root.style.setProperty('--c1', theme[0]);
      root.style.setProperty('--c2', theme[1]);
      root.style.setProperty('--c3', theme[2]);
    });
    card.addEventListener('pointerleave', () => {
      ['--c1', '--c2', '--c3'].forEach(v => root.style.removeProperty(v));
    });
  }

  function initFx() {
    const glow = $('#cursor-glow');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (glow && !reduce) {
      addEventListener('pointermove', e => {
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        glow.style.opacity = '1';
      }, { passive: true });
      document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
    }
    document.querySelectorAll('.proj').forEach(bindHoverTheme);
  }

  /* ── SMOOTH SCROLL + MOTION (Lenis + GSAP) ─────────────────────────── */
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let MOTION = false;   // set true once GSAP is registered & active (checked at call time)
  let lenis = null;

  function initSmoothMotion() {
    if (REDUCE) return;                       // honour reduced-motion: no smoothing, no anim
    const gsapReady = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
    if (gsapReady) {
      gsap.registerPlugin(ScrollTrigger);
      document.documentElement.classList.add('gsap-on');
      MOTION = true;
    }
    if (typeof Lenis !== 'undefined') {
      lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      if (gsapReady) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(t => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }
  }

  // Smooth-scroll in-page anchors through Lenis (falls back to native).
  function initAnchorScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { offset: -70 });
        else target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // Hero entrance timeline.
  function heroIntro() {
    if (!MOTION) return;
    gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } })
      .from('#hero-eyebrow', { opacity: 0, y: 20 })
      .from('#hero-title',   { opacity: 0, y: 34 }, '-=0.6')
      .from('#hero-tagline', { opacity: 0, y: 20 }, '-=0.6')
      .from('#hero-cta > *', { opacity: 0, y: 16, stagger: 0.08 }, '-=0.5')
      .from('.hero-scroll',  { opacity: 0 }, '-=0.3');
  }

  // Safety net: if any reveal is on-screen but still hidden after a beat
  // (e.g. a ScrollTrigger misfire), force it visible so content never sticks.
  function revealFailsafe() {
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(n => {
        const r = n.getBoundingClientRect();
        const inView = r.top < innerHeight && r.bottom > 0;
        if (inView && parseFloat(getComputedStyle(n).opacity) < 0.05) {
          if (MOTION && typeof gsap !== 'undefined') gsap.set(n, { opacity: 1, y: 0 });
          else n.classList.add('in');
        }
      });
    }, 2600);
  }

  /* ── SCROLL REVEAL ─────────────────────────────────────────────────── */
  // GSAP ScrollTrigger when available (premium, staggered); IntersectionObserver
  // fallback (.in class) otherwise or under reduced-motion.
  let revealIO;
  function revealObserve(nodes) {
    nodes = [...nodes];
    if (!nodes.length) return;
    if (MOTION) {
      nodes.forEach(n => {
        gsap.fromTo(n, { opacity: 0, y: 28 }, {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: n, start: 'top 88%', once: true },
        });
      });
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
    }
    nodes.forEach(n => revealIO.observe(n));
  }

  /* ── BOOT ──────────────────────────────────────────────────────────── */
  function init() {
    initSmoothMotion();   // Lenis + GSAP first, so reveals/hero use them
    renderIdentity();
    renderFeatured();
    renderFigma();
    renderAbout();
    renderContact();
    // mark section heads + about as reveal targets too
    document.querySelectorAll('.section-head, .about-grid, .figma-item, .proj').forEach(n => n.classList.add('reveal'));
    revealObserve(document.querySelectorAll('.reveal'));
    initNav();
    initAnchorScroll();
    initFx();        // cursor glow, card sheen, hover page-retint
    heroIntro();     // hero entrance timeline
    renderRepos();   // async, reveals its own cards when done
    if (MOTION) requestAnimationFrame(() => ScrollTrigger.refresh());
    revealFailsafe();
  }
  // Boot on window 'load' so the CDN scripts (Lenis/GSAP) are guaranteed ready.
  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init);
})();
