import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function Pricing() {
  const [refundAmount, setRefundAmount] = useState(40000)
  const sectionRef = useRef([])
  const serviceFee = Math.round(refundAmount * 0.08)
  const youKeep = refundAmount - serviceFee

  useEffect(() => {
    gsap.fromTo(sectionRef.current, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
    })
  }, [])

  return (
    <section id="pricing" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-yellow-600 mb-4">✦ Transparent Pricing</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-800 mb-4">Simple, Fair Fees</h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto">No hidden charges. No surprises. Pay only what's fair.</p>
        </div>
        <div ref={sectionRef} className="grid md:grid-cols-2 gap-10 items-start opacity-0">
          <div className="space-y-6">
            <div className="relative bg-linear-to-br from-yellow-50 to-amber-50 border-2 border-yellow-200 rounded-3xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 bg-yellow-500 text-white text-xs font-bold px-4 py-2 rounded-bl-2xl">FIRST TIME</div>
              <p className="text-xs text-yellow-700 font-semibold uppercase tracking-widest mb-3">New Tax Payer</p>
              <div className="flex items-end gap-1 mb-2">
                <span className="font-display text-5xl font-bold text-gray-800">₹499</span>
                <span className="text-gray-400 mb-1.5">flat fee</span>
              </div>
              <p className="text-gray-500 text-sm mb-6">One-time registration and ITR filing for first-time filers.</p>
              <ul className="space-y-2.5 text-sm text-gray-600">
                {['ITR-1 / ITR-2 filing', 'PAN–Aadhaar linking check', 'e-Verification support', 'Acknowledgment receipt', 'WhatsApp support'].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-yellow-500">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative bg-linear-to-br from-gray-900 to-gray-800 border-2 border-gray-700 rounded-3xl p-8 overflow-hidden text-white">
              <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-4 py-2 rounded-bl-2xl">RETURNING</div>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mb-3">Existing Tax Payer</p>
              <div className="flex items-end gap-1 mb-2">
                <span className="font-display text-5xl font-bold text-white">8%</span>
                <span className="text-gray-400 mb-1.5">of refund</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">We earn only when you get your refund — performance-based.</p>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {['Priority filing slot', 'Deduction maximization review', 'Refund tracking support', 'Multi-year filing available', 'Dedicated relationship manager'].map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="text-green-400">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* Calculator */}
          <div className="bg-linear-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-xl">🧮</div>
              <div>
                <h3 className="font-semibold text-gray-800">Fee Calculator</h3>
                <p className="text-xs text-gray-400">See exactly what you'll pay</p>
              </div>
            </div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Expected Refund Amount</label>
            <div className="relative mb-2">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₹</span>
              <input type="number" value={refundAmount}
                onChange={e => setRefundAmount(Number(e.target.value))}
                className="w-full bg-white border border-blue-200 rounded-2xl pl-8 pr-4 py-3 text-gray-800 font-semibold text-lg focus:outline-none focus:ring-2 focus:ring-blue-300" />
            </div>
            <input type="range" min="1000" max="200000" step="1000" value={refundAmount}
              onChange={e => setRefundAmount(Number(e.target.value))}
              className="w-full mb-8 accent-blue-500" />
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-white rounded-2xl px-5 py-4 border border-blue-100">
                <span className="text-sm text-gray-500">Your Refund</span>
                <span className="font-display text-lg font-bold text-gray-800">₹{refundAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center bg-red-50 rounded-2xl px-5 py-4 border border-red-100">
                <span className="text-sm text-red-500">Service Fee (8%)</span>
                <span className="font-display text-lg font-bold text-red-600">₹{serviceFee.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center bg-green-50 rounded-2xl px-5 py-4 border border-green-200">
                <span className="text-sm text-green-600 font-medium">You Keep</span>
                <span className="font-display text-2xl font-bold text-green-700">₹{youKeep.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">Fee collected only after you receive your refund.</p>
          </div>
        </div>
      </div>
    </section>
  )
}