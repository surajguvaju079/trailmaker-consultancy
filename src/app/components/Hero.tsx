export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow on-dark">From Nepal. To what’s next.</span>
          <h1>Your ambition.<br />A world of<br /><em>possibilities.</em></h1>
          <p className="lead">A global education begins with a clear plan. From your first question to your first day on campus, we help you find your way — with expert guidance at every step.</p>
          <div className="hero-actions">
            <a href="#consultation" className="btn btn-gold">Plan my future <span aria-hidden="true">↗</span></a>
            <a href="#student-journey" className="hero-secondary">Explore your journey <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-assurance"><span className="assurance-icon" aria-hidden="true">✓</span><span>Personal guidance. Honest advice. A trail made for you.</span></div>
        </div>
        <div className="hero-visual">
          <div className="journey-card">
            <div className="journey-card-top"><span>YOUR GLOBAL JOURNEY</span><span aria-hidden="true">↗</span></div>
            <div className="journey-card-title">Big dreams.<br />Clear direction.</div>
          <svg
            className="trail-svg" role="img" aria-label="Your journey from counseling and test preparation to applications and your destination"
            viewBox="0 0 420 460"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="trailGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d6274f" />
                <stop offset="35%" stopColor="#f2b807" />
                <stop offset="65%" stopColor="#33a95c" />
                <stop offset="100%" stopColor="#1d9fd8" />
              </linearGradient>
            </defs>
            <path
              className="trail-path"
              d="M40 420 C 100 400, 60 320, 130 300 C 210 278, 190 200, 260 175 C 320 154, 300 90, 370 55"
            />
            <g className="trail-node">
              <circle cx="40" cy="420" r="17" fill="#d6274f" />
              <circle className="ring" cx="40" cy="420" r="24" />
              <text x="40" y="424" textAnchor="middle">NP</text>
              <text className="trail-label" x="66" y="424">
                Home & counseling
              </text>
            </g>
            <g className="trail-node">
              <circle cx="130" cy="300" r="17" fill="#f2b807" />
              <circle className="ring" cx="130" cy="300" r="24" />
              <text x="130" y="304" textAnchor="middle">TP</text>
              <text className="trail-label" x="156" y="304">Test prep</text>
            </g>
            <g className="trail-node">
              <circle cx="260" cy="175" r="17" fill="#33a95c" />
              <circle className="ring" cx="260" cy="175" r="24" />
              <text x="260" y="179" textAnchor="middle">AP</text>
              <text className="trail-label" x="286" y="179">Application</text>
            </g>
            <g className="trail-node">
              <circle cx="370" cy="55" r="19" fill="#1d9fd8" />
              <circle className="ring" cx="370" cy="55" r="27" />
              <text x="370" y="60" textAnchor="middle" style={{ fontSize: "12px" }}>
                ✈
              </text>
              <text className="trail-label" x="300" y="30" style={{ fontWeight: 700 }}>
                Destination
              </text>

            </g>
          </svg>
            <div className="journey-card-bottom"><span>BANEPA, NEPAL</span><span>THE WORLD AWAITS</span></div>
          </div>
          <div className="hero-floating-note"><span aria-hidden="true">✦</span><div>Your next chapter<small>Starts with one conversation.</small></div></div>
        </div>
      </div>
      <div className="wrap hero-bottom"><span>COUNSELING · TEST PREPARATION · ADMISSIONS · VISA GUIDANCE</span><a href="#services">Discover the Trailmaker approach ↓</a></div>
    </section>
  );
}
