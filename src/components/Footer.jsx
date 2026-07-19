const footerLinks = [
  ['Our story', '#story'],
  ['The layers', '#layers'],
  ['Flavors', '#flavors'],
  ['Order', '#order'],
]

const socialLinks = [
  ['Instagram', 'https://instagram.com/tasmelsweets'],
  ['Facebook', 'https://facebook.com/tasmelsweets'],
  ['TikTok', 'https://tiktok.com/@tasmel.sweets'],
]

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img src="/assets/tasmel-logo.webp" alt="TasMel Sweets logo" width="64" height="64" />
            <span>Every layer tells a sweet story</span>
          </div>
          <ul className="foot-links">
            {footerLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
            {socialLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="foot-bottom">
          <span>© 2026 TasMel Sweets. Baked with love.</span>
          <span>Papauta, Vaimauga — Apia, Samoa · Made fresh daily</span>
        </div>
      </div>
    </footer>
  )
}
