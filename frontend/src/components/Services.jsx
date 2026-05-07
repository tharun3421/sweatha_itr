import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const newDocs = [
  { icon: '📄', text: 'Form 16 (from your employer)' },
  { icon: '🏦', text: 'Bank Account Details' },
  { icon: '🪪', text: 'Aadhaar Card' },
  { icon: '💳', text: 'PAN Card' },
  { icon: '📧', text: 'Email ID (active)' },
  { icon: '📱', text: 'Mobile Number (linked to Aadhaar)' },
]
const existingDocs = [
  { icon: '📄', text: 'Form 16 (from your employer)' },
  { icon: '🔐', text: 'IT Portal Username & Password' },
]

function scrambleText(el, finalText, duration = 1.0, delay = 0) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦★◆'
  let frame = 0
  const totalFrames = Math.round(duration * 60)
  const delayFrames = Math.round(delay * 60)
  let rafId
  const tick = () => {
    frame++
    if (frame <= delayFrames) { rafId = requestAnimationFrame(tick); return }
    const progress = Math.min((frame - delayFrames) / totalFrames, 1)
    const revealedCount = Math.floor(progress * finalText.length)
    let display = ''
    for (let i = 0; i < finalText.length; i++) {
      display += i < revealedCount
        ? finalText[i]
        : finalText[i] === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]
    }
    el.textContent = display
    if (progress < 1) rafId = requestAnimationFrame(tick)
    else el.textContent = finalText
  }
  rafId = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(rafId)
}

