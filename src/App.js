import { useState, useEffect, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=Outfit:wght@300;400;500;600&family=Outfit:wght@700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }

  :root {
    --void:    #0d0f0c;
    --dark:    #131610;
    --surface: #181c15;
    --raised:  #1e231a;
    --border:  rgba(255,255,255,0.07);
    --border2: rgba(255,255,255,0.04);
    --gold:    #c9a84c;
    --gold2:   #e8c97a;
    --moss:    #3a5c35;
    --sage:    #6a9b63;
    --text:    #e8e4dc;
    --muted:   #7a7870;
    --faint:   #3a3830;
  }

  body { background: var(--void); color: var(--text); font-family: 'Outfit', sans-serif; overflow-x: hidden; cursor: none; }
  ::selection { background: var(--gold); color: var(--void); }

  /* ── CUSTOM CURSOR ── */
  * { cursor: none !important; }
  .cursor-outer {
    position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999;
    width: 36px; height: 36px;
    transform: translate(-50%, -50%);
    transition: transform 0.12s ease, opacity 0.2s;
  }
  .cursor-inner {
    position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999;
    width: 6px; height: 6px;
    background: var(--gold);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: transform 0.06s ease, width 0.2s, height 0.2s, background 0.2s;
  }
  .cursor-outer svg { width: 100%; height: 100%; }
  .cursor-outer.hovering { transform: translate(-50%, -50%) scale(1.6); }
  .cursor-inner.hovering { width: 3px; height: 3px; background: var(--gold2); }

  /* GRAIN OVERLAY */
  body::after {
    content: '';
    position: fixed; inset: 0; pointer-events: none; z-index: 998;
    opacity: 0.028;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  /* ── HERO RIGHT PANEL PHOTO ── */
  .hero-photo-panel {
    position: absolute;
    top: 0; right: 0; bottom: 0;
    width: 38%;
    z-index: 1;
    overflow: hidden;
  }
  .hero-photo-panel img {
    width: 100%; height: 100%;
    object-fit: cover; object-position: top center;
    display: block;
    filter: grayscale(18%) contrast(1.06) brightness(0.88);
  }
  .hero-photo-panel::before {
    content: '';
    position: absolute; inset: 0; z-index: 2;
    background: linear-gradient(
      to right,
      rgba(13,15,12,1) 0%,
      rgba(13,15,12,0.55) 35%,
      rgba(13,15,12,0.1) 70%,
      transparent 100%
    );
  }
  .hero-photo-panel::after {
    content: '';
    position: absolute; left: 0; top: 10%; bottom: 10%;
    width: 1px;
    background: linear-gradient(to bottom, transparent, var(--gold), transparent);
    z-index: 3; opacity: 0.4;
  }
  .hero-photo-label {
    position: absolute; bottom: 40px; right: 28px; z-index: 4;
    writing-mode: vertical-rl;
    font-size: 9px; font-weight: 600; letter-spacing: 0.25em;
    text-transform: uppercase; color: rgba(201,168,76,0.5);
  }
  @media (max-width: 1024px) { .hero-photo-panel { width: 42%; } }
  @media (max-width: 768px) { .hero-photo-panel { display: none; } }

  /* ── NAV ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 200;
    padding: 18px 60px;
    display: flex; justify-content: space-between; align-items: center;
    background: rgba(13,15,12,0.82); backdrop-filter: blur(24px);
    border-bottom: 1px solid var(--border2);
  }
  .nav-brand {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px; font-weight: 600; letter-spacing: 0.02em;
    color: var(--text);
  }
  .nav-brand span { color: var(--gold); font-style: italic; }
  .nav-menu { display: flex; gap: 40px; list-style: none; }
  .nav-menu button {
    background: none; border: none; cursor: pointer;
    font-family: 'Outfit', sans-serif; font-size: 11px;
    font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--muted); transition: color 0.2s; padding: 0;
  }
  .nav-menu button:hover { color: var(--gold); }
  .nav-hire {
    font-family: 'Outfit', sans-serif; font-size: 11px;
    font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase;
    padding: 10px 26px; background: transparent;
    border: 1px solid var(--gold); color: var(--gold);
    cursor: pointer; transition: all 0.25s;
  }
  .nav-hire:hover { background: var(--gold); color: var(--void); }

  /* ── HERO ── */
  .hero {
    min-height: 100vh; padding: 0 60px;
    display: flex; align-items: center;
    position: relative;
  }
  .hero-bg-lines {
    position: absolute; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px);
    background-size: 80px 80px;
    mask-image: radial-gradient(ellipse 70% 80% at 60% 50%, black 30%, transparent 80%);
  }
  .hero-accent-circle {
    position: absolute; right: 0; top: 50%;
    transform: translateY(-50%);
    width: 500px; height: 500px; border-radius: 50%;
    background: radial-gradient(circle, rgba(58,92,53,0.12) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }
  .hero-content { position: relative; z-index: 2; max-width: 58%; }


  .hero-tag {
    display: inline-flex; align-items: center; gap: 12px;
    font-size: 11px; font-weight: 500; letter-spacing: 0.22em;
    text-transform: uppercase; color: var(--gold);
    margin-bottom: 36px;
    animation: fadeUp 0.8s ease both;
  }
  .hero-tag-line { width: 36px; height: 1px; background: var(--gold); opacity: 0.6; }
  .hero-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(64px, 9vw, 130px);
    font-weight: 300; line-height: 0.88;
    letter-spacing: -2px; color: var(--text);
    animation: fadeUp 0.8s 0.1s ease both;
  }
  .hero-name-bold { font-weight: 700; display: block; }
  .hero-name-gold { color: var(--gold); font-style: italic; font-weight: 300; }
  .hero-divider {
    width: 80px; height: 1px;
    background: linear-gradient(90deg, var(--gold), transparent);
    margin: 36px 0;
    animation: fadeUp 0.8s 0.2s ease both;
  }
  .hero-bio {
    font-size: 16px; line-height: 1.85; color: var(--muted);
    max-width: 520px; margin-bottom: 48px;
    animation: fadeUp 0.8s 0.28s ease both;
  }
  .hero-bio strong { color: var(--text); font-weight: 500; }
  .hero-actions {
    display: flex; gap: 14px; flex-wrap: wrap;
    animation: fadeUp 0.8s 0.36s ease both;
  }
  .btn-primary {
    padding: 15px 38px; background: var(--gold); color: var(--void);
    font-family: 'Outfit', sans-serif; font-size: 11px;
    font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;
    border: none; cursor: pointer; transition: all 0.25s;
  }
  .btn-primary:hover { background: var(--gold2); transform: translateY(-2px); box-shadow: 0 12px 32px rgba(201,168,76,0.2); }
  .btn-secondary {
    padding: 15px 38px; background: transparent;
    font-family: 'Outfit', sans-serif; font-size: 11px;
    font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase;
    border: 1px solid var(--border); color: var(--muted); cursor: pointer;
    transition: all 0.25s;
  }
  .btn-secondary:hover { border-color: var(--gold); color: var(--gold); }

  .hero-stats {
    display: flex; gap: 0; margin-top: 72px; padding-top: 48px;
    border-top: 1px solid var(--border2);
    animation: fadeUp 0.8s 0.46s ease both;
  }
  .hstat {
    padding-right: 56px; padding-left: 0;
    border-right: 1px solid var(--border2); margin-right: 56px;
  }
  .hstat:last-child { border-right: none; margin-right: 0; }
  .hstat-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 48px; font-weight: 700; line-height: 1;
    color: var(--text);
  }
  .hstat-num em { font-style: normal; color: var(--gold); font-size: 32px; }
  .hstat-label { font-size: 11px; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 6px; }

  /* ── SECTION COMMON ── */
  .sec { padding: 110px 60px; }
  .sec-alt { background: var(--dark); }
  .sec-darker { background: var(--surface); }
  .sec-label {
    display: flex; align-items: center; gap: 14px;
    font-size: 10px; font-weight: 600; letter-spacing: 0.3em;
    text-transform: uppercase; color: var(--gold);
    margin-bottom: 20px;
  }
  .sec-label-line { width: 28px; height: 1px; background: var(--gold); opacity: 0.5; }
  .sec-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(38px, 5.5vw, 68px);
    font-weight: 300; letter-spacing: -1.5px;
    color: var(--text); line-height: 1; margin-bottom: 64px;
  }
  .sec-heading strong { font-weight: 700; }
  .sec-heading em { font-style: italic; color: var(--gold); }

  /* ── ABOUT ── */
  .about-grid { display: grid; grid-template-columns: 3fr 2fr; gap: 80px; align-items: start; }
  .about-body { font-size: 15px; line-height: 1.9; color: var(--muted); }
  .about-body p { margin-bottom: 22px; }
  .about-body strong { color: var(--text); font-weight: 500; }
  .about-pull {
    margin: 32px 0; padding: 26px 28px;
    border-left: 2px solid var(--gold);
    background: rgba(201,168,76,0.04);
  }
  .about-pull p {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic; font-size: 20px; line-height: 1.55;
    color: var(--text); margin: 0;
  }
  .skills-panel { }
  .sg { margin-bottom: 30px; }
  .sg-title {
    font-size: 9px; font-weight: 700; letter-spacing: 0.25em;
    text-transform: uppercase; color: var(--sage);
    margin-bottom: 10px; padding-bottom: 8px;
    border-bottom: 1px solid var(--border2);
  }
  .sg-pills { display: flex; flex-wrap: wrap; gap: 7px; }
  .pill {
    font-size: 12px; font-weight: 400; letter-spacing: 0.04em;
    padding: 6px 14px;
    background: var(--raised); color: var(--muted);
    border: 1px solid var(--border2);
    transition: all 0.2s; cursor: default;
  }
  .pill:hover { background: rgba(201,168,76,0.08); color: var(--gold); border-color: rgba(201,168,76,0.2); }

  /* ── EXPERIENCE ── */
  .exp-wrapper { display: grid; grid-template-columns: 260px 1fr; gap: 60px; }
  .exp-tabs { display: flex; flex-direction: column; gap: 2px; }
  .exp-tab {
    padding: 20px 24px; background: var(--raised);
    border: 1px solid var(--border2); cursor: pointer;
    transition: all 0.2s; text-align: left; position: relative;
    border-left: 2px solid transparent;
  }
  .exp-tab.active { background: rgba(201,168,76,0.06); border-left-color: var(--gold); }
  .exp-tab:hover:not(.active) { background: var(--raised); border-left-color: var(--faint); }
  .etab-co {
    font-size: 13px; font-weight: 500; color: var(--text);
    margin-bottom: 4px; transition: color 0.2s;
  }
  .exp-tab.active .etab-co { color: var(--gold); }
  .etab-period { font-size: 11px; color: var(--muted); }

  .exp-panel { animation: fadeIn 0.35s ease both; }
  .ep-role {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(30px, 4vw, 52px); font-weight: 300;
    letter-spacing: -1px; line-height: 1; margin-bottom: 4px;
  }
  .ep-role strong { font-weight: 700; }
  .ep-role em { color: var(--gold); font-style: italic; }
  .ep-co { font-size: 13px; color: var(--sage); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 3px; }
  .ep-period { font-size: 12px; color: var(--muted); }
  .ep-rule { width: 48px; height: 1px; background: var(--gold); opacity: 0.5; margin: 28px 0; }
  .ep-list { list-style: none; }
  .ep-list li {
    display: flex; gap: 14px; padding: 13px 0;
    border-bottom: 1px solid var(--border2);
    font-size: 14px; line-height: 1.7; color: var(--muted);
    transition: color 0.15s;
  }
  .ep-list li:hover { color: var(--text); }
  .ep-bullet { color: var(--gold); font-size: 12px; flex-shrink: 0; margin-top: 3px; opacity: 0.7; }
  .ep-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 24px; }
  .chip {
    font-size: 10px; font-weight: 500; letter-spacing: 0.1em;
    text-transform: uppercase; padding: 5px 12px;
    border: 1px solid var(--border); color: var(--muted);
    transition: all 0.2s; cursor: default;
  }
  .chip:hover { border-color: var(--moss); color: var(--sage); }

  /* ── PROJECTS ── */
  .proj-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px; }
  .pcard {
    background: var(--raised); border: 1px solid var(--border2);
    padding: 40px 36px; position: relative; overflow: hidden;
    transition: all 0.3s ease; cursor: default;
  }
  .pcard::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(201,168,76,0.04) 0%, transparent 60%);
    opacity: 0; transition: opacity 0.3s;
  }
  .pcard:hover { transform: translateY(-4px); border-color: rgba(201,168,76,0.15); }
  .pcard:hover::before { opacity: 1; }
  .pcard-idx {
    font-family: 'Cormorant Garamond', serif;
    font-size: 80px; font-weight: 700; font-style: italic;
    color: rgba(255,255,255,0.03); position: absolute;
    top: 8px; right: 20px; line-height: 1;
    transition: color 0.3s;
  }
  .pcard:hover .pcard-idx { color: rgba(201,168,76,0.07); }
  .pcard-cat {
    font-size: 9px; font-weight: 600; letter-spacing: 0.25em;
    text-transform: uppercase; color: var(--sage); margin-bottom: 14px;
    display: flex; align-items: center; gap: 8px;
  }
  .pcard-cat::before { content: ''; width: 18px; height: 1px; background: var(--sage); }
  .pcard-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 26px; font-weight: 600; color: var(--text);
    margin-bottom: 14px; line-height: 1.2;
  }
  .pcard-desc { font-size: 13px; line-height: 1.75; color: var(--muted); margin-bottom: 28px; }
  .pcard-stack { display: flex; flex-wrap: wrap; gap: 6px; }
  .pstack-item {
    font-size: 10px; padding: 4px 11px; letter-spacing: 0.06em;
    background: rgba(201,168,76,0.07); color: var(--gold);
    border: 1px solid rgba(201,168,76,0.15);
  }

  /* ── SKILLS MARQUEE ── */
  .marquee-band { background: var(--raised); border-top: 1px solid var(--border2); border-bottom: 1px solid var(--border2); padding: 18px 0; overflow: hidden; }
  .m-track { display: flex; width: max-content; animation: scroll 28s linear infinite; }
  .m-item {
    font-size: 11px; font-weight: 500; letter-spacing: 0.15em;
    text-transform: uppercase; color: var(--muted);
    padding: 0 36px; white-space: nowrap;
    display: flex; align-items: center; gap: 16px;
    transition: color 0.2s;
  }
  .m-item::after { content: '◆'; font-size: 5px; color: var(--gold); opacity: 0.5; }
  @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }

  /* ── EDUCATION ── */
  .edu-card {
    display: grid; grid-template-columns: auto 1fr; gap: 48px;
    align-items: center; max-width: 720px;
    background: var(--raised); border: 1px solid var(--border2);
    padding: 48px;
  }
  .edu-year-wrap { text-align: center; }
  .edu-big-year {
    font-family: 'Cormorant Garamond', serif;
    font-size: 80px; font-weight: 700; font-style: italic;
    color: var(--faint); line-height: 1; display: block;
  }
  .edu-degree {
    font-family: 'Cormorant Garamond', serif;
    font-size: 30px; font-weight: 600; color: var(--text);
    margin-bottom: 6px; line-height: 1.2;
  }
  .edu-school {
    font-size: 12px; font-weight: 500; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--sage); margin-bottom: 6px;
  }
  .edu-period { font-size: 12px; color: var(--muted); margin-bottom: 20px; }
  .cgpa-reveal-btn {
    display: inline-flex; align-items: center; gap: 9px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.14em;
    text-transform: uppercase; padding: 10px 20px;
    background: transparent; border: 1px solid var(--border);
    color: var(--muted); cursor: pointer; transition: all 0.25s;
  }
  .cgpa-reveal-btn:hover { border-color: var(--gold); color: var(--gold); }
  .cgpa-reveal-btn svg { width: 13px; height: 13px; transition: transform 0.3s; }
  .cgpa-reveal-btn.open svg { transform: rotate(180deg); }
  .cgpa-value {
    overflow: hidden; max-height: 0;
    transition: max-height 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.35s ease;
    opacity: 0;
  }
  .cgpa-value.show { max-height: 80px; opacity: 1; }
  .cgpa-inner {
    margin-top: 16px; display: inline-flex; align-items: baseline; gap: 6px;
    background: rgba(201,168,76,0.07); border: 1px solid rgba(201,168,76,0.18);
    padding: 12px 22px;
  }
  .cgpa-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 36px; font-weight: 700; color: var(--gold); line-height: 1;
  }
  .cgpa-label { font-size: 11px; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; }

  /* ── CONTACT ── */
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
  .contact-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(42px, 6vw, 76px);
    font-weight: 300; letter-spacing: -2px;
    line-height: 0.92; margin-bottom: 28px;
  }
  .contact-heading strong { font-weight: 700; display: block; }
  .contact-heading em { font-style: italic; color: var(--gold); }
  .contact-sub { font-size: 14px; line-height: 1.8; color: var(--muted); }
  .clinks { display: flex; flex-direction: column; gap: 2px; }
  .clink {
    display: flex; align-items: center; justify-content: space-between;
    padding: 22px 24px; background: var(--raised);
    border: 1px solid var(--border2); text-decoration: none; color: var(--text);
    transition: all 0.25s; cursor: pointer;
  }
  .clink:hover { background: rgba(201,168,76,0.06); border-color: rgba(201,168,76,0.2); transform: translateX(4px); }
  .clink-left { display: flex; align-items: center; gap: 16px; }
  .clink-icon {
    width: 38px; height: 38px; display: flex; align-items: center; justify-content: center;
    background: rgba(201,168,76,0.08); color: var(--gold);
    font-size: 15px; flex-shrink: 0; font-style: normal;
  }
  .clink-meta-label { font-size: 9px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); margin-bottom: 2px; }
  .clink-meta-val { font-size: 13px; color: var(--text); }
  .clink-arr { color: var(--muted); font-size: 16px; transition: all 0.2s; }
  .clink:hover .clink-arr { color: var(--gold); transform: translateX(3px); }

  /* ── FOOTER ── */
  .footer {
    background: var(--void); padding: 24px 60px;
    border-top: 1px solid var(--border2);
    display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;
  }
  .footer-copy { font-size: 11px; color: var(--faint); letter-spacing: 0.06em; }
  .footer-loc {
    font-size: 11px; color: var(--faint); letter-spacing: 0.06em;
    display: flex; align-items: center; gap: 8px;
  }
  .footer-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--gold); opacity: 0.6; }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
  .reveal { opacity: 0; transform: translateY(26px); transition: opacity 0.65s cubic-bezier(0.16,1,0.3,1), transform 0.65s cubic-bezier(0.16,1,0.3,1); }
  .reveal.in { opacity: 1; transform: translateY(0); }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .about-grid, .exp-wrapper, .contact-grid { grid-template-columns: 1fr; gap: 48px; }
    .proj-grid { grid-template-columns: 1fr; }
    .exp-tabs { flex-direction: row; flex-wrap: wrap; }
    .exp-tab { flex: 1; min-width: 160px; }
  }
  @media (max-width: 768px) {
    .nav { padding: 14px 24px; }
    .nav-menu, .nav-hire { display: none; }
    .sec { padding: 72px 24px; }
    .footer { padding: 20px 24px; }
    .hero-stats { flex-direction: column; gap: 28px; }
    .hstat { border-right: none; margin-right: 0; padding-right: 0; border-bottom: 1px solid var(--border2); padding-bottom: 28px; }
    .hstat:last-child { border-bottom: none; padding-bottom: 0; }

    /* MOBILE HERO — stacked layout */
    .hero {
      flex-direction: column;
      justify-content: flex-end;
      padding: 0 0 48px;
      min-height: 100vh;
      position: relative;
    }
    /* On mobile, photo becomes a full background with heavy bottom fade */
    .hero-photo-panel {
      display: block !important;
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      width: 100%;
      z-index: 0;
    }
    .hero-photo-panel img {
      width: 100%; height: 100%;
      object-fit: cover; object-position: top center;
      filter: grayscale(25%) contrast(1.05) brightness(0.6);
    }
    .hero-photo-panel::before {
      background: linear-gradient(
        to bottom,
        rgba(13,15,12,0.2) 0%,
        rgba(13,15,12,0.5) 40%,
        rgba(13,15,12,0.92) 70%,
        rgba(13,15,12,1) 100%
      );
    }
    .hero-photo-panel::after { display: none; }
    .hero-photo-label { display: none; }

    /* content sits at the bottom over the photo */
    .hero-content {
      position: relative; z-index: 2;
      max-width: 100%;
      padding: 0 24px;
    }
    .hero-name { font-size: clamp(52px, 14vw, 80px); }
    .hero-bio { font-size: 14px; }
    .hero-stats { margin-top: 40px; padding-top: 28px; }
  }
