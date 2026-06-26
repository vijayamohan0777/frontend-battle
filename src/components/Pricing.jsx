import { useRef } from 'react';

/**
 * PRICING MATRIX — multi-dimensional config object.
 * base: monthly base rate in USD
 * tariff: regional multiplier
 * Annual discount: flat 20%
 * Currencies: dynamic symbol lookup
 */
const PRICING_MATRIX = {
  tiers: [
    {
      id: 'starter',
      name: 'Starter',
      baseUSD: 29,
      features: [
        '5 Automation pipelines',
        '100K events / month',
        'Standard ML models',
        'Email support',
        '99.5% uptime SLA',
      ],
      cta: 'Get Started',
      ctaStyle: 'outline',
      featured: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      baseUSD: 89,
      features: [
        'Unlimited pipelines',
        '5M events / month',
        'Custom ML model hosting',
        'Priority 24/7 support',
        '99.9% uptime SLA',
        'Advanced analytics',
      ],
      cta: 'Start Free Trial',
      ctaStyle: 'primary',
      featured: true,
      badge: 'Most Popular',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      baseUSD: 299,
      features: [
        'Unlimited everything',
        'Dedicated infrastructure',
        'Custom model training',
        'Dedicated success manager',
        '99.99% uptime SLA',
        'SOC2 & HIPAA compliant',
        'Custom SLAs',
      ],
      cta: 'Contact Sales',
      ctaStyle: 'outline',
      featured: false,
    },
  ],
  currencies: {
    USD: { symbol: '$', tariff: 1.00,  code: 'USD' },
    INR: { symbol: '₹', tariff: 83.5,  code: 'INR' },
    EUR: { symbol: '€', tariff: 0.93,  code: 'EUR' },
  },
  annualDiscount: 0.20,
};

function calcPrice(baseUSD, currency, billing) {
  const c = PRICING_MATRIX.currencies[currency];
  const discount = billing === 'annual' ? (1 - PRICING_MATRIX.annualDiscount) : 1;
  const price = baseUSD * c.tariff * discount;

  if (currency === 'INR') {
    return price >= 1000
      ? Math.round(price / 100) * 100
      : Math.round(price);
  }
  return Math.round(price);
}

function formatPrice(amount, currency) {
  if (currency === 'INR' && amount >= 1000) {
    return amount.toLocaleString('en-IN');
  }
  return amount.toLocaleString('en-US');
}

export default function Pricing() {
  // Use refs for the price text nodes — NO state changes on price update
  // means no re-render of parent or sibling components.
  const priceRefs = useRef({});
  const noteRefs  = useRef({});


  // These are the only pieces of state — minimal, isolated.
  const billingRef  = useRef('monthly');
  const currencyRef = useRef('USD');
  const toggleBtns  = useRef({});

  function updatePrices() {
    const billing  = billingRef.current;
    const currency = currencyRef.current;
    const sym      = PRICING_MATRIX.currencies[currency].symbol;

    PRICING_MATRIX.tiers.forEach(tier => {
      const amount     = calcPrice(tier.baseUSD, currency, billing);
      const formatted  = formatPrice(amount, currency);

      // Direct DOM text node mutation — zero re-render
      if (priceRefs.current[tier.id]) {
        priceRefs.current[tier.id].textContent = formatted;
      }
      if (noteRefs.current[tier.id]) {
        const annualAmt = calcPrice(tier.baseUSD, currency, 'annual');
        const annualFmt = formatPrice(annualAmt, currency);
        noteRefs.current[tier.id].textContent =
          billing === 'annual'
            ? `${sym}${annualFmt} × 12 = ${sym}${formatPrice(annualAmt * 12, currency)}/yr`
            : '';
      }
    });
  }

  function setBilling(val) {
    billingRef.current = val;
    // Update toggle button styles directly
    Object.entries(toggleBtns.current).forEach(([k, el]) => {
      if (!el) return;
      el.classList.toggle('active', k === val);
    });
    updatePrices();
  }

  function onCurrencyChange(e) {
    currencyRef.current = e.target.value;
    updatePrices();
  }

  // Compute initial static values (rendered once, then updated via refs)
  const initialCurrency = 'USD';
  const initialBilling  = 'monthly';
  const initialSym = PRICING_MATRIX.currencies[initialCurrency].symbol;

  return (
    <section id="pricing" aria-labelledby="pricing-heading">
      <div className="section">
        <header className="section__header">
          <p className="section__eyebrow">Transparent Pricing</p>
          <h2 className="section__title" id="pricing-heading">
            Plans that scale with you
          </h2>
          <p className="section__desc">
            One flat price. No per-seat surprises. Switch plans or currencies anytime.
          </p>
        </header>

        {/* Controls — billing toggle + currency */}
        <div className="pricing-controls">
          <div className="billing-toggle" role="group" aria-label="Billing cycle">
            <button
              className="billing-toggle__option active"
              ref={el => toggleBtns.current['monthly'] = el}
              onClick={() => setBilling('monthly')}
              aria-pressed="true"
            >
              Monthly
            </button>
            <button
              className="billing-toggle__option"
              ref={el => toggleBtns.current['annual'] = el}
              onClick={() => setBilling('annual')}
              aria-pressed="false"
            >
              Annual
            </button>
            <span className="billing-toggle__badge">Save 20%</span>
          </div>

          <label htmlFor="currency-select" className="sr-only">Select currency</label>
          <select
            id="currency-select"
            className="currency-select"
            onChange={onCurrencyChange}
            defaultValue="USD"
            aria-label="Select currency"
          >
            <option value="USD">🇺🇸 USD — $</option>
            <option value="INR">🇮🇳 INR — ₹</option>
            <option value="EUR">🇪🇺 EUR — €</option>
          </select>
        </div>

        {/* Pricing grid */}
        <div className="pricing-grid">
          {PRICING_MATRIX.tiers.map(tier => {
            const initialAmount = calcPrice(tier.baseUSD, initialCurrency, initialBilling);
            return (
              <article
                key={tier.id}
                className={`pricing-card${tier.featured ? ' featured' : ''}`}
                aria-label={`${tier.name} plan`}
              >
                {tier.badge && (
                  <div className="pricing-card__badge" aria-label="Most popular plan">
                    {tier.badge}
                  </div>
                )}

                <div className="pricing-card__tier">{tier.name}</div>

                <div className="pricing-card__price-wrap">
                  <span className="pricing-card__currency" aria-hidden="true">
                    {initialSym}
                  </span>
                  <span
                    className="pricing-card__amount"
                    ref={el => priceRefs.current[tier.id] = el}
                    aria-label={`${initialAmount} per month`}
                  >
                    {formatPrice(initialAmount, initialCurrency)}
                  </span>
                </div>

                <div className="pricing-card__period">/ month</div>

                <div
                  className="pricing-card__annual-note"
                  ref={el => noteRefs.current[tier.id] = el}
                  aria-live="polite"
                />

                <div className="pricing-card__divider" role="separator" />

                <ul className="pricing-card__features">
                  {tier.features.map(f => (
                    <li key={f} className="pricing-card__feature">
                      <div className="pricing-card__feature-check" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button className={`pricing-card__btn ${tier.ctaStyle}`}>
                  {tier.cta}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
