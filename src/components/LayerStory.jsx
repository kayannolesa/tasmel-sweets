const captions = [
  {
    number: 'Keep scrolling',
    title: 'Watch a jar come to life',
    copy: 'Five layers, one ritual. This is exactly how every TasMel jar is built — from the first crumb to the chocolate heart on top.',
  },
  {
    number: 'Layer 01',
    title: 'Moist chocolate cake',
    copy: 'Baked fresh each morning and lightly soaked, so the very first spoonful is never dry.',
  },
  {
    number: 'Layer 02',
    title: 'Silky vanilla cream',
    copy: 'Whipped with real vanilla and fresh cream until it holds a soft, cloud-like peak.',
  },
  {
    number: 'Layer 03',
    title: 'Slow-cooked caramel',
    copy: 'Dulce de leche simmered low and slow until it turns deep amber and impossibly smooth.',
  },
  {
    number: 'Layer 04 & 05',
    title: 'Crowned and sealed',
    copy: "A second cream, a glossy chocolate swirl and our signature heart — then the lid goes on while it's still fresh.",
  },
]

const jarLayers = [
  { className: 'jl-cake', step: 1, bottom: '0', height: '22%' },
  { className: 'jl-cream', step: 2, bottom: '22%', height: '20%' },
  { className: 'jl-caramel', step: 3, bottom: '42%', height: '16%' },
  { className: 'jl-cake', step: 4, bottom: '58%', height: '20%' },
  { className: 'jl-cream', step: 5, bottom: '78%', height: '22%' },
]

export function LayerStory() {
  return (
    <section id="layers" aria-label="How a jar is built, layer by layer">
      <div className="layers-track" id="layersTrack">
        <div className="layers-stage">
          <div className="wrap layers-grid">
            <div className="layers-head">
              <span className="eyebrow">The signature build</span>
              <h2 className="display">
                Every layer tells <span className="script gold-text">a sweet story</span>
              </h2>
              <div className="layer-captions" id="layerCaptions">
                {captions.map((caption, index) => (
                  <div
                    className={`layer-caption${index === 0 ? ' on' : ''}`}
                    aria-hidden={index !== 0}
                    key={caption.number}
                  >
                    <span className="num">{caption.number}</span>
                    <h3>{caption.title}</h3>
                    <p>{caption.copy}</p>
                  </div>
                ))}
              </div>
              <div className="layers-dots" id="layersDots" aria-hidden="true">
                {captions.map((caption, index) => (
                  <i className={index === 0 ? 'on' : ''} key={caption.number} />
                ))}
              </div>
            </div>
            <div className="jar-scene">
              <div className="jar" id="jar3d">
                <div className="jar-top" data-step="5">
                  <div className="swirl">
                    <span className="heart" />
                  </div>
                </div>
                <div className="jar-glass">
                  {jarLayers.map((layer) => (
                    <div
                      className={`jar-layer ${layer.className}`}
                      data-step={layer.step}
                      style={{ bottom: layer.bottom, height: layer.height }}
                      key={layer.step}
                    />
                  ))}
                </div>
                <div className="jar-base-shadow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