`;

const exps = [
  {
    id: "nati",
    short: "Nidec NATI",
    period: "May 2024 – Present",
    role: "AI/ML Engineer",
    sub: "Computer Vision",
    company: "Nidec Advanced Technology India Pvt. Ltd.",
    loc: "Bengaluru · May 2024 – Present",
    bullets: [
      "Built defect detection model achieving 10% inference speed improvement, eliminating golden image dependency.",
      "Integrated CUDA into company systems; implemented CUDA-accelerated PyTorch batch inference pipelines.",
      "Automated annotation pipeline using a bootstrapped model — achieved 3× faster dataset creation.",
      "Trained and optimized on 200,000+ images through systematic hyperparameter experimentation.",
      "Implemented GANs to generate synthetic defects; built realistic scratch blending on real image backgrounds.",
      "Designed sliding window architecture for scalable inference on very large images with accurate location mapping.",
      "Built real-time inference & post-processing pipelines in Python and C++ tailored to production needs.",
    ],
    tags: ["Python", "PyTorch", "CUDA", "Ultralytics", "GANs", "OpenCV", "C++", "Albumentations"],
  },
  {
    id: "nitte",
    short: "Nitte COE",
    period: "Sept 2023 – Apr 2024",
    role: "Research Intern",
    sub: "AI & Optimization",
    company: "Nitte COE — Engineering from NMAMIT",
    loc: "Udupi, Karnataka · Sept 2023 – Apr 2024",
    bullets: [
      "Applied optimization algorithms (Differential Evolution, Nelder-Mead) to EV motor modelling.",
      "Improved prediction of id/iq values using ML and generative AI approaches.",
      "Collaborated in research experiments, focusing on algorithm accuracy and efficiency.",
    ],
    tags: ["Python", "NumPy", "TensorFlow", "Optimization", "EV Modelling"],
  },
];

const projects = [
  { idx: "01", cat: "Generative AI", name: "RAG Model with Llama 3", desc: "Retrieval-Augmented Generation pipeline for document Q&A. Combines vector search with LLM generation for accurate, context-grounded responses.", stack: ["Python", "Llama 3", "RAG", "Vector DB"] },
  { idx: "02", cat: "Time Series", name: "Stock Price Prediction", desc: "LSTM-based forecasting model on historical market data, exploring sequence modelling for financial pattern recognition.", stack: ["Python", "TensorFlow", "LSTM", "Pandas"] },
  { idx: "03", cat: "Embedded AI", name: "NOVA — Virtual Assistant", desc: "NLP-powered assistant integrated with Raspberry Pi and robotic speaker. Combines NLU with embedded hardware for real interactive experience.", stack: ["Python", "NLU", "Raspberry Pi", "Robotics"] },
  { idx: "04", cat: "Data Analysis", name: "Udemy Dataset Analysis", desc: "EDA of Udemy course enrollment patterns, pricing trends, and topic popularity — uncovering actionable insights in EdTech data.", stack: ["Python", "Pandas", "Matplotlib", "EDA"] },
];

const marqueeWords = ["Computer Vision","Deep Learning","PyTorch","CUDA Acceleration","Object Detection","GANs","Real-time Inference","Synthetic Data","Python","C++","Batch Processing","Industrial AI","Computer Vision","Deep Learning","PyTorch","CUDA Acceleration","Object Detection","GANs","Real-time Inference","Synthetic Data","Python","C++","Batch Processing","Industrial AI"];

function Reveal({ children, delay = 0, style: s }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}s`, ...s }}>{children}</div>;
}

