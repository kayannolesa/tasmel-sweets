const marqueeItems = [
  'Sweetheart Noir',
  'Velvet Cloud',
  'Golden Hour',
  'Midnight Crumble',
  'Caramelo Kiss',
  'Every layer tells a sweet story',
]

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" id="marqueeTrack">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  )
}
