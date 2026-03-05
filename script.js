/* ═══════════════════════════════════════════
   VAULT STUDIO — script.js
═══════════════════════════════════════════ */

/* ── SERVICE DATA ─────────────────────────────────────── */
const SERVICE_DATA = {
  cloud: {
    eyebrow: 'Service 01',
    title: 'Cloud Infrastructure',
    desc: 'We architect cloud environments that are fast, secure, and cost-sane. From AWS to multi-cloud to on-prem hybrid — we\'ve migrated hundreds of workloads and know exactly where things go wrong.',
    roadmap: [
      { step: 'Discovery & Audit',   sub: 'Current stack review, cost analysis, bottleneck mapping.',            status: 'done' },
      { step: 'Architecture Design', sub: 'Proposed topology, IaC blueprints, migration strategy sign-off.',     status: 'done' },
      { step: 'Staging Migration',   sub: 'Lift non-critical workloads first. Smoke test every service.',        status: 'active' },
      { step: 'Production Cutover',  sub: 'Blue-green deploy with instant rollback capability.',                 status: 'upcoming' },
      { step: 'Hardening & Handoff', sub: 'Runbooks, monitoring dashboards, team training sessions.',            status: 'upcoming' },
    ],
    stack: ['AWS', 'GCP', 'Terraform', 'Pulumi', 'Kubernetes', 'Helm', 'Cloudflare', 'Prometheus'],
    stats: [
      { val: '40%',  lbl: 'Avg cost reduction' },
      { val: '99.9%', lbl: 'Uptime SLA' },
      { val: '3×',   lbl: 'Deploy frequency' },
    ],
  },
  ai: {
    eyebrow: 'Service 02',
    title: 'AI & Machine Learning',
    desc: 'We build AI products that actually ship — not Jupyter notebooks that live in a Slack thread. From data pipelines to model deployment to real-time inference at scale.',
    roadmap: [
      { step: 'Problem Framing',   sub: 'Define the ML objective, success metrics, and data availability.',      status: 'done' },
      { step: 'Data Pipeline',     sub: 'ETL design, feature engineering, labelling workflows.',                  status: 'done' },
      { step: 'Model Training',    sub: 'Experimentation, hyperparameter tuning, evaluation suite.',              status: 'active' },
      { step: 'Serving Layer',     sub: 'REST/gRPC inference API, batching, autoscaling, latency targets.',      status: 'upcoming' },
      { step: 'Monitoring & Drift',sub: 'Production observability, drift detection, scheduled retraining.',      status: 'upcoming' },
    ],
    stack: ['Python', 'PyTorch', 'HuggingFace', 'MLflow', 'Ray', 'FastAPI', 'Kafka', 'Snowflake'],
    stats: [
      { val: '2M+',  lbl: 'Daily inferences' },
      { val: '40ms', lbl: 'P95 latency' },
      { val: '94%',  lbl: 'Avg model accuracy' },
    ],
  },
  security: {
    eyebrow: 'Service 03',
    title: 'Cybersecurity',
    desc: 'Security isn\'t a checkbox. We design zero-trust environments, run penetration testing, and build the kind of posture that makes your compliance team sleep at night.',
    roadmap: [
      { step: 'Threat Modeling',     sub: 'STRIDE analysis, attack surface mapping, risk prioritisation.',        status: 'done' },
      { step: 'Penetration Testing', sub: 'Internal + external red team exercises, full findings report.',        status: 'done' },
      { step: 'Zero-Trust Rollout',  sub: 'Identity-aware proxy, mTLS, least-privilege IAM policies.',            status: 'active' },
      { step: 'Compliance Audit',    sub: 'SOC 2, ISO 27001, GDPR gap analysis and remediation.',                 status: 'upcoming' },
      { step: 'SOC & Response',      sub: '24/7 monitoring, incident playbooks, tabletop exercises.',             status: 'upcoming' },
    ],
    stack: ['Vault', 'Falco', 'Snyk', 'CrowdStrike', 'Cloudflare WAF', 'OPA', 'SIEM', 'Teleport'],
    stats: [
      { val: '0',    lbl: 'Critical breaches' },
      { val: '<15m', lbl: 'Mean time to detect' },
      { val: 'SOC2', lbl: 'Type II certified' },
    ],
  },
  data: {
    eyebrow: 'Service 04',
    title: 'Data Engineering',
    desc: 'We turn scattered data into reliable pipelines and dashboards teams actually trust. Petabyte-scale or early-stage startup — the fundamentals are the same.',
    roadmap: [
      { step: 'Data Audit',        sub: 'Source inventory, schema profiling, quality scoring.',                   status: 'done' },
      { step: 'Warehouse Design',  sub: 'Medallion architecture, partitioning strategy, cost modelling.',         status: 'done' },
      { step: 'Pipeline Build',    sub: 'ELT with dbt + Airflow, streaming via Kafka/Flink.',                     status: 'active' },
      { step: 'BI Layer',          sub: 'Semantic layer, dashboard templates, self-serve access.',                status: 'upcoming' },
      { step: 'Observability',     sub: 'Data contracts, freshness SLAs, anomaly alerting.',                      status: 'upcoming' },
    ],
    stack: ['dbt', 'Airflow', 'Snowflake', 'BigQuery', 'Kafka', 'Flink', 'Spark', 'Metabase'],
    stats: [
      { val: 'PB+',  lbl: 'Data processed' },
      { val: '99%',  lbl: 'Pipeline uptime' },
      { val: '10×',  lbl: 'Query speed gains' },
    ],
  },
  devops: {
    eyebrow: 'Service 05',
    title: 'DevOps & CI/CD',
    desc: 'We set up the infrastructure and culture that lets teams ship confidently, often, and without drama. GitOps, IaC, Kubernetes — battle-tested patterns, no vendor lock-in.',
    roadmap: [
      { step: 'Current State Review', sub: 'DORA metrics baseline, pipeline audit, incident review.',             status: 'done' },
      { step: 'CI Pipeline',          sub: 'Fast, reproducible builds. Lint, test, security scan in < 5 min.',   status: 'done' },
      { step: 'CD & GitOps',          sub: 'ArgoCD / Flux setup, environment promotion, drift detection.',        status: 'active' },
      { step: 'Observability Stack',  sub: 'Metrics, traces, logs. Runbooks and alert routing.',                  status: 'upcoming' },
      { step: 'Culture & Docs',       sub: 'Team onboarding, on-call rotation design, postmortem process.',       status: 'upcoming' },
    ],
    stack: ['GitHub Actions', 'ArgoCD', 'Kubernetes', 'Helm', 'Terraform', 'Grafana', 'OpenTelemetry', 'PagerDuty'],
    stats: [
      { val: '10×',  lbl: 'Deploy frequency' },
      { val: '<5m',  lbl: 'CI pipeline time' },
      { val: '30%',  lbl: 'MTTR reduction' },
    ],
  },
  analytics: {
    eyebrow: 'Service 06',
    title: 'Analytics Platform',
    desc: 'We build the metrics layer between raw data and business decisions. Real-time dashboards, predictive models, and the data literacy coaching to make them stick.',
    roadmap: [
      { step: 'KPI Workshop',       sub: 'North Star metric, OKR alignment, data-to-decision mapping.',           status: 'done' },
      { step: 'Semantic Layer',     sub: 'Unified metric definitions, consistent calculations across tools.',     status: 'done' },
      { step: 'Dashboard Build',    sub: 'Executive overview + operational dashboards. Mobile-friendly.',          status: 'active' },
      { step: 'Predictive Models',  sub: 'Churn, LTV, demand forecasting — embedded into dashboards.',            status: 'upcoming' },
      { step: 'Self-Serve Training',sub: 'Team workshops on querying, building views, and data literacy.',        status: 'upcoming' },
    ],
    stack: ['Looker', 'Metabase', 'Redshift', 'dbt', 'Python', 'Statsig', 'Amplitude', 'Hex'],
    stats: [
      { val: '<2s',  lbl: 'Dashboard load time' },
      { val: '85%',  lbl: 'Self-serve adoption' },
      { val: '3×',   lbl: 'Decisions per sprint' },
    ],
  },
};

