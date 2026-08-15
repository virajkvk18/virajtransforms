import { useEffect, useRef, useState } from 'react'
import { CallButton, Footer, MobileStickyCTA, Navbar, PrimaryButton, WhatsAppButton } from './components/ui.jsx'

const steps = [
  ['01', 'CONSISTENCY', 'BUILD THE HABIT.', 'Results become possible when training becomes consistent. The focus is on helping you show up regularly and build a routine you can actually maintain.'],
  ['02', 'GUIDANCE', 'KNOW WHAT TO DO.', 'Clear exercise selection, better technique, a practical training structure and guidance built around the goal you care about.'],
  ['03', 'ACCOUNTABILITY', 'DON’T TRAIN ALONE.', 'Motivation comes and goes. Accountability helps you keep moving when motivation is not enough.'],
  ['04', 'PROGRESSION', 'TRAIN WITH DIRECTION.', 'Training should have a purpose — not random exercises from one day to the next. Every session has a direction.'],
]

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return undefined }
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible(true), { threshold: 0.16 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

function Reveal({ children, className = '' }) {
  const [ref, visible] = useReveal()
  return <div ref={ref} className={`approach-reveal ${visible ? 'is-revealed' : ''} ${className}`}>{children}</div>
}

export default function Approach({ onTrial, onContact }) {
  return <main className="approach-page">
    <Navbar onTrial={onTrial} />
    <section className="approach-hero" aria-labelledby="approach-page-title"><p className="eyebrow"><span></span>Personal training, with purpose</p><h1 id="approach-page-title">THE VIRAJ<br /><em>APPROACH.</em></h1><p>Consistency first. Results follow.</p><a href="#approach-steps" className="approach-scroll">Scroll to explore <span>↓</span></a></section>
    <section className="approach-steps" id="approach-steps" aria-label="The Viraj Approach in six steps">
      {steps.map(([number, label, title, copy], index) => <Reveal className="approach-step" key={number}><div className="step-marker"><span>{number}</span><i></i></div><div className="step-index">{label}</div><div className="step-content"><h2>{title}</h2><p>{copy}</p>{index === 1 && <div className="guidance-list"><span>Exercise selection</span><span>Technique</span><span>Training structure</span><span>Goal-oriented guidance</span></div>}</div></Reveal>)}
      <Reveal className="approach-step goals-step"><div className="step-marker"><span>05</span><i></i></div><div className="step-index">YOUR GOAL</div><div className="step-content"><h2>TRAIN FOR WHAT<br />YOU WANT.</h2><div className="approach-goals"><span>Fat Loss</span><span>Muscle Gain</span><span>Strength</span><span>General Fitness</span><span>Beginner Fitness</span></div></div></Reveal>
    </section>
    <Reveal className="partner-section"><p className="eyebrow"><span></span>Your training partner</p><h2>DON’T HAVE A<br />GYM BRO?</h2><h3>I’LL BE THERE.</h3><p>Personal guidance, a bit of push when you need it, and someone invested in helping you keep the promise you made to yourself.</p><PrimaryButton onClick={onTrial}>Book ₹149 trial <i>↗</i></PrimaryButton></Reveal>
    <section className="approach-contact"><p>Ready to make your next session count?</p><div><PrimaryButton onClick={onTrial}>Book ₹149 trial <i>↗</i></PrimaryButton><WhatsAppButton onClick={onContact} /><CallButton onClick={onContact} /></div></section>
    <Footer />
    <MobileStickyCTA onTrial={onTrial} onContact={onContact} />
  </main>
}
