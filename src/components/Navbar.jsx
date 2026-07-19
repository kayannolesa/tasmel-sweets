import { useEffect, useRef, useState } from 'react'

const navigation = [
  ['Our story', '#story'],
  ['The layers', '#layers'],
  ['Flavors', '#flavors'],
  ['Occasions', '#love'],
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(() =>
    window.matchMedia('(max-width: 820px)').matches,
  )
  const linksRef = useRef(null)
  const burgerRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 820px)')
    const syncMenu = () => {
      setMobileMenu(media.matches)
      if (!media.matches) setMenuOpen(false)
    }

    syncMenu()
    if (media.addEventListener) media.addEventListener('change', syncMenu)
    else media.addListener(syncMenu)

    return () => {
      if (media.removeEventListener) media.removeEventListener('change', syncMenu)
      else media.removeListener(syncMenu)
    }
  }, [])

  useEffect(() => {
    if (linksRef.current) linksRef.current.inert = mobileMenu && !menuOpen
    document.body.classList.toggle('menu-open', menuOpen)

    if (menuOpen) {
      linksRef.current?.querySelector('a')?.focus()
    }

    return () => document.body.classList.remove('menu-open')
  }, [menuOpen, mobileMenu])

  useEffect(() => {
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        burgerRef.current?.focus()
        return
      }

      if (event.key !== 'Tab') return
      const focusable = [
        ...(linksRef.current?.querySelectorAll('a') ?? []),
        burgerRef.current,
      ].filter(Boolean)
      const first = focusable[0]
      const last = focusable.at(-1)

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav id="nav" aria-label="Main">
      <div className="wrap nav-inner">
        <a className="nav-logo" href="#top" aria-label="TasMel Sweets home" onClick={closeMenu}>
          <img src="/assets/tasmel-logo.webp" alt="TasMel Sweets logo" width="58" height="58" />
          <span>
            Tas<em>Mel</em> Sweets
          </span>
        </a>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks" ref={linksRef}>
          {navigation.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={closeMenu}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href="#order" className="btn btn-gold nav-cta" onClick={closeMenu}>
              Order now
            </a>
          </li>
        </ul>
        <button
          className={`burger${menuOpen ? ' open' : ''}`}
          id="burger"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          ref={burgerRef}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
