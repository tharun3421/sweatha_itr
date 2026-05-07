import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef(null)
  useEffect(() => {
    gsap.fromTo(sectionRef.current, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.9,
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
    })
  }, [])

  return (
    <>
      <section id="contact" className="py-28 bg-linear-to-b from-white to-amber-50/40">
        <div className="max-w-5xl mx-auto px-6" ref={sectionRef}>
          
          <div className="bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[2.5rem] p-12 md:p-16 relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-yellow-400/5 rounded-full blur-3xl" />

            <div className="relative z-10 text-center">
              <p className="text-yellow-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4">
                ✦ Ready to File?
              </p>

              <h2 className="font-display text-4xl md:text-5xl font-semibold text-white mb-4 leading-tight">
                Start Your ITR Filing <br />
                <span style={{ color: '#E8C97A' }}>Today</span>
              </h2>

              <p className="text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
                Don't wait till the deadline. Contact Swetha or Vinod right now — quick, accurate, and affordable.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="tel:+919963869950"
                  className="flex items-center justify-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold px-8 py-4 rounded-full transition">
                  📞 Call: +91 9963869950
                </a>

                <a href="https://wa.me/919963869950" target="_blank"
                  className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full transition">
                  💬 WhatsApp Us
                </a>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                {[
                  { name: 'Swetha', role: 'Tax Consultant' },
                  { name: 'Vinod', role: 'Tax Consultant' }
                ].map(p => (
                  <div key={p.name} className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                      {p.name[0]}
                    </div>
                    <div className="text-left">
                      <p className="text-white font-semibold">{p.name}</p>
                      <p className="text-gray-400 text-xs">{p.role}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>
      <footer className="bg-gray-950 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div>
                <p className="font-display text-white leading-none text-5xl font-extrabold uppercase">Swetha ITR  <br /> Filing Service</p>
                <p className="text-xs text-yellow-600 mt-0.5">Trusted Tax Consultants</p>
              </div>
            </div>
            <div className="flex gap-6 text-sm">
              {['Home', 'Services', 'Process', 'Pricing', 'FAQ', 'Contact'].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-yellow-400 transition-colors">{l}</a>
              ))}
            </div>
            <div className="text-center md:text-right">
              <a href="tel:+919963869950" className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors">+91 9963869950</a>
              <p className="text-xs mt-1 text-gray-600 uppercase">Swetha / Vinod</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs text-gray-600">
            <p>© {new Date().getFullYear()} Swetha ITR Filing Service. All rights reserved. | Serving Telangana & Andhra Pradesh.</p>
          </div>
        </div>
      </footer>
    </>
  )
}