/* ── CUSTOM CURSOR ────────────────────────────────────── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});
(function animCursor() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  cursorFollower.style.left = fx + 'px';
  cursorFollower.style.top  = fy + 'px';
  requestAnimationFrame(animCursor);
})();

/* ── THEME ────────────────────────────────────────────── */
const html       = document.documentElement;
const themeBtn   = document.getElementById('themeBtn');
const themeLabel = document.getElementById('themeLabel');

function applyTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('vault-theme', t);
  themeLabel.textContent = t === 'dark' ? 'Light' : 'Dark';
}
applyTheme(localStorage.getItem('vault-theme') || 'light');
themeBtn.addEventListener('click', () =>
  applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')
);

/* ── HEADER SCROLL ────────────────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () =>
  header.classList.toggle('scrolled', window.scrollY > 40), { passive: true }
);

/* ── MOBILE OVERLAY ───────────────────────────────────── */
const menuBtn       = document.getElementById('menuBtn');
const mobileOverlay = document.getElementById('mobileOverlay');
const overlayClose  = document.getElementById('overlayClose');
menuBtn.addEventListener('click', () => mobileOverlay.classList.add('open'));
overlayClose.addEventListener('click', () => mobileOverlay.classList.remove('open'));
document.querySelectorAll('.overlay-link').forEach(l =>
  l.addEventListener('click', () => mobileOverlay.classList.remove('open'))
);

/* ── SCROLL REVEAL ────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); } });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
revealEls.forEach(el => revObs.observe(el));

/* ── AUTO-REVEAL sections ─────────────────────────────── */
document.querySelectorAll([
  '#about .section-num', '#about .section-heading', '#about .body-text',
  '#about .about-pills', '#about .pill-btn',
  '#services .section-num', '#services .section-heading',
  '.service-row',
  '#testimonials .section-num', '#testimonials .section-heading', '.tcard',
  '#contact .section-num', '#contact .section-heading',
  '#contact .body-text', '.contact-line', '.contact-form',
  '.footer-brand', '.footer-col',
].join(',')).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = ((i % 5) * 0.08) + 's';
  revObs.observe(el);
});

