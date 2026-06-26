import linkSolid from '../assets/svgs/link-solid.svg';

const SVG_FILTER = { filter: 'invert(80%) sepia(80%) saturate(400%) hue-rotate(5deg)' };

export default function Footer() {
  return (
    <footer>
      <div className="footer__inner">
        <div className="footer__logo">NexusAI</div>
        <p className="footer__copy">© 2026 NexusAI Inc. All rights reserved.</p>
        <nav className="footer__links" aria-label="Footer navigation">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Testimonials</a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in new tab)"
            style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <img src={linkSolid} alt="" width="14" height="14" style={SVG_FILTER} aria-hidden="true" />
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
