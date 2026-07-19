import { useEffect } from 'react'

export function usePageMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const progress = document.getElementById('progress')
    const nav = document.getElementById('nav')
    const parallaxElements = [...document.querySelectorAll('[data-parallax]')]
    const layersTrack = document.getElementById('layersTrack')
    const layers = [...document.querySelectorAll('.jar-layer, .jar-top')]
    const captions = [...document.querySelectorAll('.layer-caption')]
    const dots = [...document.querySelectorAll('#layersDots i')]
    const jar = document.getElementById('jar3d')

    let animationFrame = 0

    const updatePageMotion = () => {
      animationFrame = 0
      const root = document.documentElement
      const maxScroll = root.scrollHeight - root.clientHeight

      if (progress) {
        progress.style.width = `${maxScroll ? (root.scrollTop / maxScroll) * 100 : 0}%`
      }
      nav?.classList.toggle('scrolled', root.scrollTop > 30)

      if (!reducedMotion) {
        parallaxElements.forEach((element) => {
          const rect = element.getBoundingClientRect()
          const midpoint = rect.top + rect.height / 2 - window.innerHeight / 2
          element.style.transform = `translateY(${midpoint * -Number(element.dataset.parallax)}px)`
        })
      }

      if (!layersTrack) return

      const rect = layersTrack.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const progressThroughScene = total
        ? Math.min(1, Math.max(0, -rect.top / total))
        : 0
      const step = Math.min(5, Math.floor(progressThroughScene * 6))

      layers.forEach((layer) => {
        layer.classList.toggle('set', Number(layer.dataset.step) <= step)
      })

      const captionIndex = step === 0 ? 0 : Math.min(4, step === 5 ? 4 : step)
      captions.forEach((caption, index) => {
        const active = index === captionIndex
        caption.classList.toggle('on', active)
        caption.setAttribute('aria-hidden', String(!active))
      })
      dots.forEach((dot, index) => {
        dot.classList.toggle('on', index < Math.max(1, step))
      })

      if (jar && !reducedMotion) {
        jar.style.transform = `rotateX(4deg) rotateY(${(progressThroughScene - 0.5) * 14}deg)`
      }
    }

    const scheduleUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updatePageMotion)
    }

    document.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    let revealObserver
    const revealElements = [...document.querySelectorAll('.rv')]
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in')
              revealObserver.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
      )
      revealElements.forEach((element) => revealObserver.observe(element))
    } else {
      revealElements.forEach((element) => element.classList.add('in'))
    }

    const hero = document.querySelector('header')
    const heroCard = document.getElementById('heroCard')
    const orbs = [...document.querySelectorAll('.orb')]
    const handleHeroMove = (event) => {
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      const deltaX = (event.clientX - centerX) / centerX
      const deltaY = (event.clientY - centerY) / centerY
      if (heroCard) {
        heroCard.style.transform = `rotateY(${deltaX * 7}deg) rotateX(${deltaY * -7}deg)`
      }
      orbs.forEach((orb) => {
        const depth = Number(orb.dataset.depth)
        orb.style.transform = `translate(${deltaX * depth}px, ${deltaY * depth}px)`
      })
    }
    const resetHero = () => {
      if (heroCard) heroCard.style.transform = ''
      orbs.forEach((orb) => {
        orb.style.transform = ''
      })
    }

    if (hero && !reducedMotion) {
      hero.addEventListener('mousemove', handleHeroMove)
      hero.addEventListener('mouseleave', resetHero)
    }

    const tiltCleanups = []
    if (!reducedMotion && window.matchMedia('(hover:hover)').matches) {
      document.querySelectorAll('[data-tilt]').forEach((card) => {
        let resetTimer
        const handleMove = (event) => {
          const rect = card.getBoundingClientRect()
          const x = (event.clientX - rect.left) / rect.width - 0.5
          const y = (event.clientY - rect.top) / rect.height - 0.5
          card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${y * -12}deg) translateY(-6px)`
        }
        const handleLeave = () => {
          card.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'
          card.style.transform = ''
          window.clearTimeout(resetTimer)
          resetTimer = window.setTimeout(() => {
            card.style.transition = ''
          }, 600)
        }
        card.addEventListener('mousemove', handleMove)
        card.addEventListener('mouseleave', handleLeave)
        tiltCleanups.push(() => {
          window.clearTimeout(resetTimer)
          card.removeEventListener('mousemove', handleMove)
          card.removeEventListener('mouseleave', handleLeave)
          card.style.transition = ''
          card.style.transform = ''
        })
      })
    }

    updatePageMotion()

    return () => {
      document.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
      revealObserver?.disconnect()
      if (hero) {
        hero.removeEventListener('mousemove', handleHeroMove)
        hero.removeEventListener('mouseleave', resetHero)
      }
      resetHero()
      tiltCleanups.forEach((cleanup) => cleanup())
      if (jar) jar.style.transform = ''
      parallaxElements.forEach((element) => {
        element.style.transform = ''
      })
    }
  }, [])
}
