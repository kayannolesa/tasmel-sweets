import { flavors } from '../data/flavors.js'

function MiniJar({ flavor }) {
  return (
    <div className="mini-jar" aria-hidden="true">
      {flavor.layers.map((layer, index) => (
        <i style={layer} key={index} />
      ))}
      <i className="swirl-top" style={{ background: flavor.swirl }} />
    </div>
  )
}

function FlavorCard({ flavor, selected, onSelect }) {
  const classes = ['flavor-card', 'rv', flavor.delay].filter(Boolean).join(' ')

  return (
    <article className={classes} data-tilt>
      {flavor.tag && <span className="tag">{flavor.tag}</span>}
      <MiniJar flavor={flavor} />
      <h3>{flavor.name}</h3>
      <p className="sub">{flavor.type}</p>
      <p className="layers-list">{flavor.description}</p>
      <div className="price-row">
        <span className="price">{flavor.price}</span>
        <button
          className="add"
          type="button"
          aria-label={`Select ${flavor.name} ${flavor.type.toLowerCase()} jar for your order`}
          aria-pressed={selected}
          onClick={() => onSelect(flavor.name)}
        >
          {selected ? '✓' : '+'}
        </button>
      </div>
    </article>
  )
}

export function Flavors({ selectedFlavor, onSelectFlavor }) {
  return (
    <section id="flavors">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow center rv">The collection</span>
          <h2 className="display rv d1">
            Five jars, <span className="gold-text">five love letters</span>
          </h2>
          <p className="rv d2">
            Five signature creations, each its own little architecture of cake, cream and topping.
            Hover a jar to take a closer look.
          </p>
        </div>
        <div className="flavor-grid" id="flavorGrid">
          {flavors.map((flavor) => (
            <FlavorCard
              flavor={flavor}
              selected={selectedFlavor === flavor.name}
              onSelect={onSelectFlavor}
              key={flavor.name}
            />
          ))}
        </div>
        <p className="price-note rv">
          Prices are per jar in Samoan tālā (WST). Larger and custom orders are quoted separately.
          Please mention allergies when ordering.
        </p>
      </div>
    </section>
  )
}
