/**
 * THE CREATIVE GRID — Portfolio Interactions
 * Author: T. Reshwanth
 * Pure Vanilla JavaScript (no external dependencies)
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     1. Project & Experiment Data
        - Real Built Projects (Selected Work) listed first
        - Experiments & Explorations clearly marked as concepts
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    identityx: {
      index: '01 // CASE STUDY',
      title: 'IDENTITYX — IDENTITY & ACCESS MANAGEMENT PLATFORM',
      category: 'LIVE DEPLOYMENT',
      statusBanner: 'CYBERSECURITY / FULL-STACK DEVELOPMENT · LIVE DEPLOYMENT',
      intentLabel: 'SECURITY ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — IDENTITYX MFA, RBAC MATRIX & AUDIT STREAM',
      summary:
        'An identity and access management platform focused on secure authentication, credential management, and controlled access to digital resources—built with React, Vite, Flask REST API, and SQLite ORM.',
      intent:
        'Combines cryptographic credential protection and backend-enforced access control—evaluating Time-Based OTP codes via SHA-256 hashes without storing plaintext codes and protecting passwords with per-user salted scrypt hashing.',
      pillars: [
        'Multi-Factor Authentication (MFA) with Time-Based OTP verification',
        'Role-Based Access Control (RBAC) policy and permission matrix',
        'Credential management with per-user salted scrypt password hashing',
        'Identity and access management with verified digital credentials',
        'Security-focused user experience with session revocation and audit logs'
      ],
      tags: ['React + Vite', 'Flask REST API', 'SQLite ORM', 'scrypt + SHA-256', 'RBAC'],
      liveUrl: 'https://identity-x-tau.vercel.app/'
    },
    fcis: {
      index: '02 // CASE STUDY',
      title: 'FINANCIAL CRIME DETECTION SYSTEM',
      category: 'BUILT APPLICATION',
      statusBanner: 'FINTECH / CYBERSECURITY · FULL-STACK CASE MANAGEMENT',
      intentLabel: 'CONTRIBUTION & ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — REACT + VITE WORKSPACE & 5-STEP INVESTIGATION FLOW',
      summary:
        'A web-based financial crime analysis application designed to support the identification and analysis of potentially suspicious financial activities.',
      intent:
        'Implemented the multi-view React interface (Dashboard, Cases, Case Details, Investigation, Reports), connected case intake and multi-format evidence uploads to Python Flask REST endpoints, and integrated PBKDF2-HMAC-SHA256 authentication backed by SQLite.',
      pillars: [
        'Executive dashboard tracking received, active, and completed cases',
        'Case intake and filtering across fraud types (BEC, phishing, wire, crypto)',
        'AI-assisted investigation workspace grounded strictly in uploaded evidence',
        'Evidence support for PDF, images, CSV/XLSX, and network telemetry logs',
        'Structured report dossier generation with print and PDF export'
      ],
      tags: ['React', 'Vite', 'Python Flask', 'SQLite', 'Gemini AI API'],
      githubUrl: 'https://github.com/chetanchejarla13/Financial-Crime'
    },
    prism: {
      index: '03 // CASE STUDY',
      title: 'PRISM — PERSONAL RESPONSE & INTELLIGENT SCREEN-TIME MANAGER',
      category: 'BUILT APPLICATION',
      statusBanner: 'AI / AUTOMATION / PRODUCTIVITY · WHATSAPP PRODUCTIVITY PLATFORM',
      intentLabel: 'SYSTEM ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — PRISM WHATSAPP SYNC, AI SUMMARY & FOLLOW-UP TRACKER',
      summary:
        'An AI-powered WhatsApp productivity platform designed to manage conversations, automate replies, track follow-ups, and transform messages into actionable insights.',
      intent:
        'Connects live WhatsApp messaging via Baileys to a Node.js and Express backend paired with Gemini API inference and a React + Vite workspace for summarization, rewriting, translation, and follow-up tracking.',
      pillars: [
        'WhatsApp integration using Baileys',
        'AI-powered chat summarization and intelligent reply suggestions',
        'Professional and concise message rewriting',
        'Message translation across conversations',
        'Productivity tracking and follow-up management'
      ],
      tags: ['Node.js', 'Express', 'React', 'Vite', 'Gemini API', 'Baileys'],
      githubUrl: 'https://github.com/rishireshwanth87-arch/Prism-bot'
    },
    novaos: {
      index: '04 // CASE STUDY',
      title: 'NOVA-OS — BROWSER-BASED WEB OPERATING SYSTEM',
      category: 'BUILT APPLICATION',
      statusBanner: 'FRONTEND ENGINEERING / WEB APPLICATIONS · DESKTOP ENVIRONMENT',
      intentLabel: 'WINDOW & STATE ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — NOVA-OS WINDOW MANAGER, TERMINAL & INDEXEDDB FILES',
      summary:
        'A browser-based operating system experience combining desktop-style window management, productivity applications, persistent storage, and integrated AI assistance.',
      intent:
        'Built with React 19, Zustand, Tailwind CSS, and IndexedDB to coordinate draggable/resizable application windows, persistent file storage, light/dark themes, and an integrated Google Gemini SDK assistant.',
      pillars: [
        'Draggable and resizable application windows with desktop dock and system bar',
        'Gemini AI assistant, interactive terminal, and built-in browser',
        'File explorer with IndexedDB persistence, calculator, and utilities',
        'Dynamic wallpapers, light and dark themes, and customizable system settings'
      ],
      tags: ['React 19', 'JavaScript', 'Vite', 'Tailwind CSS', 'Zustand', 'Google Gemini SDK', 'IndexedDB'],
      githubUrl: 'https://github.com/rishireshwanth87-arch/NOVA-OS'
    },
    pixelshift: {
      index: '05 // CASE STUDY',
      title: 'PIXELSHIFT — VISUAL WEBSITE EDITOR & CODE GENERATOR',
      category: 'LIVE DEPLOYMENT',
      statusBanner: 'DEVELOPER TOOLS / FULL-STACK DEVELOPMENT · LIVE DEPLOYMENT',
      intentLabel: 'ARCHITECTURE & CODEGEN',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — PIXELSHIFT 3-PANEL EDITOR, LAYERS & INSPECTOR',
      summary:
        'A developer-focused visual website editor that enables users to construct responsive interfaces visually and generate production-oriented frontend code.',
      intent:
        'Uses a Zod-validated document tree with Zustand state management—powering drag-and-drop editing, component hierarchy management, undo/redo, HTML/CSS and React/TypeScript code generation, JSON export, and Node.js/Express persistence.',
      pillars: [
        'Visual drag-and-drop editor with component hierarchy and outline management',
        'Responsive desktop, tablet, and mobile editing with property inspector',
        'Undo and redo history management',
        'HTML/CSS and React/TypeScript code generation with JSON document export',
        'Local project persistence'
      ],
      tags: ['React 19', 'TypeScript', 'Vite', 'Zustand', 'Zod', 'Node.js', 'Express'],
      liveUrl: 'https://pixelshift-studio.vercel.app/',
      githubUrl: 'https://github.com/rishireshwanth87-arch/PIXELSHIFT'
    },
    motionlab: {
      index: '06 // CASE STUDY',
      title: 'MOTIONLAB — BEZIER EASING, SPRING & KEYFRAME PLAYGROUND',
      category: 'LIVE DEPLOYMENT',
      statusBanner: 'CREATIVE CODING / MOTION DESIGN TOOLING · LIVE DEPLOYMENT',
      intentLabel: 'MOTION ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — BEZIER CURVE, PREVIEW STAGE & STAGGER TIMELINE',
      summary:
        'An interactive motion design playground built with React 19, TypeScript, and Vite for sculpting cubic-bezier curves, simulating spring physics, and testing choreographed keyframe timing.',
      intent:
        'Combines real-time SVG curve manipulation, damped harmonic oscillator math, linear comparison previews, and a reduced-motion simulator to generate accessible CSS, WAAPI, and Tailwind motion code.',
      pillars: [
        'Interactive SVG cubic-bezier editor with draggable handles and overshoot presets',
        'Spring physics mode with stiffness, damping, and mass controls',
        'Live preview stage with linear ghost comparison, speed controls, and timeline scrubber',
        '3-layer stagger timeline with per-track delay and duration offsets',
        'Built-in reduced-motion simulator and copy-ready CSS, WAAPI, and Tailwind exports'
      ],
      tags: ['React 19', 'TypeScript', 'Vite', 'SVG Motion Math', 'WAAPI / CSS'],
      liveUrl: 'https://motionlab-studio-snowy.vercel.app/',
      githubUrl: 'https://github.com/rishireshwanth87-arch/MOTIONLAB'
    },
    afterimage: {
      index: '07 // CASE STUDY',
      title: 'AFTERIMAGE — LOCAL-FIRST DIGITAL MEMORY TIMELINE',
      category: 'LIVE DEPLOYMENT',
      statusBanner: 'LOCAL-FIRST SOFTWARE / ARCHIVAL UI · LIVE DEPLOYMENT',
      intentLabel: 'LOCAL-FIRST ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — INDEXEDDB MEMORY ARCHIVE & CHRONOLOGICAL SCRUBBER',
      summary:
        'A local-first digital memory timeline built with React 19, TypeScript, Vite, and IndexedDB for storing photos, reflections, and chronological milestones with zero cloud lock-in.',
      intent:
        'Stores compressed photos and rich memory entries directly in browser IndexedDB, paired with a scrubbable chronological axis, editorial reader modal, and full JSON archive export/import.',
      pillars: [
        '100% local-first IndexedDB persistence with client-side Canvas image compression',
        'Interactive chronological timeline scrubber with clickable date markers',
        'Editorial memory cards, full-bleed reader modal, favorites, and tag search',
        'Full data sovereignty with JSON archive export and import'
      ],
      tags: ['React 19', 'TypeScript', 'Vite', 'IndexedDB', 'Canvas API'],
      liveUrl: 'https://afterimage-archive-eta.vercel.app/',
      githubUrl: 'https://github.com/rishireshwanth87-arch/AFTERIMAGE'
    },
    replay: {
      index: '08 / CASE STUDY',
      title: 'REPLAY',
      category: 'QA ENGINEERING',
      statusBanner: 'LIVE DEPLOYMENT · VERCEL',
      intentLabel: 'PROBLEM & ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'REPLAY — AUTHORIZED INTERACTION CAPTURE & PLAYBACK STUDIO',
      summary:
        'Browser interaction recording and step-by-step playback studio scoped strictly to an authorized QA sandbox target.',
      intent:
        'Helps frontend developers and QA engineers reproduce UI regressions, inspect pass/fail assertions, and export Playwright specs.',
      pillars: [
        'Live DOM event-stream capture inside an authorized QA sandbox',
        'Interactive timeline scrubber with 0.5x–2x replay and ghost cursor',
        'Regression bug toggle with assertion inspector & Playwright export'
      ],
      tags: ['React 19', 'TypeScript', 'Vite', 'Playwright Export'],
      liveUrl: 'https://replay-studio-six.vercel.app/',
      githubUrl: 'https://github.com/rishireshwanth87-arch/REPLAY'
    },
    flowstate: {
      index: '09 / CASE STUDY',
      title: 'FLOWSTATE',
      category: 'PRODUCTIVITY UX',
      statusBanner: 'LIVE DEPLOYMENT · VERCEL',
      intentLabel: 'PROBLEM & ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'FLOWSTATE — DELIBERATE WORKFLOW MATRIX & DEEP FOCUS',
      summary:
        'Keyboard-first three-stage workflow matrix pairing calm typographic priority cues with an integrated focus timer.',
      intent:
        'Eliminates dashboard clutter by separating Queued, Active Focus, and Completed work with localStorage persistence and Markdown logging.',
      pillars: [
        'Three-stage flow lanes with priority & time-estimate badges',
        'Integrated 15m/25m/45m deep-focus countdown timer',
        'Keyboard shortcuts (N, /, Space) & Daily Markdown Log export'
      ],
      tags: ['React 19', 'TypeScript', 'Vite', 'LocalStorage'],
      liveUrl: 'https://flowstate-studio.vercel.app/',
      githubUrl: 'https://github.com/rishireshwanth87-arch/FLOWSTATE'
    },
    datacanvas: {
      index: '10 / CASE STUDY',
      title: 'DATACANVAS',
      category: 'DATA VISUALIZATION',
      statusBanner: 'LIVE DEPLOYMENT · VERCEL',
      intentLabel: 'PROBLEM & ARCHITECTURE',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'DATACANVAS — INTERACTIVE GEOMETRIC CHART STUDIO',
      summary:
        'Composable interactive SVG chart studio supporting live inline table editing, CSV import, and clean SVG export.',
      intent:
        'Combines bold geometric color encoding with direct coordinate crosshair inspection and instant data-to-chart reactivity.',
      pillars: [
        'Bar + Trend, Grouped Bar, Multi-Line, and Node Plot SVG modes',
        'Inline editable data table and live CSV parser',
        'Hover coordinate crosshair & vector SVG file export'
      ],
      tags: ['React 19', 'TypeScript', 'Vite', 'Interactive SVG'],
      liveUrl: 'https://datacanvas-studio-xi.vercel.app/',
      githubUrl: 'https://github.com/rishireshwanth87-arch/DATACANVAS'
    },
    neuroscan: {
      index: '11 // CASE STUDY',
      title: 'NEUROSCAN AI — CALIBRATED BRAIN MRI CLASSIFIER',
      category: 'DEEP LEARNING / EXPLAINABLE AI',
      statusBanner: 'EDUCATIONAL RESEARCH PROTOTYPE · VERCEL & PYTORCH',
      intentLabel: 'ML PIPELINE & CALIBRATION',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — RESNET18 CALIBRATED MRI INFERENCE & GRAD-CAM BLEND',
      summary:
        'An educational brain tumor MRI classification workbench separating Glioma, Meningioma, Pituitary Tumor, and No Tumor slices using two-stage ResNet18 transfer learning, validation-fit Temperature Scaling, and interactive Grad-CAM spatial saliency visualization.',
      intent:
        'Audited all 6,000 BRISC 2025 images to build a leakage-clean canonical test set (n=886), calibrated confidence via Temperature Scaling (reducing 15-bin ECE from 0.0419 to 0.0062), and designed an in-memory Flask + PyTorch API paired with a React workbench and Docker deployment target (not clinically validated).',
      pillars: [
        'Leakage-audited BRISC 2025 v2 split removing 38 intra-train duplicates & 114 test leaks (4,962 train / 886 canonical test)',
        'ResNet18 transfer learning reaching 98.87% test accuracy, 0.9893 Macro-F1, and 0.9998 OvR AUC vs 78.56% CNN baseline',
        'Validation-fit Temperature Scaling (T = 0.5446) lowering test ECE to 0.0062 and NLL to 0.0271',
        'Interactive Grad-CAM opacity blend slider, side-by-side comparison, PNG export, and in-memory BytesIO image handling'
      ],
      tags: ['PyTorch', 'ResNet18', 'Grad-CAM', 'Flask REST API', 'React + Vite', 'SQLite'],
      liveUrl: 'https://neuroscan-ai-hazel.vercel.app/',
      githubUrl: 'https://github.com/rishireshwanth87-arch/neuroscan-ai'
    },
    rocketlanding: {
      index: '12 // CASE STUDY',
      title: 'ROCKET LANDING AI — PPO × LUNARLANDER-V3 SIMULATOR',
      category: 'REINFORCEMENT LEARNING / CONTROL',
      statusBanner: '2D BOX2D RL TESTBED · GITHUB REPOSITORY',
      intentLabel: 'RL PIPELINE & EVALUATION',
      pillarsLabel: 'IMPLEMENTED FEATURES',
      caption: 'INTERFACE SCHEMATIC — BOX2D REPLAY, MANUAL PILOT & LIVE PPO AUTOPILOT',
      summary:
        'A 2D reinforcement-learning rocket landing testbed trained with 3-seed PPO (Stable-Baselines3) on Gymnasium LunarLander-v3, paired with a zero-dependency HTML5 Canvas simulator featuring Box2D trajectory replay, Manual Pilot controls, and live in-browser neural autopilot takeover.',
      intent:
        'Trained three independent PPO seeds (350,000 steps each, unmodified original reward) and evaluated on 100 disjoint held-out seeds (1000–1099). Exported the trained 8→64→64→4 Tanh MLP weights to JSON (100/100 action agreement with PyTorch) so users can fly manually and toggle PPO Autopilot mid-flight in the browser.',
      pillars: [
        '3-seed PPO benchmark: 245.73 ± 6.90 mean reward, 97.7% solved (≥200), 90.0% on-pad landing vs. -200.81 random baseline',
        'Best Seed 42 achieved 255.49 ± 31.9 reward, 99.0% solved rate, 93.0% on-pad landing, and 1.0% crash rate',
        'Live in-browser PPO Autopilot (press P) with real-time 4-action softmax probability bars and Manual Pilot keyboard/touch controls',
        'Synchronized Side-by-Side replay, stabilized Reward/VY telemetry graph, thruster VFX particles, and Web Audio SFX toggle'
      ],
      tags: ['Python', 'Stable-Baselines3', 'PPO', 'Gymnasium / Box2D', 'PyTorch CPU', 'HTML5 Canvas'],
      githubUrl: 'https://github.com/rishireshwanth87-arch/rocket-landing-ai'
    }
  };

  const PROJECT_ORDER = Object.keys(PROJECTS);

  /* ------------------------------------------------------------------------
     2. Sticky Navigation: Scroll Spy & Animated Active Indicator
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const navTrack = document.getElementById('nav-track');
  const navIndicator = document.getElementById('nav-indicator');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const sections = Array.from(document.querySelectorAll('main > section[id]'));

  let activeSectionId = 'home';

  function positionNavIndicator(targetLink) {
    if (!navTrack || !navIndicator || !targetLink) return;
    if (window.getComputedStyle(navTrack).display === 'none') return;

    const trackRect = navTrack.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();
    if (linkRect.width === 0) return;

    const offsetLeft = linkRect.left - trackRect.left - 4;
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${offsetLeft}px)`;
  }

  function setActiveSection(sectionId) {
    if (!sectionId) return;
    activeSectionId = sectionId;

    let activeDesktopLink = null;
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === sectionId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) activeDesktopLink = link;
    });

    mobileNavLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.section === sectionId);
    });

    if (activeDesktopLink) {
      positionNavIndicator(activeDesktopLink);
    }
  }

  function updateActiveSectionFromScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    const scrollMarker = window.scrollY + window.innerHeight * 0.32;
    let currentId = sections[0]?.id || 'home';

    for (const section of sections) {
      if (section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      currentId = sections[sections.length - 1]?.id || currentId;
    }

    if (currentId !== activeSectionId) {
      setActiveSection(currentId);
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => positionNavIndicator(link));
    link.addEventListener('focus', () => positionNavIndicator(link));
  });

  if (navTrack) {
    navTrack.addEventListener('mouseleave', () => {
      const currentLink = navLinks.find((l) => l.dataset.section === activeSectionId);
      if (currentLink) positionNavIndicator(currentLink);
    });
  }

  window.addEventListener('scroll', updateActiveSectionFromScroll, { passive: true });
  window.addEventListener('resize', () => {
    const currentLink = navLinks.find((l) => l.dataset.section === activeSectionId);
    if (currentLink) positionNavIndicator(currentLink);
  });

  /* ------------------------------------------------------------------------
     3. Responsive Mobile Menu
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.hidden = !isOpen;
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMobileMenuOpen(false);
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && !mobileDrawer.hidden) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Hero Specimen Board
     ------------------------------------------------------------------------ */
  const specimenBoard = document.getElementById('specimen-board');
  const specimenCoords = document.getElementById('specimen-coords');
  const matrixCells = Array.from(document.querySelectorAll('.matrix-cell'));
  const matrixCount = document.getElementById('matrix-count');

  if (specimenBoard && specimenCoords) {
    specimenBoard.addEventListener('pointermove', (event) => {
      const rect = specimenBoard.getBoundingClientRect();
      const x = Math.max(0, Math.round(event.clientX - rect.left));
      const y = Math.max(0, Math.round(event.clientY - rect.top));
      specimenCoords.textContent = `X: ${String(x).padStart(3, '0')} · Y: ${String(y).padStart(3, '0')}`;
    });
  }

  function updateMatrixCount() {
    if (!matrixCount) return;
    const activeCount = matrixCells.filter((cell) => cell.classList.contains('is-on')).length;
    matrixCount.textContent = `ACTIVE: ${activeCount}/${matrixCells.length}`;
  }

  matrixCells.forEach((cell) => {
    cell.setAttribute('aria-pressed', cell.classList.contains('is-on') ? 'true' : 'false');
    cell.addEventListener('click', () => {
      const nextState = !cell.classList.contains('is-on');
      cell.classList.toggle('is-on', nextState);
      cell.setAttribute('aria-pressed', String(nextState));
      updateMatrixCount();
    });
  });

  updateMatrixCount();

  /* ------------------------------------------------------------------------
     5. Subtle Scroll-Triggered Reveals (with Staggered Grid Cascades)
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const staggerContainers = [
    '.expertise-editorial-grid',
    '.about-pillars-grid',
    '.featured-projects-stack'
  ];

  staggerContainers.forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;
    const children = Array.from(container.querySelectorAll(':scope > .reveal'));
    children.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx * 70, 280)}ms`;
    });
  });

  function revealAllImmediately() {
    revealItems.forEach((el) => {
      el.style.transitionDelay = '0ms';
      el.classList.add('is-visible');
    });
  }

  if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    revealAllImmediately();
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            target.classList.add('is-visible');
            target.addEventListener(
              'transitionend',
              () => {
                target.style.transitionDelay = '0ms';
              },
              { once: true }
            );
            observer.unobserve(target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Unified Case Study & Experiment Detail Modal
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('project-modal');
  const modalDialog = document.getElementById('modal-dialog');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalIndex = document.getElementById('modal-index');
  const modalCategory = document.getElementById('modal-category');
  const modalStatusBanner = document.getElementById('modal-status-banner');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalIntentLabel = document.getElementById('modal-intent-label');
  const modalIntent = document.getElementById('modal-intent');
  const modalPillarsLabel = document.getElementById('modal-pillars-label');
  const modalPillars = document.getElementById('modal-pillars');
  const modalTags = document.getElementById('modal-tags');
  const modalLinksRow = document.getElementById('modal-links-row');
  const modalVisualPane = document.getElementById('modal-visual-pane');
  const modalPrevBtn = document.getElementById('modal-prev');
  const modalNextBtn = document.getElementById('modal-next');

  const featuredCards = Array.from(document.querySelectorAll('.featured-project-card'));
  const openProjectTriggers = Array.from(document.querySelectorAll('[data-open-project]'));
  const filterChips = Array.from(document.querySelectorAll('.filter-chip'));

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter || 'all';
      filterChips.forEach((btn) => {
        const isActive = btn === chip;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      featuredCards.forEach((card) => {
        const match =
          filter === 'all' ||
          (filter === 'live'
            ? Boolean(card.querySelector('.badge-live'))
            : card.dataset.category === filter);
        card.hidden = !match;
        if (match) card.classList.add('is-visible');
      });
    });
  });

  let currentProjectKey = null;
  let lastFocusedElement = null;

  function isSafeExternalUrl(rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function createActionLink(label, url, primary) {
    if (!isSafeExternalUrl(url)) return null;
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = primary ? 'btn btn-primary' : 'btn btn-secondary';

    const labelSpan = document.createElement('span');
    labelSpan.textContent = label;
    const arrowSpan = document.createElement('span');
    arrowSpan.className = 'btn-arrow';
    arrowSpan.setAttribute('aria-hidden', 'true');
    arrowSpan.textContent = '↗';

    a.append(labelSpan, document.createTextNode(' '), arrowSpan);
    return a;
  }

  function populateModal(projectKey) {
    const project = PROJECTS[projectKey];
    const sourceCard = document.querySelector(`[data-project="${projectKey}"]`);
    if (!project || !sourceCard) return;

    currentProjectKey = projectKey;
    modalIndex.textContent = project.index;
    modalCategory.textContent = project.category;
    modalStatusBanner.textContent = project.statusBanner;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalIntentLabel.textContent = project.intentLabel;
    modalIntent.textContent = project.intent;
    modalPillarsLabel.textContent = project.pillarsLabel;

    modalPillars.replaceChildren();
    project.pillars.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalPillars.appendChild(li);
    });

    modalTags.replaceChildren();
    project.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'modal-tag';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalLinksRow.replaceChildren();
    if (project.liveUrl) {
      const liveLink = createActionLink('Live Demo', project.liveUrl, true);
      if (liveLink) modalLinksRow.appendChild(liveLink);
    }
    if (project.githubUrl) {
      const repoLink = createActionLink('GitHub Repository', project.githubUrl, !project.liveUrl);
      if (repoLink) modalLinksRow.appendChild(repoLink);
    }

    modalVisualPane.replaceChildren();
    const svgPreview = sourceCard.querySelector('.featured-svg');
    if (svgPreview) {
      const clonedSvg = svgPreview.cloneNode(true);
      clonedSvg.removeAttribute('class');
      modalVisualPane.appendChild(clonedSvg);
    }

    const caption = document.createElement('div');
    caption.className = 'modal-visual-caption';
    caption.textContent = project.caption;
    modalVisualPane.appendChild(caption);
  }

  function openProjectModal(projectKey, triggerEl) {
    if (!modalBackdrop || !PROJECTS[projectKey]) return;
    lastFocusedElement = triggerEl || document.activeElement;
    populateModal(projectKey);
    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    currentProjectKey = null;
  }

  function cycleProjectModal(direction) {
    if (!currentProjectKey) return;
    const currentIndex = PROJECT_ORDER.indexOf(currentProjectKey);
    const nextIndex = (currentIndex + direction + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    populateModal(PROJECT_ORDER[nextIndex]);
  }

  openProjectTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.openProject, btn);
    });
  });

  featuredCards.forEach((card) => {
    const projectKey = card.dataset.project;
    const preview = card.querySelector('.featured-preview');
    const caseStudyBtn = card.querySelector('[data-open-project]');
    if (preview) {
      preview.addEventListener('click', () => {
        openProjectModal(projectKey, caseStudyBtn || preview);
      });
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', () => cycleProjectModal(-1));
  }

  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => cycleProjectModal(1));
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modalBackdrop && !modalBackdrop.hidden) {
        closeProjectModal();
      } else if (mobileDrawer && !mobileDrawer.hidden) {
        setMobileMenuOpen(false);
        menuToggle?.focus();
      }
      return;
    }

    if (event.key === 'Tab' && modalBackdrop && !modalBackdrop.hidden && modalDialog) {
      const focusable = Array.from(
        modalDialog.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     7. Contact Copy Helper
     ------------------------------------------------------------------------ */
  const copyButtons = Array.from(document.querySelectorAll('.copy-btn'));
  const toastEl = document.getElementById('toast');
  let toastTimeout = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.dataset.copy;
      if (!textToCopy) return;

      const originalLabel = btn.dataset.originalLabel || btn.textContent.trim();
      btn.dataset.originalLabel = originalLabel;

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`Copied "${textToCopy}"`);
        btn.textContent = 'Copied ✓';
        btn.classList.add('is-copied');
        window.setTimeout(() => {
          btn.textContent = originalLabel;
          btn.classList.remove('is-copied');
        }, 1800);
      } catch {
        showToast(`Email: ${textToCopy}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Scroll Progress Bar & Floating Back-to-Top Button
     ------------------------------------------------------------------------ */
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const floatingTopBtn = document.getElementById('floating-top-btn');
  let scrollRafPending = false;

  function updateScrollChrome() {
    scrollRafPending = false;
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (floatingTopBtn) {
      const shouldShow = window.scrollY > 420;
      if (shouldShow) {
        floatingTopBtn.hidden = false;
        requestAnimationFrame(() => floatingTopBtn.classList.add('is-visible'));
      } else {
        floatingTopBtn.classList.remove('is-visible');
        floatingTopBtn.hidden = true;
      }
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollRafPending) {
        scrollRafPending = true;
        requestAnimationFrame(updateScrollChrome);
      }
    },
    { passive: true }
  );

  if (floatingTopBtn) {
    floatingTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Custom Neo-Brutalist Cursor (Desktop Fine Pointer Only)
     ------------------------------------------------------------------------ */
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (hasFinePointer && !prefersReducedMotion.matches) {
    const cursorEl = document.createElement('div');
    cursorEl.className = 'custom-cursor';
    cursorEl.setAttribute('aria-hidden', 'true');
    const cursorBox = document.createElement('span');
    cursorBox.className = 'custom-cursor-box';
    const cursorDot = document.createElement('span');
    cursorDot.className = 'custom-cursor-dot';
    cursorEl.append(cursorBox, cursorDot);
    document.body.appendChild(cursorEl);
    document.body.classList.add('has-custom-cursor');
    const interactiveSelector = 'a, button, .matrix-cell, .featured-project-card';

    document.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType !== 'mouse') return;
        const x = `${event.clientX}px`;
        const y = `${event.clientY}px`;
        cursorBox.style.left = x;
        cursorBox.style.top = y;
        cursorDot.style.left = x;
        cursorDot.style.top = y;
        cursorEl.classList.add('is-active');

        const isInteractive = Boolean(event.target && event.target.closest(interactiveSelector));
        cursorEl.classList.toggle('is-hovering', isInteractive);
      },
      { passive: true }
    );

    document.addEventListener('pointerdown', () => cursorEl.classList.add('is-pressed'));
    document.addEventListener('pointerup', () => cursorEl.classList.remove('is-pressed'));
    document.addEventListener('mouseleave', () => cursorEl.classList.remove('is-active'));
  }

  /* ------------------------------------------------------------------------
     10. Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const footerYearEl = document.getElementById('footer-year');
  if (footerYearEl) {
    const currentYear = new Date().getFullYear();
    if (currentYear >= 2026) {
      footerYearEl.textContent = String(currentYear);
    }
  }

  /* ------------------------------------------------------------------------
     Initial Setup on Load
     ------------------------------------------------------------------------ */
  function syncActiveNavIndicator() {
    const activeLink = navLinks.find((l) => l.dataset.section === activeSectionId) || navLinks[0];
    if (activeLink) positionNavIndicator(activeLink);
  }

  window.addEventListener('DOMContentLoaded', () => {
    updateActiveSectionFromScroll();
    updateScrollChrome();
    requestAnimationFrame(syncActiveNavIndicator);
  });

  window.addEventListener('load', syncActiveNavIndicator);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncActiveNavIndicator);
  }
})();
