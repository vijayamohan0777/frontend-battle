const BRANDS = [
  'Stripe', 'Notion', 'Linear', 'Vercel', 'PlanetScale',
  'Supabase', 'Retool', 'Figma', 'Loom', 'Amplitude',
];

export default function SocialProof() {
  const doubled = [...BRANDS, ...BRANDS];
  return (
    <div className="social-proof" aria-label="Trusted by leading companies">
      <p className="social-proof__label">Trusted by teams at</p>
      <div aria-hidden="true" style={{ overflow: 'hidden' }}>
        <div className="social-proof__track">
          {doubled.map((b, i) => (
            <span key={i} className="social-proof__brand">{b}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
