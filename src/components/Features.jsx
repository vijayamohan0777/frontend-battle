import { useRef, useEffect, useCallback } from 'react';
import cogIcon from '../assets/svgs/cog-8-tooth.svg';
import chartPie from '../assets/svgs/chart-pie.svg';
import arrowTrending from '../assets/svgs/arrow-trending-up.svg';
import arrowPath from '../assets/svgs/arrow-path.svg';
import linkIcon from '../assets/svgs/link.svg';
import searchIcon from '../assets/svgs/search.svg';
import chevronDown from '../assets/svgs/chevron-down.svg';

const FEATURES = [
  {
    id: 0,
    icon: cogIcon,
    title: 'Intelligent Pipeline Builder',
    desc: 'Visually construct multi-stage data pipelines using drag-and-drop nodes. NexusAI auto-routes failures and retries using exponential backoff — zero manual intervention.',
  },
  {
    id: 1,
    icon: arrowTrending,
    title: 'Real-Time Analytics Engine',
    desc: 'Stream billions of events per second through our distributed analytics core. Sub-10ms query latency with live dashboard refresh — no stale snapshots.',
  },
  {
    id: 2,
    icon: chartPie,
    title: 'ML Model Deployment',
    desc: 'Deploy custom or foundation models with one-click versioning, A/B testing, and canary rollouts. Automatic GPU scaling handles traffic spikes without manual tuning.',
  },
  {
    id: 3,
    icon: arrowPath,
    title: 'Adaptive Orchestration',
    desc: 'Self-healing workflows that detect anomalies, reroute jobs, and notify stakeholders — all before you\'ve opened your laptop.',
  },
  {
    id: 4,
    icon: linkIcon,
    title: 'Universal Connectors',
    desc: 'Connect 400+ data sources with pre-built, certified connectors. REST, GraphQL, Kafka, JDBC — configure in minutes with no-code mapping.',
  },
  {
    id: 5,
    icon: searchIcon,
    title: 'AI-Powered Search & Discovery',
    desc: 'Semantic search across your entire data estate. Find pipelines, datasets, and insights using plain language — powered by our fine-tuned retrieval model.',
  },
];

const SVG_FILTER = { filter: 'invert(80%) sepia(80%) saturate(400%) hue-rotate(5deg)' };

export default function Features() {
  const activeIndexRef = useRef(null);
  const bentoRefs      = useRef([]);
  const accordionRefs  = useRef([]);
  const isMobileRef    = useRef(false);

  // ── Bento card activation ──────────────────────────────────────
  const activateBento = useCallback((index) => {
    bentoRefs.current.forEach((el, i) => {
      if (!el) return;
      el.classList.toggle('active', i === index);
      el.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    activeIndexRef.current = index;
  }, []);

  // ── Accordion item activation ──────────────────────────────────
  const activateAccordion = useCallback((index) => {
    accordionRefs.current.forEach((el, i) => {
      if (!el) return;
      const isOpen = i === index && activeIndexRef.current !== i;
      el.classList.toggle('active', isOpen);
    });
    activeIndexRef.current = activeIndexRef.current === index ? null : index;
  }, []);

  // ── Context transfer on resize ─────────────────────────────────
  useEffect(() => {
    const MQ = window.matchMedia('(max-width: 900px)');

    function onBreakpointChange(e) {
      const wasDesktop = !isMobileRef.current;
      const nowMobile  = e.matches;
      isMobileRef.current = nowMobile;

      const carried = activeIndexRef.current;

      if (wasDesktop && nowMobile && carried !== null) {
        // Transfer desktop hover index → accordion
        activeIndexRef.current = null; // reset so toggle opens it
        activateAccordion(carried);
      }
    }

    isMobileRef.current = MQ.matches;
    MQ.addEventListener('change', onBreakpointChange);
    return () => MQ.removeEventListener('change', onBreakpointChange);
  }, [activateAccordion]);

  // ── Mouse-move glow for bento cards ───────────────────────────
  function onMouseMove(e, el) {
    const rect = el.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width * 100).toFixed(1) + '%';
    const my = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1) + '%';
    el.style.setProperty('--mx', mx);
    el.style.setProperty('--my', my);
  }

  return (
    <section id="features" className="features-section" aria-labelledby="features-heading">
      <header className="section__header" style={{ maxWidth: 1200, margin: '0 auto 3rem', textAlign: 'center' }}>
        <p className="section__eyebrow">Core Features</p>
        <h2 className="section__title" id="features-heading">Built for the Data-Intensive Era</h2>
        <p className="section__desc">
          Every feature is purpose-engineered for throughput, reliability, and developer velocity.
        </p>
      </header>

      {/* ── DESKTOP: Bento Grid ── */}
      <div
        className="bento-grid"
        role="grid"
        aria-label="Platform features"
        aria-multiselectable="false"
      >
        {FEATURES.map((f, i) => (
          <div
            key={f.id}
            className="bento-card"
            role="gridcell"
            tabIndex={0}
            aria-selected="false"
            ref={el => bentoRefs.current[i] = el}
            onClick={() => activateBento(i)}
            onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && activateBento(i)}
            onMouseEnter={() => activateBento(i)}
            onMouseLeave={() => activateBento(null)}
            onMouseMove={e => onMouseMove(e, bentoRefs.current[i])}
          >
            <div className="bento-card__icon">
              <img src={f.icon} alt="" aria-hidden="true" style={SVG_FILTER} />
            </div>
            <h3 className="bento-card__title">{f.title}</h3>
            <p className="bento-card__desc">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* ── MOBILE: Accordion ── */}
      <div
        className="accordion"
        role="list"
        aria-label="Platform features"
      >
        {FEATURES.map((f, i) => (
          <div
            key={f.id}
            className="accordion-item"
            role="listitem"
            ref={el => accordionRefs.current[i] = el}
          >
            <button
              className="accordion-trigger"
              aria-expanded="false"
              aria-controls={`accordion-body-${f.id}`}
              id={`accordion-trigger-${f.id}`}
              onClick={() => {
                activateAccordion(i);
                // Sync aria-expanded
                accordionRefs.current.forEach((el, j) => {
                  const btn = el?.querySelector('.accordion-trigger');
                  if (btn) btn.setAttribute('aria-expanded', el.classList.contains('active') ? 'true' : 'false');
                });
              }}
            >
              <div className="accordion-trigger__icon">
                <img src={f.icon} alt="" aria-hidden="true" style={SVG_FILTER} />
              </div>
              <div className="accordion-trigger__text">
                <span className="accordion-trigger__title">{f.title}</span>
              </div>
              <img
                src={chevronDown}
                alt=""
                className="accordion-trigger__arrow"
                aria-hidden="true"
              />
            </button>

            <div
              className="accordion-body"
              id={`accordion-body-${f.id}`}
              role="region"
              aria-labelledby={`accordion-trigger-${f.id}`}
            >
              <div className="accordion-body__inner">
                <div className="accordion-body__content">{f.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
