import { useState, useEffect, useRef } from "react";
import Logo from "../../assets/Logo.jpg";
import "./Navbar.css";

const spaces = [
  {
    id: "events",
    label: "Events Space",
    number: "01",
    icon: "📅",
    description: "Find workshops, talks, and social gatherings. Bring people together around what matters.",
    bg: "var(--coral)",
    textColor: "#fff",
    href: "#events",
  },
  {
    id: "collaborate",
    label: "Collaborate Space",
    number: "02",
    icon: "🤝",
    description: "Team up on projects, find co-founders, share skills with the community.",
    bg: "var(--mint)",
    textColor: "var(--ink)",
    href: "#collaborate",
  },
  {
    id: "community",
    label: "Community Space",
    number: "03",
    icon: "🌐",
    description: "Connect with members, join discussions, and stay in the loop.",
    bg: "var(--yellow)",
    textColor: "var(--ink)",
    href: "#community",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered]   = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
        <a href="#" className="navbar__logo" onClick={close}>
          <img src={Logo} alt="Logo" />
        </a>

        <div className="navbar__search">
          <svg className="navbar__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input type="text" placeholder="Search spaces, events, people…" />
          <kbd className="navbar__search-kbd">⌘K</kbd>
        </div>

        <div className="navbar__spacer" />

        <button
          className={`navbar__menu-btn${menuOpen ? " navbar__menu-btn--open" : ""}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* ── FULLSCREEN OVERLAY ──────────────────────── */}
      <div className={`nav-overlay${menuOpen ? " nav-overlay--open" : ""}`} aria-hidden={!menuOpen}>

        <button className="nav-overlay__close" onClick={close} aria-label="Close menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>

        <div className="nav-overlay__inner">
          <p className="nav-overlay__eyebrow">Navigate to</p>

          <div className="nav-overlay__cards">
            {spaces.map((s, i) => (
              <a
                key={s.id}
                href={s.href}
                className={`nav-card${hovered !== null && hovered !== i ? " nav-card--dim" : ""}`}
                style={{ "--bg": s.bg, "--text": s.textColor, animationDelay: menuOpen ? `${i * 0.08}s` : "0s" }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={close}
              >
                <span className="nav-card__number">{s.number}</span>
                <span className="nav-card__icon">{s.icon}</span>
                <h2 className="nav-card__label">{s.label}</h2>
                <p className="nav-card__desc">{s.description}</p>
                <div className="nav-card__arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17L17 7M17 7H7M17 7v10"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>

          <div className="nav-overlay__footer">
            <span>© 2025 Community</span>
            <div className="nav-overlay__footer-links">
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}