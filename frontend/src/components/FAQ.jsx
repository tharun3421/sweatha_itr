import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  { q: 'What is ITR and why do I need to file it?', a: 'ITR (Income Tax Return) is a form used to report your income and tax details to the IT Department. Filing is mandatory if income exceeds the basic exemption limit, and it helps you claim refunds, apply for loans, and maintain financial records.' },
  { q: 'What is the last date to file ITR for FY 2024-25?', a: 'The standard deadline for individuals (without audit) is July 31, 2025. Late filing is possible until December 31 with a penalty of ₹5,000 (₹1,000 if income is below ₹5 lakh). File early to avoid rush and errors.' },
  { q: 'Do I need to be physically present to file?', a: 'No! Our entire process is digital. Share documents via WhatsApp or email, we file on your behalf, and you receive your acknowledgment receipt digitally — without stepping out.' },
  { q: 'How long does it take to get the refund?', a: 'Typically 7–21 business days after filing, depending on the IT Department processing time. We provide refund tracking support throughout.' },
  { q: 'Is my financial data safe with you?', a: 'Absolutely. All client data is treated with highest confidentiality. Documents are used solely for filing and are never shared with any third party.' },
  { q: 'What if I have income from multiple sources?', a: 'We handle ITR for salary, house property, interest income, and more (ITR-1 & ITR-2). For complex cases with business income, contact us directly for a custom solution.' },
  { q: 'When do I pay the 8% service fee?', a: 'The 8% fee applies only to existing filers receiving a refund, and you pay after the refund hits your bank. New filers pay the flat ₹499 upfront. No hidden fees.' },
]

function FAQItem({ item }) {
  const [open, setOpen] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (!bodyRef.current) return

    if (open) {
      gsap.fromTo(
        bodyRef.current,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.35, ease: 'power2.out' }
      )
    } else {
      gsap.to(bodyRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in'
      })
    }
  }, [open])

  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
      open ? 'border-yellow-300 bg-amber-50/40' : 'border-gray-100 bg-white hover:border-gray-200'
    }`}>
      
      <button
        className="w-full text-left flex items-center justify-between gap-4 px-6 py-5"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-gray-700 text-sm leading-relaxed">
          {item.q}
        </span>

        <span className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
          open ? 'bg-yellow-500 text-white rotate-45' : 'bg-gray-100 text-gray-500'
        }`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
          </svg>
        </span>
      </button>

      <div
        ref={bodyRef}
        style={{ height: 0, overflow: 'hidden', opacity: 0 }}
      >
        <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
          {item.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return

    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    )
  }, [])

  return (
    <section id="faq" className="py-28 bg-linear-to-b from-amber-50/20 to-white">
      <div className="max-w-4xl mx-auto px-6" ref={sectionRef}>

        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-yellow-600 mb-4">
            ✦ Got Questions?
          </p>

          <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-800 mb-4">
            Frequently Asked
          </h2>

          <div className="w-16 h-0.5 bg-linear-to-r from-transparent via-yellow-400 to-transparent mx-auto" />
        </div>

        <div className="space-y-3">
          {faqs.map((item, i) => (
            <FAQItem key={i} item={item} />
          ))}
        </div>

      <div className="mt-12 text-center relative overflow-hidden rounded-3xl px-8 py-10 border border-white/40 bg-white/70 backdrop-blur-xl shadow-xl">

  {/* subtle glow */}
  <div className="absolute -top-10 -right-10 w-40 h-40  bg-green-400/10  blur-2xl rounded-full" />
  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-400/20 blur-2xl rounded-full" />

  <div className="relative z-10">
    <p className="text-gray-600 mb-4 text-sm">
      Still have questions? We're just a call away.
    </p>

    <a
      href="tel:+919963869950"
      className="inline-flex items-center gap-3 bg-linear-to-r from-gray-900 to-gray-800 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
    >
      <span className="text-lg">📞</span>
      +91 9963869950
    </a>
  </div>
</div>
        

      </div>
    </section>
  )
}