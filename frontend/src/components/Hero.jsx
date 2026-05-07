import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'

function splitChars(el) {
  const text = el.textContent
  el.textContent = ''
  el.style.overflow = 'hidden'
  return text.split('').map((char) => {
    const span = document.createElement('span')
    span.textContent = char === ' ' ? '\u00A0' : char
    span.style.display = 'inline-block'
    el.appendChild(span)
    return span
  })
}

function splitWords(el) {
  const text = el.textContent
  el.textContent = ''
  return text.split(' ').map((word, i, arr) => {
    const wrapper = document.createElement('span')
    wrapper.style.display = 'inline-block'
    wrapper.style.overflow = 'hidden'
    wrapper.style.verticalAlign = 'bottom'
    const inner = document.createElement('span')
    inner.textContent = word
    inner.style.display = 'inline-block'
    wrapper.appendChild(inner)
    if (i < arr.length - 1) wrapper.appendChild(document.createTextNode('\u00A0'))
    el.appendChild(wrapper)
    return inner
  })
}

function scrambleText(el, finalText, duration = 1.2, delay = 0) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789✦★◆'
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
      display += i < revealedCount ? finalText[i] : chars[Math.floor(Math.random() * chars.length)]
    }
    el.textContent = display
    if (progress < 1) rafId = requestAnimationFrame(tick)
    else el.textContent = finalText
  }
  rafId = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(rafId)
}

function animateCounter(el, target, prefix = '', suffix = '', duration = 1.5, delay = 0) {
  const obj = { val: 0 }
  gsap.to(obj, {
    val: parseFloat(target),
    duration,
    delay,
    ease: 'power2.out',
    onUpdate: () => { el.textContent = prefix + Math.floor(obj.val).toLocaleString() + suffix },
    onComplete: () => { el.textContent = prefix + target + suffix }
  })
}

