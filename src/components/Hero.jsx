const orbs = [
  { className: 'choc', depth: 34, style: { width: 52, height: 52, top: '6%', left: '4%' } },
  { className: 'gold', depth: 20, style: { width: 18, height: 18, top: '16%', right: '8%' } },
  { className: 'cream', depth: 46, style: { width: 30, height: 30, bottom: '14%', left: '0%' } },
  { className: 'choc', depth: 26, style: { width: 26, height: 26, bottom: '4%', right: '14%' } },
  { className: 'gold', depth: 52, style: { width: 12, height: 12, top: '48%', right: '-2%' } },
]

export function Hero() {
  return (
    <header id="top" tabIndex="-1">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow rv in">Artisanal bolo de pote</span>
          <h1 className="display rv d1 in">
            Cake, layered
            <span className="script">by the spoonful</span>
            <span className="gold-text">sealed with love.</span>
          </h1>
          <p className="lead rv d2 in">
            TasMel Sweets crafts bolo de pote — the beloved Brazilian cake-in-a-jar — in five
            indulgent flavors. Moist cake, silky creams and slow-cooked caramel, stacked by hand
            and sealed fresh the same day.
          </p>
          <div className="hero-ctas rv d3 in">
            <a href="#order" className="btn btn-gold">
              Order your jars <span className="arr">→</span>
            </a>
            <a href="#flavors" className="btn btn-ghost">
              Explore flavors
            </a>
          </div>
          <div className="hero-stats rv d4 in">
            <div>
              <strong>5</strong>
              <span>Signature flavors</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Made by hand</span>
            </div>
            <div>
              <strong>Daily</strong>
              <span>Baked &amp; sealed</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-logo-card" id="heroCard">
            <img
              src="/assets/tasmel-jar.webp"
              alt="TasMel Sweets — layered chocolate cake in a cup, crowned with a chocolate heart"
              width="640"
              height="640"
              fetchPriority="high"
            />
          </div>
          {orbs.map((orb, index) => (
            <span
              className={`orb ${orb.className}`}
              data-depth={orb.depth}
              style={orb.style}
              key={`${orb.className}-${index}`}
            />
          ))}
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </header>
  )
}