/* ── WELCOME POPUP ────────────────────────────────────── */
const popupBackdrop = document.getElementById('popupBackdrop');
const popupClose    = document.getElementById('popupClose');
const popupDismiss  = document.getElementById('popupDismiss');
const popupCta      = document.getElementById('popupCta');

function closePopup() {
  popupBackdrop.classList.remove('show');
  sessionStorage.setItem('vault-popup-seen', '1');
}

if (!sessionStorage.getItem('vault-popup-seen')) {
  setTimeout(() => popupBackdrop.classList.add('show'), 1800);
}

popupClose.addEventListener('click', closePopup);
popupDismiss.addEventListener('click', closePopup);
popupCta.addEventListener('click', closePopup);
popupBackdrop.addEventListener('click', e => { if (e.target === popupBackdrop) closePopup(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

/* ── SERVICE WIDGET ───────────────────────────────────── */
const swBackdrop = document.getElementById('swBackdrop');
const swPanel    = document.getElementById('swPanel');
const swClose    = document.getElementById('swClose');

function openServiceWidget(key) {
  const d = SERVICE_DATA[key];
  if (!d) return;

  document.getElementById('swEyebrow').textContent = d.eyebrow;
  document.getElementById('swTitle').textContent   = d.title;
  document.getElementById('swDesc').textContent    = d.desc;

  // Roadmap
  const roadmapEl = document.getElementById('swRoadmap');
  roadmapEl.innerHTML = d.roadmap.map((r, i) => `
    <li>
      <div class="rm-dot ${r.status === 'done' ? 'done' : ''}">${i + 1}</div>
      <div class="rm-content">
        <div class="rm-step">
          ${r.step}
          <span class="rm-badge ${r.status}">${r.status === 'done' ? 'Done' : r.status === 'active' ? 'In Progress' : 'Upcoming'}</span>
        </div>
        <div class="rm-sub">${r.sub}</div>
      </div>
    </li>
  `).join('');

  // Stack
  document.getElementById('swStack').innerHTML =
    d.stack.map(s => `<span class="sw-chip">${s}</span>`).join('');

  // Stats
  document.getElementById('swStats').innerHTML =
    d.stats.map(s => `
      <div class="sw-stat">
        <div class="sw-stat-val">${s.val}</div>
        <div class="sw-stat-lbl">${s.lbl}</div>
      </div>
    `).join('');

  // Reset scroll
  swPanel.querySelector('.sw-scroll').scrollTop = 0;

  swBackdrop.classList.add('show');
  swPanel.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeServiceWidget() {
  swBackdrop.classList.remove('show');
  swPanel.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.service-arrow').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const row = btn.closest('.service-row');
    openServiceWidget(row.dataset.service);
  });
});

swClose.addEventListener('click', closeServiceWidget);
swBackdrop.addEventListener('click', closeServiceWidget);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeServiceWidget(); });

// Also allow keyboard on service rows
document.querySelectorAll('.service-row').forEach(row => {
  row.addEventListener('keydown', e => {
    if (e.key === 'Enter') openServiceWidget(row.dataset.service);
  });
});

/* ── TESTIMONIALS SLIDER ──────────────────────────────── */
const track  = document.getElementById('testimonialsTrack');
const tPrev  = document.getElementById('tPrev');
const tNext  = document.getElementById('tNext');
const tDots  = document.getElementById('tDots');
const cards  = track.querySelectorAll('.tcard');
let current  = 0;

cards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 't-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goTo(i));
  tDots.appendChild(dot);
});

function goTo(index) {
  current = Math.max(0, Math.min(index, cards.length - 1));
  const off = cards[current].offsetLeft - track.offsetLeft;
  track.scrollTo({ left: off, behavior: 'smooth' });
  document.querySelectorAll('.t-dot').forEach((d, i) =>
    d.classList.toggle('active', i === current)
  );
}

tPrev.addEventListener('click', () => goTo(current - 1));
tNext.addEventListener('click', () => goTo(current + 1));
track.addEventListener('scroll', () => {
  const idx = Math.round(track.scrollLeft / (cards[0].offsetWidth + 24));
  if (idx !== current) {
    current = idx;
    document.querySelectorAll('.t-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }
}, { passive: true });

/* ── CONTACT FORM ─────────────────────────────────────── */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('.submit-btn');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('formMsg').classList.add('show');
    btn.innerHTML = `Send it over <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9h12M9 3l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    btn.disabled = false;
    e.target.reset();
    setTimeout(() => document.getElementById('formMsg').classList.remove('show'), 5000);
  }, 1400);
});

/* ── NEWSLETTER FORM ──────────────────────────────────── */
document.getElementById('nlForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
  setTimeout(() => {
    document.getElementById('nlMsg').classList.add('show');
    btn.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
    e.target.reset();
  }, 1000);
});

/* ── SMOOTH SCROLL ────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── BACK TO TOP ──────────────────────────────────────── */
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () =>
  backTop.classList.toggle('show', window.scrollY > 600), { passive: true }
);
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));