import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const steps = [
  { step: '01', icon: '📞', title: 'Get in Touch', desc: 'Call or WhatsApp us at +91 9963869950. We guide you on documents needed for your filing type.', color: 'from-yellow-50 to-amber-50', border: 'border-yellow-100', accent: 'text-yellow-600' },
  { step: '02', icon: '📤', title: 'Share Documents', desc: 'Send Form 16 and supporting documents via WhatsApp or email. We handle everything confidentially.', color: 'from-blue-50 to-indigo-50', border: 'border-blue-100', accent: 'text-blue-600' },
  { step: '03', icon: '🔍', title: 'We Review & Compute', desc: 'Our experts review your documents, calculate tax liability or refund, and prepare your ITR accurately.', color: 'from-purple-50 to-violet-50', border: 'border-purple-100', accent: 'text-purple-600' },
  { step: '04', icon: '✅', title: 'Filing & Confirmation', desc: 'We file your ITR on the official govt portal and send you the acknowledgment receipt instantly.', color: 'from-green-50 to-emerald-50', border: 'border-green-100', accent: 'text-green-600' },
]

export default function Process() {
  const stepsRef = useRef([])

  useEffect(() => {
    stepsRef.current.forEach((el, i) => {
      if (!el) return
      gsap.fromTo(el, { opacity: 0, x: i % 2 === 0 ? -40 : 40 }, {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: i * 0.1,
        scrollTrigger: { trigger: el, start: 'top 85%' }
      })
    })
  }, [])

  return (
    <section id="process" className="py-28 bg-linear-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-yellow-600 mb-4">✦ Simple & Clear</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-800 mb-4">How It Works</h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto">Four simple steps — quick, painless, and completely stress-free.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={i} ref={el => stepsRef.current[i] = el}
              className={`relative bg-linear-to-br ${s.color} border ${s.border} rounded-3xl p-6 card-hover opacity-0`}>
              <span className={`font-display text-6xl font-bold ${s.accent} opacity-10 absolute top-4 right-6 leading-none`}>{s.step}</span>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm mb-4">{s.icon}</div>
              <h3 className="font-semibold text-gray-800 text-lg mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-6 py-4 shadow-sm">
            <span className="text-2xl">⏱️</span>
            <p className="text-sm text-gray-600"><span className="font-semibold text-gray-800">Average filing time:</span> Same day when documents submitted before 2 PM</p>
          </div>
        </div>
      </div>
    </section>
  )
}