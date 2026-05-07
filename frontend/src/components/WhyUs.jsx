import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const reasons = [
  { icon: '🎯', title: 'Accuracy First', desc: 'Every return is double-checked before submission to ensure zero errors and maximum refund.' },
  { icon: '⚡', title: 'Lightning Fast', desc: 'Submit documents by 2 PM and your ITR is filed the same day. No waiting, no delays.' },
  { icon: '🔒', title: '100% Confidential', desc: 'Your financial data is handled with utmost privacy and never shared with third parties.' },
  { icon: '💬', title: 'WhatsApp Support', desc: 'Real human support available 7 days a week. No bots, no queues — just a quick message away.' },
  { icon: '🏛️', title: 'Govt Portal Filing', desc: 'We file directly on the official Income Tax e-filing portal, ensuring compliance and authenticity.' },
  { icon: '💡', title: 'Deduction Maximization', desc: 'We identify all deductions under 80C, 80D, HRA, and more to maximize your refund.' },
]

const testimonials = [
  { name: 'Ramesh K.', role: 'Software Engineer, Hyderabad', text: 'Filed my ITR within hours of sending documents. Got a refund of ₹35,000 and paid just ₹2,800. Amazing service!', stars: 5 },
  { name: 'Priya M.', role: 'Teacher, Secunderabad', text: 'First-time filer. The team was super patient explaining everything. Paid ₹499 and got my refund quickly!', stars: 5 },
  { name: 'Suresh L.', role: 'Bank Employee, Karimnagar', text: 'Using Swetha ITR for 3 years now. They always remind me before deadline and handle everything smoothly.', stars: 5 },
]

export default function WhyUs() {
  const gridRef = useRef([])
  const testimonialsRef = useRef([])

  useEffect(() => {
    gridRef.current.forEach((el, i) => {
      if (!el) return
      gsap.fromTo(el, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: i * 0.1,
        scrollTrigger: { trigger: el, start: 'top 88%' }
      })
    })
    testimonialsRef.current.forEach((el, i) => {
      if (!el) return
      gsap.fromTo(el, { opacity: 0, scale: 0.96 }, {
        opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)', delay: i * 0.15,
        scrollTrigger: { trigger: el, start: 'top 88%' }
      })
    })
  }, [])

  return (
    <>
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-yellow-600 mb-4">✦ Our Promise</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-800 mb-4">Why Choose Swetha ITR?</h2>
            <div className="w-16 h-0.5 bg-linear-to-r from-transparent via-yellow-400 to-transparent mx-auto" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <div key={i} ref={el => gridRef.current[i] = el}
                className="group flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-yellow-200 hover:bg-amber-50/30 transition-all duration-300 opacity-0">
                <div className="w-12 h-12 shrink-0 bg-gray-50 group-hover:bg-yellow-100 rounded-xl flex items-center justify-center text-2xl transition-colors duration-300">{r.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1.5">{r.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-yellow-400 mb-4">✦ Client Stories</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white mb-4">What Our Clients Say</h2>
            <div className="w-16 h-0.5 bg-linear-to-r from-transparent via-yellow-400 to-transparent mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} ref={el => testimonialsRef.current[i] = el}
                className="bg-white/5 border border-white/10 rounded-3xl p-7 hover:bg-white/10 transition-colors duration-300 opacity-0">
                <div className="flex gap-0.5 mb-4">{Array.from({ length: t.stars }).map((_, j) => <span key={j} className="text-yellow-400 text-lg">★</span>)}</div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-yellow-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm">{t.name[0]}</div>
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}