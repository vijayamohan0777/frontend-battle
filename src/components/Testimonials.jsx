const TESTIMONIALS = [
  {
    quote: 'NexusAI replaced three internal tools we had duct-taped together. Our pipeline reliability went from 94% to 99.9% in two weeks.',
    name: 'Priya Menon',
    role: 'Head of Data, Razorpay',
    initials: 'PM',
  },
  {
    quote: "The ML deployment workflow alone saved our team 15 hours a week. We went from model to production in under 10 minutes.",
    name: 'James Whitfield',
    role: 'CTO, Beacon Analytics',
    initials: 'JW',
  },
  {
    quote: "I evaluated every platform in this space. NexusAI's event throughput at our scale was unmatched — and the pricing is actually honest.",
    name: 'Yuki Tanaka',
    role: 'Staff Engineer, Mercari',
    initials: 'YT',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading">
      <div className="section">
        <header className="section__header">
          <p className="section__eyebrow">Customer Stories</p>
          <h2 className="section__title" id="testimonials-heading">
            Loved by engineering teams
          </h2>
        </header>

        <div className="testimonials-grid">
          {TESTIMONIALS.map(t => (
            <article key={t.name} className="testimonial-card">
              <blockquote>
                <p className="testimonial-card__quote">{t.quote}</p>
                <footer className="testimonial-card__author">
                  <div className="testimonial-card__avatar" aria-hidden="true">{t.initials}</div>
                  <div>
                    <div className="testimonial-card__name">{t.name}</div>
                    <div className="testimonial-card__role">{t.role}</div>
                  </div>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
