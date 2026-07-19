import { useCallback, useEffect, useRef, useState } from 'react'
import { Footer } from './components/Footer.jsx'
import { Flavors } from './components/Flavors.jsx'
import { Hero } from './components/Hero.jsx'
import { LayerStory } from './components/LayerStory.jsx'
import { Marquee } from './components/Marquee.jsx'
import { Navbar } from './components/Navbar.jsx'
import { Occasions } from './components/Occasions.jsx'
import { OrderSection } from './components/OrderSection.jsx'
import { OrderSteps } from './components/OrderSteps.jsx'
import { Story } from './components/Story.jsx'
import { Toast } from './components/Toast.jsx'
import { usePageMotion } from './hooks/usePageMotion.js'

export default function App() {
  const [selectedFlavor, setSelectedFlavor] = useState('')
  const [toastFlavor, setToastFlavor] = useState('')
  const toastTimer = useRef()

  usePageMotion()

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current)
    },
    [],
  )

  const selectFlavor = useCallback((flavor) => {
    setSelectedFlavor(flavor)
    setToastFlavor(flavor)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastFlavor(''), 2800)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div id="progress" aria-hidden="true" />
      <Navbar />
      <Hero />
      <Marquee />
      <main id="main-content">
        <Story />
        <LayerStory />
        <Flavors selectedFlavor={selectedFlavor} onSelectFlavor={selectFlavor} />
        <OrderSteps />
        <Occasions />
        <OrderSection selectedFlavor={selectedFlavor} onFlavorChange={setSelectedFlavor} />
      </main>
      <Footer />
      <Toast flavor={toastFlavor} />
    </>
  )
}
