import { useEffect, useMemo, useRef, useState } from 'react'
import { flavors } from '../data/flavors.js'

const WHATSAPP_NUMBER = '6857665018'

function localToday() {
  const date = new Date()
  const pad = (value) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function ContactDetails() {
  return (
    <ul className="contact-list rv d3">
      <li>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>
          <a href="tel:+6857665018">+685 7665018</a> &nbsp;·&nbsp;{' '}
          <a href="tel:+6857368820">+685 7368820</a> — call or{' '}
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener">
            WhatsApp
          </a>
        </span>
      </li>
      <li>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </svg>
        <a href="mailto:tasmelsweets@gmail.com">tasmelsweets@gmail.com</a>
      </li>
      <li>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none" />
        </svg>
        <a href="https://instagram.com/tasmelsweets" target="_blank" rel="noopener">
          Instagram — @tasmelsweets
        </a>
      </li>
      <li>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 2h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
        <a href="https://facebook.com/tasmelsweets" target="_blank" rel="noopener">
          Facebook — TasMel Sweets
        </a>
      </li>
      <li>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
        <a href="https://tiktok.com/@tasmel.sweets" target="_blank" rel="noopener">
          TikTok — @tasmel.sweets
        </a>
      </li>
      <li>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span>Papauta, Vaimauga — Apia, Samoa</span>
      </li>
    </ul>
  )
}

function OrderForm({ selectedFlavor, onFlavorChange }) {
  const [submitted, setSubmitted] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState(`https://wa.me/${WHATSAPP_NUMBER}`)
  const formRef = useRef(null)
  const successRef = useRef(null)
  const minimumDate = useMemo(() => localToday(), [])

  useEffect(() => {
    if (submitted) successRef.current?.focus()
  }, [submitted])

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = formRef.current
    if (!form?.reportValidity()) return

    const data = new FormData(form)
    const message = [
      "Talofa TasMel Sweets! I'd like to order:",
      '',
      `Name: ${String(data.get('name')).trim()}`,
      `Phone: ${String(data.get('phone')).trim()}`,
      `Flavor: ${data.get('flavor')}`,
      `Quantity: ${data.get('qty')} jar(s)`,
      `Pickup / delivery: ${data.get('method')}`,
      `Needed by: ${data.get('date') || 'Flexible'}`,
      `Notes: ${String(data.get('notes')).trim() || 'None'}`,
    ].join('\n')
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    setWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div
        className="form-done"
        role="status"
        tabIndex="-1"
        ref={successRef}
        style={{ display: 'block' }}
      >
        <span className="script">Almost there!</span>
        <p>
          Your order message is ready in WhatsApp. Review the details and tap send so we can
          confirm availability and your total.
        </p>
        <a className="btn btn-gold" href={whatsappUrl} target="_blank" rel="noopener">
          Open WhatsApp again <span className="arr">→</span>
        </a>
      </div>
    )
  }

  return (
    <div id="formBody">
      <h3>Reserve your jars</h3>
      <form id="orderForm" ref={formRef} onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="field">
            <label htmlFor="fName">Name</label>
            <input id="fName" name="name" type="text" autoComplete="name" required placeholder="Your name" />
          </div>
          <div className="field">
            <label htmlFor="fPhone">Phone</label>
            <input id="fPhone" name="phone" type="tel" autoComplete="tel" required placeholder="+685 700 0000" />
          </div>
        </div>
        <div className="form-row">
          <div className="field">
            <label htmlFor="fFlavor">Flavor</label>
            <select
              id="fFlavor"
              name="flavor"
              value={selectedFlavor}
              onChange={(event) => onFlavorChange(event.target.value)}
              required
            >
              <option value="" disabled>
                Select a flavor
              </option>
              {flavors.map((flavor) => (
                <option value={flavor.name} key={flavor.name}>
                  {flavor.name} ({flavor.type})
                </option>
              ))}
              <option value="Mixed selection">Mix — choose my assortment</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="fQty">Jars</label>
            <input id="fQty" name="qty" type="number" min="1" max="200" defaultValue="1" required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="fMethod">Receive your order</label>
          <select id="fMethod" name="method" defaultValue="Pickup in Papauta">
            <option value="Pickup in Papauta">Pickup in Papauta</option>
            <option value="Delivery in Apia">Delivery in Apia</option>
            <option value="Please help me decide">Please help me decide</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="fDate">Needed by</label>
          <input id="fDate" name="date" type="date" min={minimumDate} />
        </div>
        <div className="field">
          <label htmlFor="fNotes">Notes</label>
          <textarea id="fNotes" name="notes" rows="3" placeholder="Allergies, gift wrapping, event details…" />
        </div>
        <button type="submit" className="btn btn-gold">
          Continue in WhatsApp <span className="arr">→</span>
        </button>
        <p className="form-note">
          We&apos;ll open a ready-to-send WhatsApp message. Review it, tap send and we&apos;ll
          confirm your total.
        </p>
      </form>
    </div>
  )
}

export function OrderSection({ selectedFlavor, onFlavorChange }) {
  return (
    <section id="order">
      <div className="wrap order-grid">
        <div className="order-copy">
          <span className="eyebrow rv">Order now</span>
          <h2 className="display rv d1">
            Your sweet story starts <span className="script gold-text">with one jar</span>
          </h2>
          <p className="rv d2">
            Tell us what you&apos;re craving and when you need it. We confirm every order personally
            within a few hours — and we love a good custom request for weddings, birthdays and
            corporate gifts.
          </p>
          <ContactDetails />
        </div>
        <div className="order-form rv d1">
          <OrderForm selectedFlavor={selectedFlavor} onFlavorChange={onFlavorChange} />
        </div>
      </div>
    </section>
  )
}
