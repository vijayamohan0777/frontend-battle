import { useState } from 'react';
import cubeIcon from '../assets/svgs/cube-16-solid.svg';

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      <a href="#home" className="nav__logo" aria-label="NexusAI home">
        <img src={cubeIcon} alt="" className="nav__logo-icon" aria-hidden="true"
          style={{ filter: 'invert(80%) sepia(80%) saturate(400%) hue-rotate(5deg)' }} />
        NexusAI
      </a>

      <ul className="nav__links">
        <li><a href="#features">Features</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
        <li>
          <a href="#pricing" className="nav__cta">Get Started</a>
        </li>
      </ul>

      <button
        className="nav__mobile-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        <span style={open ? { transform: 'rotate(45deg) translate(4px,4px)' } : {}} />
        <span style={open ? { opacity: 0 } : {}} />
        <span style={open ? { transform: 'rotate(-45deg) translate(4px,-4px)' } : {}} />
      </button>
    </nav>
  );
}
