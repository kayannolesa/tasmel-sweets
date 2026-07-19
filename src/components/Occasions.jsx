const occasions = [
  {
    number: '01 · Celebrate',
    title: 'Birthdays & parties',
    copy: 'Individual jars make an easy, beautiful dessert table — no slicing, no plates and a flavor for every guest.',
    link: '#order',
    linkLabel: 'Plan a party order →',
  },
  {
    number: '02 · Give',
    title: 'Sweet little gifts',
    copy: 'Build a mixed box for thank-yous, celebrations, client gifts or the person who deserves something thoughtful.',
    link: '#order',
    linkLabel: 'Build a gift box →',
  },
  {
    number: '03 · Enjoy',
    title: 'Just because',
    copy: 'Sometimes the occasion is simply wanting cake. Choose a favorite, grab a spoon and make an ordinary day sweeter.',
    link: '#flavors',
    linkLabel: 'Choose a flavor →',
  },
]

export function Occasions() {
  return (
    <section id="love">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow center rv">Made to share</span>
          <h2 className="display rv d1">
            A little sweetness for <span className="gold-text">every kind of moment</span>
          </h2>
          <p className="rv d2">
            From one well-earned treat to a table full of party favors, every order is layered fresh
            for the occasion.
          </p>
        </div>
        <div className="quote-grid">
          {occasions.map((occasion, index) => (
            <article
              className={`quote occasion rv${index ? ` d${index}` : ''}`}
              key={occasion.number}
            >
              <span className="occasion-num">{occasion.number}</span>
              <h3>{occasion.title}</h3>
              <p>{occasion.copy}</p>
              <a href={occasion.link}>{occasion.linkLabel}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
