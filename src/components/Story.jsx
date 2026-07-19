const storyPoints = [
  ['Real ingredients', 'Butter, cocoa and fresh cream in every small batch.'],
  ['Sealed fresh', "Layered and lidded the same day it's baked."],
  ['Travel-ready', 'Grab a spoon — it goes wherever you go.'],
  ['Made to gift', 'Ribbon-wrapped jars for every occasion.'],
]

export function Story() {
  return (
    <section id="story">
      <div className="wrap story-grid">
        <div className="story-visual rv">
          <div className="story-card" id="storyCard" data-parallax="0.08">
            <img src="/assets/tasmel-jar.webp" alt="" aria-hidden="true" />
            <div className="story-badge">
              <span>
                Fresh<b>Daily</b>Small batch
              </span>
            </div>
          </div>
        </div>
        <div className="story-copy">
          <span className="eyebrow rv">Our story</span>
          <h2 className="display rv d1">
            From a family kitchen to <span className="gold-text">your first spoonful</span>
          </h2>
          <p className="rv d2">
            Bolo de pote was born in Brazil as a simple idea: all the joy of a celebration cake,
            tucked into a jar you can carry anywhere. At TasMel Sweets we honor that tradition —
            every jar is layered by hand in small batches, using real butter, real chocolate and
            caramel we cook slowly until it turns deep gold.
          </p>
          <p className="rv d2">
            No shortcuts, no shelf tricks. Just cake the way it should taste: soaked, creamy and
            generous to the very bottom of the jar.
          </p>
          <div className="story-points">
            {storyPoints.map(([title, copy], index) => (
              <div className={`rv d${index + 1}`} key={title}>
                <strong>{title}</strong>
                <span>{copy}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
