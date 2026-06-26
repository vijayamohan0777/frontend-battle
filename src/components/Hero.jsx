import arrowTrending from '../assets/svgs/arrow-trending-up.svg';
import chartPie from '../assets/svgs/chart-pie.svg';
import cogIcon from '../assets/svgs/cog-8-tooth.svg';
import arrowPath from '../assets/svgs/arrow-path.svg';

const iconStyle = { filter: 'invert(80%) sepia(80%) saturate(400%) hue-rotate(5deg)' };

const PULSE_DATA = [
  { label: 'Throughput', value: '98%', width: '98%', color: '#FFC801' },
  { label: 'Accuracy',   value: '99%', width: '99%', color: '#FF9932' },
  { label: 'Uptime',     value: '100%',width: '100%',color: '#FFC801' },
];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid-lines" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__text">
          <p className="hero__eyebrow">Next-Gen AI Platform</p>

          <h1 className="hero__title" id="hero-heading">
            Automate Everything.<br />
            <em>Scale Intelligently.</em>
          </h1>

          <p className="hero__subtitle">
            NexusAI transforms raw data into decisive action — automating complex
            workflows, surfacing real-time insights, and scaling with zero
            engineering overhead.
          </p>

          <div className="hero__actions">
            <a href="#pricing" className="btn-primary">
              Start for Free
              <img src={arrowTrending} alt="" aria-hidden="true" width="18" height="18" style={iconStyle} />
            </a>
            <a href="#features" className="btn-secondary">
              Explore Features
              <img src={arrowPath} alt="" aria-hidden="true" width="18" height="18" style={iconStyle} />
            </a>
          </div>

          <div className="hero__stats" role="list">
            {[
              { value: '500M+', label: 'Automations run' },
              { value: '99.9%', label: 'Uptime SLA' },
              { value: '12ms',  label: 'Avg. latency' },
            ].map(s => (
              <div key={s.label} role="listitem">
                <div className="hero__stat-value">{s.value}</div>
                <div className="hero__stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__card">
            <div className="hero__card-header">
              <div className="hero__card-icon">
                <img src={cogIcon} alt="" style={iconStyle} />
              </div>
              <div>
                <div className="hero__card-title">Pipeline Monitor</div>
                <div className="hero__card-subtitle">Live · 3 active streams</div>
              </div>
            </div>

            <div className="hero__pulse-rows">
              {PULSE_DATA.map(p => (
                <div key={p.label} className="hero__pulse-row">
                  <span className="hero__pulse-label">{p.label}</span>
                  <div className="hero__pulse-bar-wrap">
                    <div
                      className="hero__pulse-bar"
                      style={{ width: p.width, background: p.color }}
                    />
                  </div>
                  <span className="hero__pulse-val">{p.value}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {['Data Ingestion', 'Transform', 'ML Scoring'].map((tag, i) => (
                <span key={tag} style={{
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-display)',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  background: i === 0 ? 'rgba(255,200,1,0.15)' : 'rgba(255,255,255,0.06)',
                  color: i === 0 ? '#FFC801' : 'var(--text-secondary)',
                  border: `1px solid ${i === 0 ? 'rgba(255,200,1,0.3)' : 'rgba(255,255,255,0.08)'}`,
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Second mini card */}
          <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { icon: chartPie, label: 'Models Deployed', val: '2,847' },
              { icon: arrowTrending, label: 'Events/sec',      val: '1.2M' },
            ].map(c => (
              <div key={c.label} style={{
                background: 'rgba(17,76,90,0.4)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '12px',
                padding: '1rem',
              }}>
                <img src={c.icon} alt="" width="18" height="18" style={{ ...iconStyle, marginBottom: '0.5rem' }} />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>{c.val}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
