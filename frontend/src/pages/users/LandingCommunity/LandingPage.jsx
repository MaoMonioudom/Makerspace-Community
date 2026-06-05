import "./LandingPage.css";

const spaces = [
  {
    id: "events",
    label: "Events Space",
    number: "01",
    icon: "📅",
    bg: "var(--coral)",
    text: "#fff",
    description: "Find workshops, talks, and social gatherings. Bring people together around what matters.",
    stat: "12 this week",
  },
  {
    id: "collaborate",
    label: "Collaborate Space",
    number: "02",
    icon: "🤝",
    bg: "var(--mint)",
    text: "var(--ink)",
    description: "Find teammates, share skills, launch projects. The best work happens when we build together.",
    stat: "140+ projects",
  },
  {
    id: "community",
    label: "Community Space",
    number: "03",
    icon: "🌐",
    bg: "var(--yellow)",
    text: "var(--ink)",
    description: "Members, discussions, and updates. Stay in the loop, meet people, and grow your network.",
    stat: "2.4k members",
  },
];

export default function LandingPage() {
  return (
    <main className="landing">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="hero">
        <div className="hero__main">
          <div className="hero__left">
            <div className="hero__tag">Community Platform</div>
            <h1 className="hero__title">
              <span className="hero__title-line">A place</span>
              <span className="hero__title-line">to</span>
              <span className="hero__title-line hero__title-line--coral">connect,</span>
              <span className="hero__title-line">create &</span>
              <span className="hero__title-line hero__title-line--violet">collaborate.</span>
            </h1>
          </div>
          <div className="hero__right">
            <p>Spaces, events, projects, and community — everything you need in one place. Open to everyone.</p>
            <div className="hero__cta">
              <a href="#community" className="btn btn--filled">Join now</a>
              <a href="#spaces" className="btn btn--outline">See spaces ↓</a>
            </div>
          </div>
        </div>
        <div className="hero__ticker" aria-hidden="true">
          <div className="hero__ticker-track">
            {["Events Space","Collaborate Space","Community Space","Events Space","Collaborate Space","Community Space",
              "Events Space","Collaborate Space","Community Space","Events Space","Collaborate Space","Community Space"].map((t,i)=>(
              <span key={i} className="hero__ticker-item">{t} ✦</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPACES ───────────────────────────────────── */}
      <section className="spaces" id="spaces">
        {spaces.map(s => (
          <a key={s.id} href={`#${s.id}`} className="space-block"
             style={{ "--bg": s.bg, "--text": s.text }}>
            <div className="space-block__number">{s.number}</div>
            <div className="space-block__top">
              <span className="space-block__icon">{s.icon}</span>
              <span className="space-block__stat">{s.stat}</span>
            </div>
            <h2 className="space-block__label">{s.label}</h2>
            <p className="space-block__desc">{s.description}</p>
            <div className="space-block__arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
            </div>
          </a>
        ))}
      </section>

      {/* ── MARQUEE ──────────────────────────────────── */}
      <div className="marquee-bar" aria-hidden="true">
        <div className="marquee-bar__track">
          {Array(16).fill(null).map((_,i) => (
            <span key={i}>Build · Connect · Create · Explore · &nbsp;&nbsp;&nbsp;</span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ────────────────────────────────────── */}
      <section className="about">
        <div className="about__left">
          <h2 className="about__heading">One platform.<br/>Endless possibilities.</h2>
        </div>
        <div className="about__right">
          <p>We believe the best communities are built on shared spaces, shared ideas, and shared goals. This platform gives you the tools to find your people and make things happen.</p>
          <a href="#community" className="btn btn--filled btn--sm">Get started →</a>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────── */}
      <section className="stats">
        {[
          { n: "2,400+", label: "Community Members" },
          { n: "3",      label: "Spaces"            },
          { n: "140+",   label: "Active Projects"   },
          { n: "12",     label: "Events This Week"  },
        ].map(s => (
          <div key={s.label} className="stat">
            <span className="stat__n">{s.n}</span>
            <span className="stat__label">{s.label}</span>
          </div>
        ))}
      </section>

    </main>
  );
}