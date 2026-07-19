const steps = [
  {
    title: 'Pick your jars',
    copy: 'Choose any mix of the five flavors — single jars, gift boxes of four, or party batches of a dozen or more.',
  },
  {
    title: 'We layer & seal',
    copy: 'Your order is baked and assembled fresh, never from a freezer, and sealed the same day for peak flavor.',
  },
  {
    title: 'Pick up or delivery',
    copy: 'Collect from our kitchen or have jars delivered chilled to your door — spoons included, naturally.',
  },
]

export function OrderSteps() {
  return (
    <section id="order-steps">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow center rv">How it works</span>
          <h2 className="display rv d1">
            From our kitchen to <span className="gold-text">your hands</span>
          </h2>
        </div>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div className={`step rv${index ? ` d${index}` : ''}`} key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
