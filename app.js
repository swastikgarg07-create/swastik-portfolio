(() => {
  'use strict';

  const PROJECT_DETAILS = {
    'cadence-rag': {
      eyebrow: 'Cadence · style_ml.py',
      title: 'Hybrid Style-RAG & Speaker Classifier',
      stack: 'Python · Scikit-learn · TF-IDF (Word 1,2 + char_wb 3,5) · LogisticRegression',
      bullets: [
        'Combines <strong>Word (1,2)</strong> and <strong>Character char_wb (3,5)</strong> <code>TfidfVectorizer</code> cosine similarity with a <strong>9-D numeric cadence vector</strong> (normalized word length, lowercase rate, exclamation/question/comma density, word length, digit ratio, contractions, uppercase ratio).',
        'Trains a balanced <code>LogisticRegression(max_iter=500)</code> speaker classifier to distinguish and replicate individual communication cadence cleanly.'
      ],
      links: [
        {
          label: 'View on GitHub',
          href: 'https://github.com/swastikgarg07-create/cadence-app',
          primary: true
        },
        {
          label: 'Open Live Demo',
          href: 'https://ubiquitous-torte-fda4a4.netlify.app/',
          primary: false
        }
      ]
    },
    'cadence-pytorch': {
      eyebrow: 'Cadence · pytorch_model.py',
      title: 'Contrastive PyTorch Encoder (StyleEncoderNet)',
      stack: 'Python · PyTorch · blake2b Hashing · AdamW · CosineEmbeddingLoss',
      bullets: [
        '<code>StyleEncoderNet</code> fuses the 9-D numeric cadence vector with 128-D <code>blake2b</code> hashed character trigrams (<strong>137-D input</strong>) through <code>Linear(137,96) &rarr; LayerNorm &rarr; GELU &rarr; Dropout(0.15) &rarr; Linear(96,32)</code> with L2 normalization.',
        'Trained contrastively for <strong>35 epochs</strong> via <code>AdamW</code> and <code>CosineEmbeddingLoss(margin=0.25)</code> on same-speaker (<code>+1.0</code>) versus cross-speaker (<code>-1.0</code>) turn pairs.'
      ],
      links: [
        {
          label: 'View on GitHub',
          href: 'https://github.com/swastikgarg07-create/cadence-app',
          primary: true
        },
        {
          label: 'Open Live Demo',
          href: 'https://ubiquitous-torte-fda4a4.netlify.app/',
          primary: false
        }
      ]
    },
    'cadence-pii': {
      eyebrow: 'Cadence · pii.py & eval_benchmark.py',
      title: 'Zero-Retention PII & Held-Out Eval',
      stack: 'FastAPI · RAM-Only SESSIONS · Gemini Screenshot Parser · 70/30 Split',
      bullets: [
        'Masks emails, phone numbers, URLs, <code>@handles</code>, numeric IDs, and custom <code>[PERSON]</code> names strictly in RAM (<code>SESSIONS</code> + <code>/api/wipe</code>); parses screenshots via Gemini, Instagram <code>message_1.json</code>, and email/chat logs.',
        'Validated on <strong>70/30 held-out splits</strong> plus <strong>~80% Hinglish chat test accuracy</strong> (~58 of 73 questions answered accurately, including unseen questions).'
      ],
      links: [
        {
          label: 'View on GitHub',
          href: 'https://github.com/swastikgarg07-create/cadence-app',
          primary: true
        },
        {
          label: 'Open Live Demo',
          href: 'https://ubiquitous-torte-fda4a4.netlify.app/',
          primary: false
        }
      ]
    },
    'sentinel-studio': {
      eyebrow: 'Sentinel · sklearn_models.py & pytorch_autoencoder.py',
      title: 'Multi-Tier Fraud & Anomaly Studio',
      stack: 'Python · PyTorch · Scikit-learn · FastAPI · INR (₹) Scale',
      bullets: [
        'Combines balanced <code>LogisticRegression</code>, normal-only <code>IsolationForest</code>, and a symmetric PyTorch <code>TransactionAutoencoder</code> (<code>MSELoss</code> + validation <code>p85</code> calibration) inside FastAPI.',
        'Built with native INR (&#8377;) formatting supporting high-value institutional transactions up to <strong>&#8377;1 Crore (50,00,000+)</strong>.'
      ],
      links: [
        {
          label: 'View on GitHub',
          href: 'https://github.com/swastikgarg07-create/sentinel-ml',
          primary: true
        }
      ]
    },
    'sentinel-csv': {
      eyebrow: 'Sentinel · csv_analyzer.py & data_pipeline.py',
      title: 'Auto-Detecting CSV Balance-Sheet Scanner',
      stack: 'Python · pandas · ColumnTransformer · TfidfVectorizer · FastAPI',
      bullets: [
        'Parses arbitrary bank and ledger <code>.csv</code> exports (<code>(&#8377;420.00)</code>, <code>$12,400</code>, timestamps, merchant descriptions) via <code>SimpleImputer</code>, <code>StandardScaler</code>, <code>OneHotEncoder</code>, and <code>TfidfVectorizer</code>.',
        'Surfaces plain-English deviation drivers (e.g. <code>Expense: 98,500.00 (median 8,175.00)</code>) and exports audited CSV scores (<code>ensemble_score</code>, <code>isoforest_score</code>, <code>pytorch_ae_score</code>, <code>pytorch_raw_mse</code>).'
      ],
      links: [
        {
          label: 'View on GitHub',
          href: 'https://github.com/swastikgarg07-create/sentinel-ml',
          primary: true
        }
      ]
    },
    'sentinel-eval': {
      eyebrow: 'Sentinel · evaluate.py & tests/run_csv_benchmark.py',
      title: 'Leak-Free 10-Domain CSV Benchmark',
      stack: 'Stratified Split · Zero Data Leakage · PR-AUC Sweep',
      bullets: [
        'Fits <code>ColumnTransformer</code> strictly on <code>X_train</code> after stratified splitting to guarantee zero data leakage, sweeping confusion matrices and PR-AUC live.',
        'Evaluated across <strong>10 multi-domain CSV suites</strong> (373 rows, 57 frauds): <strong>94.37% accuracy</strong> (352/373) at threshold <code>0.70</code>, and <strong>94.74% fraud recall</strong> (54/57 caught) with <strong>0.8904 average PR-AUC</strong> at <code>0.50</code>.'
      ],
      links: [
        {
          label: 'View on GitHub',
          href: 'https://github.com/swastikgarg07-create/sentinel-ml',
          primary: true
        }
      ]
    },
    'agent-muse': {
      eyebrow: 'Dedicated UI Architect · frontend-designer',
      title: 'Muse — Minimalist Interface & Motion Architect',
      stack: 'HTML · CSS · Vanilla JS · Apple-Grade Design System · 1440×900 Verified',
      bullets: [
        'Swastik’s dedicated Frontend &amp; UI Architect subagent equipped with file write/edit and headless browser verification tools.',
        'Calibrated directly from Apple visual screenshots and screen-recording motion references to build pure <code>#ffffff</code> / <code>#f5f5f7</code> / <code>#000000</code> surfaces, frosted <code>52px</code> sticky headers, <code>24px</code> bento carousels, hairline data tables, and zero-overflow responsive layouts.',
        'Enforces typography hierarchy, WCAG contrast, keyboard-accessible frosted modals, and visual screenshot inspection before completion.'
      ],
      links: [
        {
          label: 'GitHub Profile',
          href: 'https://github.com/swastikgarg07-create',
          primary: true
        }
      ]
    },
    'agent-swarm': {
      eyebrow: 'Parallel Engineering Swarm · 5 Specialist Roles',
      title: 'Swarm Workers (critic · designer · packager · publisher · verifier)',
      stack: 'Sentinel ML · Parallel Audit · Ivory Pearl UI · Render / Docker',
      bullets: [
        'Coordinated parallel team deployed on <strong>Sentinel ML</strong> so contrast audits, UI refactoring, deployment packaging, and verification run concurrently without bottlenecks.',
        '<code>critic</code> audits contrast and UX edge cases; <code>designer</code> refactors the Ivory Pearl UI; <code>packager</code> prepares Render/Docker configs; <code>publisher</code> and <code>verifier</code> execute end-to-end validation.'
      ],
      links: [
        {
          label: 'View Sentinel ML',
          href: 'https://github.com/swastikgarg07-create/sentinel-ml',
          primary: true
        }
      ]
    },
    'agent-browser': {
      eyebrow: 'Headless QA · browser',
      title: 'Browser Inspector',
      stack: 'Headless Chromium / Edge · 1440×900 Viewport · CDP Telemetry',
      bullets: [
        'Automated headless browser QA agent verifying exact <code>1440×900</code> layout geometry, zero horizontal overflow (<code>scrollWidth &le; innerWidth</code>), and responsive breakpoints.',
        'Tests interactive DOM flows (bento carousel navigation, frosted <code>+</code> modal open/close cycles), checks <code>0</code> console/runtime errors, and validates live <code>200 OK</code> route responses.'
      ],
      links: []
    },
    'agent-resume': {
      eyebrow: 'Document Sync · resume-editor',
      title: 'Resume Specialist',
      stack: 'Single-Page A4 PDF · Metric Sync · Credential Verification',
      bullets: [
        'Isolated document agent keeping Swastik’s single-page A4 PDF resume synchronized with verified <strong>Sentinel</strong> &amp; <strong>Cadence</strong> benchmarks.',
        'Ensures exact consistency across GitHub repository URLs, Live Demo links, Chitkara University CGPA, and all <strong>Anthropic</strong> + <strong>IBM</strong> certifications.'
      ],
      links: [
        {
          label: 'Open LinkedIn',
          href: 'https://www.linkedin.com/in/swastik-garg-439531285/',
          primary: false
        }
      ]
    },
    contact: {
      eyebrow: 'Swastik Garg · Delhi, India 110017',
      title: 'Get in touch',
      stack: 'Open to hybrid / relocation · Junior AI Engineer roles',
      bullets: [
        '<strong>Email:</strong> <a href="mailto:swastikgarg07@gmail.com">swastikgarg07@gmail.com</a>',
        '<strong>Phone:</strong> 7876673020',
        '<strong>GitHub:</strong> <a href="https://github.com/swastikgarg07-create" target="_blank" rel="noopener noreferrer">github.com/swastikgarg07-create</a>',
        '<strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/swastik-garg-439531285/" target="_blank" rel="noopener noreferrer">linkedin.com/in/swastik-garg-439531285</a>',
        '<strong>Education:</strong> B.E. in Computer Science Engineering, Chitkara University, Rajpura (Apr 2022 – Aug 2026) · CGPA: 7.1 / 10'
      ],
      links: [
        {
          label: 'Email Swastik',
          href: 'mailto:swastikgarg07@gmail.com',
          primary: true
        },
        {
          label: 'GitHub Profile',
          href: 'https://github.com/swastikgarg07-create',
          primary: false
        },
        {
          label: 'Open LinkedIn',
          href: 'https://www.linkedin.com/in/swastik-garg-439531285/',
          primary: false
        }
      ],
      copyEmail: 'swastikgarg07@gmail.com'
    }
  };

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Horizontal Bento Carousel
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');

  const updateCarouselButtons = () => {
    if (!track || !prevBtn || !nextBtn) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = track.scrollLeft >= maxScroll - 4;
  };

  const scrollByCard = (direction) => {
    if (!track) return;
    const card = track.querySelector('.bento-card');
    const step = card ? card.getBoundingClientRect().width + 24 : 392;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  if (track && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => scrollByCard(-1));
    nextBtn.addEventListener('click', () => scrollByCard(1));
    track.addEventListener('scroll', updateCarouselButtons, { passive: true });
    window.addEventListener('resize', updateCarouselButtons);
    updateCarouselButtons();
  }

  // Modal System
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalClose');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalStack = document.getElementById('modalStack');
  const modalBody = document.getElementById('modalBody');
  const modalActions = document.getElementById('modalActions');
  let lastTrigger = null;
  let openRafId = null;
  let closeTimerId = null;

  const openModal = (key, triggerEl) => {
    const data = PROJECT_DETAILS[key];
    if (!data || !backdrop) return;

    if (openRafId) cancelAnimationFrame(openRafId);
    if (closeTimerId) clearTimeout(closeTimerId);

    lastTrigger = triggerEl || document.activeElement;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalStack.textContent = data.stack;

    const listItems = data.bullets.map((item) => `<li>${item}</li>`).join('');
    modalBody.innerHTML = `<ul>${listItems}</ul>`;

    modalActions.innerHTML = '';
    data.links.forEach((link) => {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.label;
      a.className = `btn btn--pill ${link.primary ? 'btn--primary' : 'btn--outline'}`;
      if (link.href.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      modalActions.appendChild(a);
    });

    if (data.copyEmail) {
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn--pill btn--outline';
      copyBtn.textContent = 'Copy Email';
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(data.copyEmail).then(() => {
            copyBtn.textContent = 'Copied';
            setTimeout(() => {
              copyBtn.textContent = 'Copy Email';
            }, 1800);
          });
        }
      });
      modalActions.appendChild(copyBtn);
    }

    backdrop.hidden = false;
    backdrop.setAttribute('aria-hidden', 'false');
    openRafId = requestAnimationFrame(() => {
      openRafId = null;
      backdrop.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    if (!backdrop || backdrop.hidden) return;
    if (openRafId) {
      cancelAnimationFrame(openRafId);
      openRafId = null;
    }
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    closeTimerId = setTimeout(() => {
      closeTimerId = null;
      if (!backdrop.classList.contains('is-open')) {
        backdrop.hidden = true;
      }
    }, 280);

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal, btn));
  });

  document.querySelectorAll('[data-open-contact]').forEach((btn) => {
    btn.addEventListener('click', () => openModal('contact', btn));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop && !backdrop.hidden) {
      closeModal();
    }
  });
})();