export default function Hero() {
  const taglineRef = useRef(null)
  const h1LineRefs = useRef([])
  const subRef     = useRef(null)
  const badgeRef   = useRef(null)
  const ctaRef     = useRef(null)
  const floatRef   = useRef(null)
  const circleRef  = useRef(null)
  const statsRef   = useRef([])
  const cleanups   = useRef([])

  const stats = [
    { num: '2000', prefix: '', suffix: '+', label: 'Returns Filed' },
    { num: '98',   prefix: '', suffix: '%', label: 'Satisfaction'  },
    { num: '499',  prefix: '₹', suffix: '', label: 'Starting Price'},
    { num: '5',    prefix: '', suffix: '+', label: 'Years Exp.'    },
  ]

  useLayoutEffect(() => {
    const lines   = h1LineRefs.current.filter(Boolean)
    const tagEl   = taglineRef.current
    const subEl   = subRef.current
    const badgeEl = badgeRef.current
    const ctaEl   = ctaRef.current
    const floatEl = floatRef.current
    const circEl  = circleRef.current

    if (!tagEl || !subEl || !badgeEl || !ctaEl || !floatEl || !circEl || lines.length < 3) return

    const isMobile = window.innerWidth < 768

    // 1. Tagline scramble
    cleanups.current.push(scrambleText(tagEl, tagEl.textContent, 1.4, 0.3))

    // 2. Heading — char-by-char with gradient on line 1
    lines.map(splitChars).forEach((chars, lineIdx) => {
      if (lineIdx === 1) {
        chars.forEach(span => {
          span.style.background = 'linear-gradient(to right, #f59e0b, #fbbf24, #d97706)'
          span.style.webkitBackgroundClip = 'text'
          span.style.webkitTextFillColor = 'transparent'
          span.style.backgroundClip = 'text'
        })
      }
      gsap.fromTo(chars,
        { y: '110%', opacity: 0, rotateX: -40 },
        { y: '0%', opacity: 1, rotateX: 0, duration: 0.8, ease: 'power4.out', stagger: { each: 0.03 }, delay: 0.9 + lineIdx * 0.18 }
      )
    })

    // 3. Subtext — word mask reveal
    gsap.fromTo(splitWords(subEl),
      { y: '120%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.04, delay: 1.6 }
    )

    // 4. Badge — elastic pop
    gsap.fromTo(badgeEl,
      { scale: 0, opacity: 0, rotation: -10 },
      { scale: 1, opacity: 1, rotation: 0, duration: 0.7, ease: 'back.out(2.5)', delay: 1.9 }
    )

    // 5. CTA — blur + slide up
    gsap.fromTo([...ctaEl.children],
      { y: 30, opacity: 0, filter: 'blur(8px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', stagger: 0.12, delay: 2.1 }
    )

    // 6. Right panel — y only on mobile, x only on desktop
    gsap.fromTo(floatEl,
      { opacity: 0, x: isMobile ? 0 : 60, y: isMobile ? 30 : 0, filter: 'blur(10px)' },
      { opacity: 1, x: 0, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out', delay: 1.0 }
    )

    // 7. Rotating ring
    gsap.to(circEl, { rotation: 360, duration: 30, ease: 'none', repeat: -1 })

    // 8. Stats counters
    statsRef.current.forEach((el, i) => {
      if (!el || !el.parentElement) return
      const s = stats[i]
      gsap.fromTo(el.parentElement,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, delay: 2.2 + i * 0.12, ease: 'power2.out' }
      )
      animateCounter(el, s.num, s.prefix, s.suffix, 1.4, 2.3 + i * 0.12)
    })

    return () => { cleanups.current.forEach(fn => fn && fn()) }
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-linear-to-br from-white via-amber-50/30 to-white pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center w-full">

        {/* ── Left ──────────────────────────────────────────────────────── */}
        <div className="min-w-0">

          <p ref={taglineRef} className="text-xs font-semibold tracking-[0.25em] uppercase text-yellow-600 mb-6">
            ✦ Trusted Tax Consultants
          </p>

          <div style={{ perspective: '600px' }}>
            {['File Your', 'Income Tax', 'Hassle-Free'].map((line, i) => (
              <h1
                key={i}
                ref={el => h1LineRefs.current[i] = el}
                className={`text-4xl md:text-5xl font-semibold leading-tight ${i !== 1 ? 'text-gray-800' : ''}`}
                style={{ overflow: 'hidden' }}
              >
                {line}
              </h1>
            ))}
          </div>

          <p ref={subRef} className="w-90 mt-6 text-gray-500 text-base md:text-lg max-w-xl" style={{ overflow: 'hidden' }}>
            We specialize in helping salaried individuals file their ITR quickly and stress-free.
          </p>

          <div ref={badgeRef} className="mt-6 bg-green-50 border border-green-200 text-green-700 text-sm font-medium px-4 py-2 rounded-full inline-flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            ITR filing open
          </div>

          <div ref={ctaRef} className="mt-8 flex flex-wrap gap-3">
            <a href="#services" className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              Explore Services
            </a>
            <a href="#contact" className="border border-gray-200 text-gray-700 px-6 py-3 rounded-full text-sm font-medium hover:border-yellow-400 hover:text-yellow-600 transition-colors">
              Get a Quote
            </a>
          </div>

          <div className="mt-10 grid grid-cols-4 gap-2 md:gap-4">
            {stats.map((s, i) => (
              <div key={i} className="text-center" style={{ opacity: 0 }}>
                <p ref={el => statsRef.current[i] = el} className="text-base md:text-xl font-bold text-gray-800">
                  {s.prefix}0{s.suffix}
                </p>
                <p className="text-[9px] md:text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right ─────────────────────────────────────────────────────── */}
        <div ref={floatRef} className="relative flex justify-center items-center opacity-0 mt-16 lg:mt-0">

          {/* Ring — clipped so it never causes overflow */}
          <div
            ref={circleRef}
            className="absolute rounded-full border border-dashed border-yellow-300/40"
            style={{ width: '260px', height: '260px' }}
          />

          {/* Glow */}
          <div className="absolute w-44 h-44 bg-yellow-400/10 rounded-full blur-3xl" />

          {/* Card */}
          <div className="relative z-10 bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl shadow-yellow-100 rounded-3xl p-5 text-center w-48 md:w-60 transition-all duration-300 hover:scale-105">
            <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-linear-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-200">
              <span className="text-xl">📊</span>
            </div>
            <h3 className="text-sm font-semibold text-gray-800 mb-1">ITR Filed Successfully</h3>
            <p className="text-xl md:text-2xl font-bold bg-linear-to-r from-green-500 to-green-700 bg-clip-text text-transparent">₹40,000</p>
            <p className="text-[10px] text-gray-400 mt-1 mb-3">Expected refund in 7–21 days</p>
            <div className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-600 text-[10px] font-medium px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Processing
            </div>
            <div className="flex flex-wrap justify-center gap-1.5 mt-3">
              {['Form 16', 'PAN', 'Aadhaar'].map(tag => (
                <span key={tag} className="text-[9px] px-2 py-0.5 rounded-full bg-yellow-50 text-yellow-700 border border-yellow-200">{tag}</span>
              ))}
            </div>
          </div>

          {/* Badge TL */}
          <div className="absolute -top-3 -left-3 bg-white shadow-lg rounded-xl px-2 py-1.5 flex items-center gap-1.5 z-20">
            <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center text-xs">🛡️</div>
            <div>
              <p className="text-[9px] font-semibold text-gray-700">Verified</p>
              <p className="text-[8px] text-gray-400">Govt Portal</p>
            </div>
          </div>

          {/* Badge BR */}
          <div className="absolute -bottom-3 -right-3 bg-white shadow-lg rounded-xl px-2 py-1.5 flex items-center gap-1.5 z-20">
            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-xs">⚡</div>
            <div>
              <p className="text-[9px] font-semibold text-gray-700">Fast Filing</p>
              <p className="text-[8px] text-gray-400">Same Day</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}