export default function Portfolio() {
  const [activeExp, setActiveExp] = useState("nati");
  const [cgpaOpen, setCgpaOpen] = useState(false);
  const [hovering, setHovering] = useState(false);
  const cursorOuter = useRef(null);
  const cursorInner = useRef(null);
  const exp = exps.find(e => e.id === activeExp);

  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const move = (e) => {
      if (cursorOuter.current) {
        cursorOuter.current.style.left = e.clientX + "px";
        cursorOuter.current.style.top = e.clientY + "px";
      }
      if (cursorInner.current) {
        cursorInner.current.style.left = e.clientX + "px";
        cursorInner.current.style.top = e.clientY + "px";
      }
    };
    const enter = () => setHovering(true);
    const leave = () => setHovering(false);
    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, .pill, .pcard, .exp-tab").forEach(el => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div>
      <style>{css}</style>

      {/* CUSTOM CURSOR */}
      <div ref={cursorOuter} className={`cursor-outer ${hovering ? "hovering" : ""}`}>
        <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="18" y1="0" x2="18" y2="10" stroke="#c9a84c" strokeWidth="1" strokeOpacity="0.8"/>
          <line x1="18" y1="26" x2="18" y2="36" stroke="#c9a84c" strokeWidth="1" strokeOpacity="0.8"/>
          <line x1="0" y1="18" x2="10" y2="18" stroke="#c9a84c" strokeWidth="1" strokeOpacity="0.8"/>
          <line x1="26" y1="18" x2="36" y2="18" stroke="#c9a84c" strokeWidth="1" strokeOpacity="0.8"/>
          <rect x="13" y="13" width="10" height="10" stroke="#c9a84c" strokeWidth="1" strokeOpacity="0.5" fill="none"/>
          <circle cx="18" cy="18" r="2" fill="#c9a84c" fillOpacity="0.3"/>
        </svg>
      </div>
      <div ref={cursorInner} className={`cursor-inner ${hovering ? "hovering" : ""}`} />

      {/* NAV */}
      <nav className="nav">
        <div className="nav-brand">Pranavh<span>.</span></div>
        <ul className="nav-menu">
          {["about","experience","projects","contact"].map(s => (
            <li key={s}><button onClick={() => go(s)}>{s}</button></li>
          ))}
        </ul>
        <button className="nav-hire" onClick={() => go("contact")}>Hire Me</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-lines" />
        <div className="hero-accent-circle" />

        {/* FULL RIGHT PANEL PHOTO */}
        <div className="hero-photo-panel">
          <img src="/IMG_6148.jpeg" alt="Pranavh Shetty" />
          <div className="hero-photo-label">Pranavh B. Shetty</div>
        </div>

        <div className="hero-content">
          <div className="hero-tag"><span className="hero-tag-line" />AI / ML Engineer · Computer Vision</div>
          <h1 className="hero-name">
            <span className="hero-name-bold">Pranavh</span>
            <span className="hero-name-gold">Shetty</span>
          </h1>
          <div className="hero-divider" />
          <p className="hero-bio">
            Building <strong>intelligent vision systems</strong> for production — CUDA-accelerated pipelines, synthetic data via GANs, and real-time defect detection at scale. Based in <strong>Bengaluru, India</strong>.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => go("experience")}>View Work</button>
            <button className="btn-secondary" onClick={() => go("contact")}>Contact Me</button>
          </div>
          <div className="hero-stats">
            {[
              { n: "2", u: "+", l: "Years Experience" },
              { n: "200", u: "k+", l: "Images Trained On" },
              { n: "3", u: "×", l: "Faster Pipeline" },
              { n: "10", u: "%", l: "Inference Speedup" },
            ].map(s => (
              <div className="hstat" key={s.l}>
                <div className="hstat-num">{s.n}<em>{s.u}</em></div>
                <div className="hstat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sec sec-alt" id="about">
        <div className="sec-label"><span className="sec-label-line" />01 — About</div>
        <h2 className="sec-heading">Who I <em>Am</em></h2>
        <div className="about-grid">
          <Reveal>
            <div className="about-body">
              <p>I'm <strong>Pranavh Balakrishna Shetty</strong>, an AI/ML Engineer specialising in <strong>computer vision, deep learning,</strong> and high-performance inference systems for industrial automation.</p>
              <div className="about-pull">
                <p>"Making machines reliable enough for production at scale — that's the real engineering challenge."</p>
              </div>
              <p>At <strong>Nidec Advanced Technology India</strong>, I design and ship defect detection systems handling 200k+ images, engineer CUDA-accelerated workflows, and build synthetic data pipelines using GANs that measurably improve model robustness in manufacturing.</p>
              <p>I'm actively expanding into <strong>3D object detection and pose estimation</strong> via Open3D, pushing toward the next frontier of spatial AI.</p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="skills-panel">
              {[
                { t: "Programming", items: ["Python","C++","C","JavaScript"] },
                { t: "ML / DL", items: ["PyTorch","TensorFlow","GANs","Ultralytics"] },
                { t: "Vision & Infra", items: ["OpenCV","CUDA","Albumentations","Pillow","Git","CI/CD"] },
                { t: "Exploring", items: ["Open3D","3D Detection","Pose Estimation"] },
              ].map(g => (
                <div className="sg" key={g.t}>
                  <div className="sg-title">{g.t}</div>
                  <div className="sg-pills">{g.items.map(i => <span key={i} className="pill">{i}</span>)}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="sec sec-darker" id="experience">
        <div className="sec-label"><span className="sec-label-line" />02 — Experience</div>
        <h2 className="sec-heading">Where I've <em>Worked</em></h2>
        <div className="exp-wrapper">
          <Reveal>
            <div className="exp-tabs">
              {exps.map(e => (
                <button key={e.id} className={`exp-tab ${activeExp === e.id ? "active" : ""}`} onClick={() => setActiveExp(e.id)}>
                  <div className="etab-co">{e.short}</div>
                  <div className="etab-period">{e.period}</div>
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} key={activeExp}>
            <div className="exp-panel">
              <div className="ep-role"><strong>{exp.role}</strong> <em>— {exp.sub}</em></div>
              <div className="ep-co">{exp.company}</div>
              <div className="ep-period">{exp.loc}</div>
              <div className="ep-rule" />
              <ul className="ep-list">
                {exp.bullets.map((b, i) => (
                  <li key={i}><span className="ep-bullet">◆</span>{b}</li>
                ))}
              </ul>
              <div className="ep-chips">{exp.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="sec sec-alt" id="projects">
        <div className="sec-label"><span className="sec-label-line" />03 — Projects</div>
        <h2 className="sec-heading">What I've <em>Built</em></h2>
        <div className="proj-grid">
          {projects.map((p, i) => (
            <Reveal key={p.idx} delay={i * 0.08}>
              <div className="pcard">
                <div className="pcard-idx">{p.idx}</div>
                <div className="pcard-cat">{p.cat}</div>
                <div className="pcard-name">{p.name}</div>
                <div className="pcard-desc">{p.desc}</div>
                <div className="pcard-stack">{p.stack.map(s => <span key={s} className="pstack-item">{s}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-band">
        <div className="m-track">
          {marqueeWords.map((w, i) => <span key={i} className="m-item">{w}</span>)}
        </div>
      </div>

      {/* EDUCATION */}
      <section className="sec sec-darker" id="education">
        <div className="sec-label"><span className="sec-label-line" />04 — Education</div>
        <h2 className="sec-heading">Academic <em>Foundation</em></h2>
        <Reveal>
          <div className="edu-card">
            <div className="edu-year-wrap">
              <span className="edu-big-year">'24</span>
            </div>
            <div>
              <div className="edu-degree">B.E. in Computer Science</div>
              <div className="edu-school">NMAM Institute of Technology — VTU</div>
              <div className="edu-period">2020 – 2024 · Nitte, Karnataka</div>

              <button
                className={`cgpa-reveal-btn ${cgpaOpen ? "open" : ""}`}
                onClick={() => setCgpaOpen(v => !v)}
              >
                {cgpaOpen ? "Hide CGPA" : "Reveal CGPA"}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div className={`cgpa-value ${cgpaOpen ? "show" : ""}`}>
                <div className="cgpa-inner">
                  <span className="cgpa-num">7.36</span>
                  <span className="cgpa-label">/ 10.0 CGPA</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section className="sec sec-alt" id="contact">
        <div className="sec-label"><span className="sec-label-line" />05 — Contact</div>
        <div className="contact-grid">
          <Reveal>
            <div className="contact-heading">
              Let's build<br/><strong>something</strong><br/><em>together.</em>
            </div>
            <p className="contact-sub">Open to new roles, research collaborations, and interesting problems in computer vision, industrial AI, and deep learning.</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="clinks">
              {[
                { icon: "✉", label: "Email", val: "pranavhbalakrishnashetty@gmail.com", href: "mailto:pranavhbalakrishnashetty@gmail.com" },
                { icon: "☎", label: "Phone", val: "+91 7715836055", href: "tel:+917715836055" },
                { icon: "in", label: "LinkedIn", val: "pranavhshetty-663b17248", href: "https://linkedin.com/in/pranavhshetty-663b17248" },
                { icon: "⌥", label: "GitHub", val: "github.com/PranavhShetty", href: "https://github.com/PranavhShetty" },
              ].map(l => (
                <a key={l.label} className="clink" href={l.href} target="_blank" rel="noopener noreferrer">
                  <div className="clink-left">
                    <div className="clink-icon"><em>{l.icon}</em></div>
                    <div>
                      <div className="clink-meta-label">{l.label}</div>
                      <div className="clink-meta-val">{l.val}</div>
                    </div>
                  </div>
                  <span className="clink-arr">→</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span className="footer-copy">© 2025 Pranavh Balakrishna Shetty</span>
        <div className="footer-loc"><div className="footer-dot" />Whitefield, Bengaluru, India</div>
      </footer>
    </div>
  );
}
