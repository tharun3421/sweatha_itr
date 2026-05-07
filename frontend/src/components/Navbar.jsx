import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Navbar() {
  const navRef        = useRef(null)
  const logoRef       = useRef(null)
  const linksRef      = useRef([])
  const ctaRef        = useRef(null)
  const mobileMenuRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const links = ['Home', 'Services', 'Process', 'Pricing', 'FAQ', 'Contact']

  // ── Entrance animation ──────────────────────────────────────────────────
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })
    tl.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power4.out' }
    )
    .fromTo(logoRef.current,
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(linksRef.current.filter(Boolean),
      { y: -16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.07 },
      '-=0.3'
    )

    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ── Mobile menu animation ───────────────────────────────────────────────
  useEffect(() => {
    const el = mobileMenuRef.current
    if (!el) return
    if (menuOpen) {
      const items = el.querySelectorAll('a')
      gsap.fromTo(el,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.4, ease: 'power3.out' }
      )
      gsap.fromTo(items,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.35, ease: 'power2.out', stagger: 0.06, delay: 0.15 }
      )
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.3, ease: 'power3.in' })
    }
  }, [menuOpen])

  // ── Hover handlers (named to avoid JSX parse errors with >) ────────────
  const onLinkEnter = (e) => gsap.to(e.currentTarget, { y: -2, duration: 0.2, ease: 'power2.out' })
  const onLinkLeave = (e) => gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: 'elastic.out(1, 0.5)' })

  const onLogoEnter = () => gsap.to(logoRef.current, { rotation: -2, scale: 1.04, duration: 0.25, ease: 'power2.out' })
  const onLogoLeave = () => gsap.to(logoRef.current, { rotation: 0, scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)' })

  const onCtaEnter  = (e) => gsap.to(e.currentTarget, { scale: 1.06, duration: 0.2, ease: 'power2.out' })
  const onCtaLeave  = (e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.35, ease: 'elastic.out(1, 0.5)' })

  const onBurgerEnter = (e) => gsap.to(e.currentTarget, { rotation: 90, duration: 0.3, ease: 'power2.out' })
  const onBurgerLeave = (e) => gsap.to(e.currentTarget, { rotation: 0, duration: 0.4, ease: 'elastic.out(1, 0.5)' })

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          ref={logoRef}
          onMouseEnter={onLogoEnter}
          onMouseLeave={onLogoLeave}
          style={{ display: 'inline-block' }}
        >
          <p className="font-display text-lg font-semibold text-gray-800 leading-none">Swetha</p>
          <p className="text-xs text-yellow-600 font-medium tracking-widest uppercase">ITR Filing</p>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                ref={el => linksRef.current[i] = el}
                onMouseEnter={onLinkEnter}
                onMouseLeave={onLinkLeave}
                className="text-sm font-medium text-gray-600 hover:text-yellow-600 transition-colors duration-200 relative group inline-block"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300 rounded-full" />
              </a>
            </li>
          ))}
        </ul>
        
        {/* Hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(prev => !prev)}
          onMouseEnter={onBurgerEnter}
          onMouseLeave={onBurgerLeave}
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
  ref={mobileMenuRef}
  className="md:hidden bg-white border-t border-gray-100 px-6 overflow-hidden"
  style={{ height: 0, opacity: 0 }}
>
  <div className="py-4 space-y-1">
    {links.map(link => (
      <a
        key={link}
        href={`#${link.toLowerCase()}`}
        className="block text-sm font-medium text-gray-600 hover:text-yellow-600 py-2.5 border-b border-gray-50 transition-colors"
        onClick={() => setMenuOpen(false)}
      >
        {link}
      </a>
    ))}
    <a
      href="tel:+919963869950"
      className="block text-center bg-yellow-500 text-white py-2.5 rounded-full text-sm font-semibold mt-3"
    >
      📞 +91 9963869950
    </a>
  </div>
</div>
    </nav>
  )
}