export default function Services() {
  const sectionRef  = useRef(null)
  const taglineRef  = useRef(null)
  const headingRef  = useRef(null)
  const dividerRef  = useRef(null)
  const subRef      = useRef(null)
  const card0Ref    = useRef(null)
  const card1Ref    = useRef(null)
  const noticeRef   = useRef(null)
  const listRefs0   = useRef([])
  const listRefs1   = useRef([])

  useEffect(() => {
    const isMobile = window.innerWidth < 768

    const ctx = gsap.context(() => {

      // ── Initial states ──────────────────────────────────────────────────
      gsap.set(card0Ref.current,               { x: isMobile ? 0 : -60, opacity: 0, filter: 'blur(8px)' })
      gsap.set(card1Ref.current,               { x: isMobile ? 0 : 60,  opacity: 0, filter: 'blur(8px)' })
      gsap.set(listRefs0.current.filter(Boolean), { x: -20, opacity: 0 })
      gsap.set(listRefs1.current.filter(Boolean), { x: 20,  opacity: 0 })
      gsap.set(noticeRef.current,              { y: 30, opacity: 0 })
      gsap.set(dividerRef.current,             { scaleX: 0, opacity: 0 })

      // ── Tagline scramble ────────────────────────────────────────────────
      ScrollTrigger.create({
        trigger: taglineRef.current,
        start: 'top 88%',
        once: true,
        onEnter: () => scrambleText(taglineRef.current, '✦ What We Offer', 1.0, 0),
      })

      // ── Heading char-by-char ────────────────────────────────────────────
      ScrollTrigger.create({
        trigger: headingRef.current,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          const text = headingRef.current.textContent
          headingRef.current.textContent = ''
          headingRef.current.style.overflow = 'hidden'
          const chars = text.split('').map(char => {
            const span = document.createElement('span')
            span.textContent = char === ' ' ? '\u00A0' : char
            span.style.display = 'inline-block'
            headingRef.current.appendChild(span)
            return span
          })
          gsap.fromTo(chars,
            { y: '100%', opacity: 0, rotateX: -40 },
            { y: '0%', opacity: 1, rotateX: 0, duration: 0.7, ease: 'power4.out', stagger: 0.025 }
          )
        }
      })

      // ── Divider expand ──────────────────────────────────────────────────
      gsap.to(dividerRef.current, {
        scaleX: 1, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: dividerRef.current, start: 'top 88%', once: true }
      })

      // ── Subtext word reveal ─────────────────────────────────────────────
      ScrollTrigger.create({
        trigger: subRef.current,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          const text = subRef.current.textContent
          subRef.current.textContent = ''
          const words = text.split(' ').map((word, i, arr) => {
            const wrapper = document.createElement('span')
            wrapper.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom'
            const inner = document.createElement('span')
            inner.textContent = word
            inner.style.display = 'inline-block'
            wrapper.appendChild(inner)
            if (i < arr.length - 1) wrapper.appendChild(document.createTextNode('\u00A0'))
            subRef.current.appendChild(wrapper)
            return inner
          })
          gsap.fromTo(words,
            { y: '110%', opacity: 0 },
            { y: '0%', opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.04 }
          )
        }
      })

      // ── Card 0 ──────────────────────────────────────────────────────────
      gsap.to(card0Ref.current, {
        x: 0, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: card0Ref.current, start: 'top 85%', once: true }
      })
      gsap.to(listRefs0.current.filter(Boolean), {
        x: 0, opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.08,
        scrollTrigger: { trigger: card0Ref.current, start: 'top 80%', once: true }
      })

      // ── Card 1 ──────────────────────────────────────────────────────────
      gsap.to(card1Ref.current, {
        x: 0, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: card1Ref.current, start: 'top 85%', once: true }
      })
      gsap.to(listRefs1.current.filter(Boolean), {
        x: 0, opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.1,
        scrollTrigger: { trigger: card1Ref.current, start: 'top 80%', once: true }
      })

      // ── Notice ──────────────────────────────────────────────────────────
      gsap.to(noticeRef.current, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: noticeRef.current, start: 'top 90%', once: true }
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const onCardEnter = (e) => gsap.to(e.currentTarget, { y: -6, scale: 1.01, duration: 0.3, ease: 'power2.out' })
  const onCardLeave = (e) => gsap.to(e.currentTarget, { y: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
  const onBtnEnter  = (e) => gsap.to(e.currentTarget, { scale: 1.07, duration: 0.2, ease: 'power2.out' })
  const onBtnLeave  = (e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)' })

  return (
    <section ref={sectionRef} id="services" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">
          <p ref={taglineRef} className="text-xs font-semibold tracking-[0.25em] uppercase text-yellow-600 mb-4">
            ✦ What We Offer
          </p>
          <h2
            ref={headingRef}
            className="font-display text-4xl md:text-5xl font-semibold text-gray-800 mb-4"
            style={{ perspective: '600px' }}
          >
            Our Filing Services
          </h2>
          <div
            ref={dividerRef}
            className="w-16 h-0.5 bg-linear-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6"
            style={{ transformOrigin: 'center' }}
          />
          <p ref={subRef} className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Whether first-time or returning, we've got you covered with expert guidance.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">

          {/* New Tax Payer */}
          <div
            ref={card0Ref}
            onMouseEnter={onCardEnter}
            onMouseLeave={onCardLeave}
            className="relative bg-linear-to-br from-amber-50 to-white border border-amber-100 rounded-3xl p-8 cursor-default"
          >
            <div className="absolute top-6 right-6 w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center text-3xl">🆕</div>
            <span className="inline-block bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-4">New Tax Payer</span>
            <h3 className="font-display text-2xl font-semibold text-gray-800 mb-2">First-Time Filing</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">Don't worry — we'll guide you through every step. Keep these documents handy:</p>
            <ul className="space-y-3">
              {newDocs.map((doc, i) => (
                <li key={i} ref={el => listRefs0.current[i] = el} className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="text-base w-6 text-center">{doc.icon}</span>
                  <span>{doc.text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-amber-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">Registration Fee</p>
                <p className="font-display text-3xl font-bold text-yellow-600">₹499<span className="text-base text-gray-400 font-normal">/–</span></p>
              </div>
              <a
                href="tel:+919963869950"
                onMouseEnter={onBtnEnter}
                onMouseLeave={onBtnLeave}
                className="bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
              >
                Get Started →
              </a>
            </div>
          </div>

          {/* Existing Tax Payer */}
          <div
            ref={card1Ref}
            onMouseEnter={onCardEnter}
            onMouseLeave={onCardLeave}
            className="relative bg-linear-to-br from-green-50 to-white border border-green-100 rounded-3xl p-8 cursor-default"
          >
            <div className="absolute top-6 right-6 w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl">✅</div>
            <span className="inline-block bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-4">Existing Tax Payer</span>
            <h3 className="font-display text-2xl font-semibold text-gray-800 mb-2">Returning Filer</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">Already registered? Even simpler. Just provide:</p>
            <ul className="space-y-3 mb-6">
              {existingDocs.map((doc, i) => (
                <li key={i} ref={el => listRefs1.current[i] = el} className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="text-base w-6 text-center">{doc.icon}</span>
                  <span>{doc.text}</span>
                </li>
              ))}
            </ul>
            <div className="bg-green-50 border border-green-100 rounded-2xl p-4 mb-6">
              <p className="text-green-700 text-sm font-medium mb-2">💡 Why choose us again?</p>
              <ul className="text-xs text-green-600 space-y-1.5">
                <li>✓ We know your filing history</li>
                <li>✓ Faster turnaround — often same day</li>
                <li>✓ Remind you of missed deductions</li>
              </ul>
            </div>
            <div className="pt-6 border-t border-green-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">Service Fee</p>
                <p className="font-display text-3xl font-bold text-green-600">8%<span className="text-sm text-gray-400 font-normal ml-1">of refund</span></p>
              </div>
              <a
                href="tel:+919963869950"
                onMouseEnter={onBtnEnter}
                onMouseLeave={onBtnLeave}
                className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
              >
                File Now →
              </a>
            </div>
          </div>
        </div>

        {/* Notice */}
        <div
          ref={noticeRef}
          className="bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 flex items-start gap-4"
        >
          <span className="text-2xl mt-0.5">🏛️</span>
          <p className="text-sm text-gray-500 leading-relaxed">
            <span className="font-semibold text-gray-700">Government Mandate: </span>
            The Govt. has made it mandatory for all taxpayers having a PAN Card to link it with their Aadhaar card. Our team ensures your PAN–Aadhaar linkage is verified before filing.
          </p>
        </div>

      </div>
    </section>
  )
}