import { useEffect, useRef, useState } from 'react'
import { BottomSheet, CallButton, Footer, MobileStickyCTA, Navbar, PrimaryButton, SecondaryButton, WhatsAppButton, whatsappLink } from './components/ui.jsx'
import Approach from './Approach.jsx'
import About from './About.jsx'
import Journey from './Journey.jsx'
import Training from './Training.jsx'
import Pricing from './Pricing.jsx'
import Results from './Results.jsx'
import Contact from './Contact.jsx'
import TrainerImage from './components/TrainerImage.jsx'

const goals = [
  ['◒', 'Fat Loss'], ['◐', 'Muscle Gain'], ['↗', 'Strength'], ['◎', 'General Fitness'], ['◌', 'Beginner Fitness'], ['∞', 'Consistency'],
]
const starterFeatures = ['Guided gym sessions', 'Form correction', 'Motivation & accountability']
const personalFeatures = ['One-to-one coaching', 'Goal-based training', 'WhatsApp support']

function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [monthlyPlan, setMonthlyPlan] = useState(null)
  const [trialInfoOpen, setTrialInfoOpen] = useState(false)
  const [approachOpen, setApproachOpen] = useState(false)
  const [resultOpen, setResultOpen] = useState(false)
  const [offerOpen, setOfferOpen] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState('Fat Loss')
  const [hasInteracted, setHasInteracted] = useState(false)
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => { const updatePath = () => setPath(window.location.pathname); window.addEventListener('popstate', updatePath); return () => window.removeEventListener('popstate', updatePath) }, [])

  useEffect(() => {
    if (sessionStorage.getItem('viraj-approach-dismissed') || sessionStorage.getItem('viraj-result-dismissed')) return
    const timer = window.setTimeout(() => !hasInteracted && !resultOpen && setApproachOpen(true), 20000)
    return () => window.clearTimeout(timer)
  }, [hasInteracted, resultOpen])

  useEffect(() => {
    if (path !== '/' || sessionStorage.getItem('viraj-result-dismissed')) return
    const timer = window.setTimeout(() => {
      if (!hasInteracted && !approachOpen && !trialInfoOpen && !bookingOpen) setResultOpen(true)
    }, 5000)
    return () => window.clearTimeout(timer)
  }, [approachOpen, bookingOpen, hasInteracted, path, trialInfoOpen])

  const openTrial = () => { setHasInteracted(true); setTrialInfoOpen(true) }
  const openMonthlyPlan = plan => { setHasInteracted(true); setMonthlyPlan(plan) }
  const beginBooking = () => { setTrialInfoOpen(false); setBookingOpen(true) }
  const markContact = () => setHasInteracted(true)
  const dismissApproach = () => { sessionStorage.setItem('viraj-approach-dismissed', 'true'); setApproachOpen(false) }
  const dismissResult = () => { sessionStorage.setItem('viraj-result-dismissed', 'true'); setResultOpen(false); window.setTimeout(() => { if (window.location.pathname === '/' && !sessionStorage.getItem('viraj-offer-dismissed')) setOfferOpen(true) }, 220) }
  const dismissOffer = () => { sessionStorage.setItem('viraj-offer-dismissed', 'true'); setOfferOpen(false); window.setTimeout(() => { if (window.location.pathname === '/' && !sessionStorage.getItem('viraj-approach-dismissed')) setApproachOpen(true) }, 10000) }
  const modalLayer = <>{trialInfoOpen && <TrialIntro onClose={() => setTrialInfoOpen(false)} onBook={beginBooking} />}{bookingOpen && <BookingModal initialGoal={selectedGoal} onClose={() => setBookingOpen(false)} />}{monthlyPlan && <MonthlyPlanModal plan={monthlyPlan} initialGoal={selectedGoal} onClose={() => setMonthlyPlan(null)} />}{approachOpen && <ApproachSheet onClose={dismissApproach} onSee={() => { dismissApproach(); window.history.pushState({}, '', '/approach'); window.dispatchEvent(new PopStateEvent('popstate')); window.scrollTo(0, 0) }} />}{resultOpen && <HoneyResultPopup onClose={dismissResult} />}{offerOpen && <OfferSheet onClose={dismissOffer} />}</>

  if (path === '/approach') return <><Approach onTrial={openTrial} onContact={markContact} />{modalLayer}</>
  if (path === '/about') return <><About onTrial={openTrial} onContact={markContact} />{modalLayer}</>
  if (path === '/journey') return <><Journey onTrial={openTrial} onContact={markContact} />{modalLayer}</>
  if (path === '/training') return <><Training onTrial={openTrial} onContact={markContact} />{modalLayer}</>
  if (path === '/pricing') return <><Pricing onTrial={openTrial} onPlan={openMonthlyPlan} onContact={markContact} />{modalLayer}</>
  if (path === '/results') return <><Results onTrial={openTrial} onContact={markContact} />{modalLayer}</>
  if (path === '/contact') return <><Contact onTrial={openTrial} onContact={markContact} />{modalLayer}</>

  return <main>
    <Navbar onTrial={openTrial} />

    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span></span>VIRAJ TRANSFORMS</p>
        <p className="hero-kicker">Personal Training · Jabalpur</p>
        <a className="hero-offer" href="/pricing"><b>30% OFF</b><span>Monthly personal training plans</span><i>↗</i></a>
        <h1 id="hero-title">CONSISTENCY FIRST.<br /><em>RESULTS FOLLOW.</em></h1>
        <p className="hero-intro">Personal training for fat loss, muscle gain, strength and general fitness — with guidance, accountability and a training partner who keeps you moving forward.</p>
        <div className="hero-actions"><PrimaryButton onClick={openTrial}>Book ₹149 trial <i>↗</i></PrimaryButton><WhatsAppButton className="hero-whatsapp" onClick={markContact}>WhatsApp Viraj</WhatsAppButton><CallButton className="hero-call" onClick={markContact}>Call Viraj</CallButton></div>
        <a className="mobile-pricing-prompt" href="/pricing" aria-label="Check personal training pricing"><span><b>30% OFF · Plans from ₹1,999</b><small>Compare Starter, Personal 1:1 & Premium</small></span><strong>Check pricing <i>↗</i></strong></a>
        <div className="hero-meta"><p className="location-line"><span className="location-dot">●</span>UNIX GYM · AADHARTAL, JABALPUR</p><a href="https://instagram.com/virajtransforms" target="_blank" rel="noreferrer" onClick={markContact}>@virajtransforms ↗</a></div>
      </div>
        <div className="hero-visual" aria-label="Viraj training at UNIX GYM">
        <div className="visual-glow"></div><div className="hero-dumbbell-decoration" aria-hidden="true"><DumbbellMark /></div><TrainerImage className="hero-photo" src="/images/viraj-gym-portrait.jpeg" alt="Viraj Kumar Vishwakarma training at UNIX GYM" priority />
        <div className="achievement-chip"><strong>10×</strong><span>Gold<br />Medalist</span></div><div className="hero-caption"><span>TRAIN WITH PURPOSE</span><b>01 / 01</b></div>
      </div><a className="scroll-cue" href="#goals"><span></span>Explore</a>
    </section>

    <section className="proof-strip reveal" aria-label="Trainer experience">
      <Metric value="5+" label={<>Years in<br />fitness</>} /><Metric value="2+" label={<>Years personal<br />training</>} /><Metric value="4+" label={<>Years competitive<br />powerlifting</>} /><Metric value="10×" label={<>Gold<br />medalist</>} />
    </section>

    <section className="training-cues" aria-label="The Viraj training system"><div className="training-cue-mark" aria-hidden="true"><DumbbellMark /></div><div><b>01</b><span>Show up</span></div><i aria-hidden="true"></i><div><b>02</b><span>Train with purpose</span></div><i aria-hidden="true"></i><div><b>03</b><span>Keep progressing</span></div></section>

    <section className="section goals-section" id="goals" aria-labelledby="goals-title">
      <div className="section-heading"><p className="eyebrow"><span></span>Train for your goal</p><h2 id="goals-title">WHAT ARE YOU<br /><em>TRAINING FOR?</em></h2></div>
      <div className="goals-grid goal-selector" aria-label="Select a training goal">{goals.map(([icon, goal], index) => <button type="button" className={`goal-card ${selectedGoal === goal ? 'is-selected' : ''}`} key={goal} aria-pressed={selectedGoal === goal} onClick={() => setSelectedGoal(goal)}><span className="goal-icon" aria-hidden="true">{icon}</span><span className="card-number">0{index + 1}</span><strong>{goal}</strong><span className="arrow" aria-hidden="true">↗</span></button>)}</div>
      <div className="goal-cta"><p>Selected goal: <strong>{selectedGoal}</strong></p><PrimaryButton onClick={() => window.open(whatsappLink(`Hi Viraj, I found your website and my main goal is ${selectedGoal}. I'd like to know about personal training.`), '_blank', 'noopener,noreferrer')}>Talk to Viraj about this goal <i>↗</i></PrimaryButton></div>
    </section>

    <section className="why-section" id="approach" aria-labelledby="why-title"><img className="why-image real-media" src="/images/viraj-deadlift-training.jpeg" alt="Viraj Kumar Vishwakarma training a deadlift at UNIX GYM" loading="lazy" decoding="async" /><div className="why-copy"><p className="eyebrow"><span></span>The Viraj approach</p><h2 id="why-title">MORE THAN<br /><em>A WORKOUT.</em></h2><p>A workout plan is easy to find. Consistency, accountability and proper guidance are harder.</p><p>Viraj focuses on helping clients show up, train correctly, stay accountable and progress toward a specific goal.</p><button className="text-link button-reset" type="button" onClick={() => document.querySelector('#training')?.scrollIntoView({ behavior: 'smooth' })}>See my approach <i>↘</i></button></div></section>

    <section className="powerlifting-section" id="powerlifting" aria-labelledby="power-title"><div className="power-copy"><div className="power-dumbbell" aria-hidden="true"><DumbbellMark /></div><p className="eyebrow"><span></span>Competitive experience</p><h2 id="power-title">TRAIN WITH SOMEONE<br /><em>WHO TRAINS TOO.</em></h2><div className="power-stats"><div><strong>4+</strong><span>Years competitive powerlifting</span></div><div><strong>10×</strong><span>Gold medalist</span></div><div><strong>1×</strong><span>Jabalpur strongest sub-junior</span></div><div><strong>District & state</strong><span>Level competition experience</span></div></div></div><CompetitionVideo /></section>

    <section className="section training-section" id="training" aria-labelledby="training-title"><div className="section-heading"><p className="eyebrow"><span></span>Personal training</p><h2 id="training-title">YOUR GOAL. YOUR TRAINING.<br /><em>YOUR COACH.</em></h2></div><div className="training-grid"><p>Generic gym training can leave you guessing. Personal guidance helps you train with more clarity, confidence and consistency.</p><ul>{['Exercise guidance', 'Form correction', 'Goal-based training', 'Accountability', 'Motivation', 'Flexible training schedule', 'WhatsApp support'].map((item, index) => <li key={item}><b>0{index + 1}</b>{item}</li>)}</ul></div><PrimaryButton onClick={() => document.querySelector('#plans')?.scrollIntoView({ behavior: 'smooth' })}>View training options <i>↗</i></PrimaryButton></section>

    <section className="premium-teaser" aria-labelledby="premium-teaser-title"><div><p className="eyebrow"><span></span>Premium 1:1 coaching</p><h2 id="premium-teaser-title">WANT MORE<br /><em>PERSONALIZED ATTENTION?</em></h2><p><strong>Premium 1:1 Coaching — ₹3,499/month</strong>Closer guidance. More accountability. More personalized progression.</p></div><a className="button button-primary" href="/pricing">Explore premium coaching <i>↗</i></a></section>

    <section className="section plans-section" id="plans" aria-labelledby="plans-title"><div className="section-heading plans-heading"><div><p className="eyebrow"><span></span>Simple, clear pricing</p><h2 id="plans-title">CHOOSE YOUR<br /><em>STARTING POINT.</em></h2></div><p>Focused coaching, without confusing packages.</p></div><div className="plans-grid"><Plan name="STARTER PT" price="1,999" originalPrice="2,856" description="Guidance, consistency and accountability." features={starterFeatures} onPlan={openMonthlyPlan} /><Plan featured name="PERSONAL 1:1" price="2,499" originalPrice="3,570" description="One-to-one coaching with Viraj." features={personalFeatures} onPlan={openMonthlyPlan} /><article className="trial-card"><p className="eyebrow"><span></span>Start small</p><h3>MEET. TRAIN.<br />DECIDE.</h3><p>One focused session before committing to a plan.</p><div><strong>₹149</strong><span>Trial session</span></div><button className="text-link button-reset" type="button" onClick={openTrial}>Book your session <i>↗</i></button></article></div><p className="pricing-note">₹149 trial fee is adjusted against the first month if you continue. Gym membership is separate. &nbsp; PT fees are non-refundable.</p></section>

    <section className="client-section honey-home" id="results" aria-labelledby="results-title"><div><p className="eyebrow"><span></span>Client result</p><h2 id="results-title">READY TO<br /><em>TRANSFORM?</em></h2><p>See Honey Koshta’s approved progress through consistent training. The journey is still ongoing, with daily effort.</p><HoneyTimeline /><a className="button button-outline" href="/results">See Honey’s result <i>↗</i></a></div><div className="honey-home-gallery" aria-label="Honey Koshta before and after photos"><figure><img src="/images/honey-before.jpeg" alt="Honey Koshta before beginning training in March 2026" loading="lazy" decoding="async" /><figcaption>Before · March 2026</figcaption></figure><figure><HoneyAfterImage /><figcaption>After · July 2026</figcaption></figure></div></section>

    <FinalCTA onTrial={openTrial} onContact={markContact} />
    <Footer />
    <MobileStickyCTA onTrial={openTrial} onContact={markContact} />
    {modalLayer}
  </main>
}

function Metric({ value, label }) { return <div><AnimatedStat value={value} /><span>{label}</span></div> }
function DumbbellMark() { return <svg viewBox="0 0 240 80" fill="none" aria-hidden="true"><path d="M70 34h100M70 46h100" stroke="currentColor" strokeWidth="7" strokeLinecap="round" /><path d="M49 17v46M31 24v32M191 17v46M209 24v32" stroke="currentColor" strokeWidth="12" strokeLinecap="round" /><path d="M58 25v30M182 25v30" stroke="currentColor" strokeWidth="15" strokeLinecap="round" /></svg> }
function CompetitionVideo() { const [muted, setMuted] = useState(true); const videoRef = useRef(null); const toggleSound = () => { const nextMuted = !muted; setMuted(nextMuted); if (videoRef.current) { videoRef.current.muted = nextMuted; videoRef.current.play().catch(() => {}) } }; return <figure className="competition-video"><video ref={videoRef} autoPlay loop muted={muted} playsInline preload="metadata" poster="/images/viraj-deadlift-competition.jpeg" aria-label="Viraj Kumar Vishwakarma competing in powerlifting"><source src="/media/viraj-competition-lift.mp4" type="video/mp4" />Your browser does not support video playback.</video><button className="video-sound-toggle" type="button" onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? 'Unmute competition video' : 'Mute competition video'}>{muted ? 'Unmute' : 'Mute'}</button></figure> }
function AnimatedStat({ value }) { const ref = useRef(null); const [display, setDisplay] = useState('0'); useEffect(() => { const numeric = Number.parseInt(value, 10); const suffix = value.replace(String(numeric), ''); const finish = () => setDisplay(`${numeric}${suffix}`); if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return undefined } const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) return; observer.disconnect(); const start = performance.now(); const duration = 480; const tick = now => { const progress = Math.min((now - start) / duration, 1); setDisplay(`${Math.round(numeric * (1 - Math.pow(1 - progress, 3)))}${suffix}`); if (progress < 1) requestAnimationFrame(tick) }; requestAnimationFrame(tick) }, { threshold: .6 }); observer.observe(ref.current); return () => observer.disconnect() }, [value]); return <strong ref={ref}>{display}</strong> }
function Plan({ name, price, originalPrice, description, features, featured, onPlan }) { return <article className={`plan-card ${featured ? 'featured' : ''}`}>{featured && <div className="popular">Recommended</div>}<p className="plan-label">{name}</p><p className="plan-for">{description}</p><div className="price-offer"><span className="discount-badge">30% off</span><span className="was-price">₹{originalPrice}</span></div><p className="price"><span>₹</span>{price}<small>/ month</small></p><p className="plan-adjustment">₹149 trial fee adjusted from your first month if you continue.</p><ul>{features.map(item => <li key={item}>✓ <span>{item}</span></li>)}</ul><PrimaryButton onClick={() => onPlan({ name, price })}>{featured ? 'Enquire for 1:1' : 'Choose starter'} <i>↗</i></PrimaryButton></article> }
function FinalCTA({ onTrial, onContact }) { return <section className="final-cta" id="contact" aria-labelledby="cta-title"><p className="eyebrow"><span></span>UNIX GYM · AADHARTAL, JABALPUR</p><h2 id="cta-title">READY<br /><em>TO START?</em></h2><p>You don’t need to wait for motivation.<br />Start with consistency.</p><div><PrimaryButton onClick={onTrial}>Book ₹149 trial <i>↗</i></PrimaryButton><WhatsAppButton onClick={onContact} /><CallButton onClick={onContact} /></div></section> }
function TrialIntro({ onClose, onBook }) { return <BottomSheet onClose={onClose} label="What happens in your first trial session?"><p className="eyebrow"><span></span>Try before you commit</p><h2>WHAT HAPPENS IN<br /><em>YOUR FIRST SESSION?</em></h2><p className="trial-intro-copy">Experience how Viraj trains before committing to a monthly plan.</p><ol className="trial-steps"><li><b>01</b> Quick discussion about your goal.</li><li><b>02</b> Understand your current training level.</li><li><b>03</b> Guided workout.</li><li><b>04</b> Exercise and form guidance.</li><li><b>05</b> Discuss what training approach may suit you.</li></ol><PrimaryButton onClick={onBook}>Book my ₹149 session <i>↗</i></PrimaryButton></BottomSheet> }
function BookingModal({ initialGoal, onClose }) { const [form, setForm] = useState({ name: '', age: '', goal: initialGoal, time: '', message: '' }); const update = e => setForm({ ...form, [e.target.name]: e.target.value }); const submit = e => { e.preventDefault(); const message = `Hi Viraj, I want to book the ₹149 trial personal training session.\n\nName: ${form.name}\n\nAge: ${form.age}\n\nGoal: ${form.goal}\n\nPreferred time: ${form.time}\n\nMessage: ${form.message || '—'}`; window.open(whatsappLink(message), '_blank', 'noopener,noreferrer'); onClose() }; return <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}><section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" tabIndex="-1" onKeyDown={e => e.key === 'Escape' && onClose()}><button className="close-button" type="button" onClick={onClose} aria-label="Close booking form" autoFocus>×</button><p className="eyebrow"><span></span>₹149 trial session</p><h2 id="booking-title">LET’S FIND A TIME<br /><em>THAT WORKS.</em></h2><p className="form-intro">Share a few details. Viraj will personally confirm your session on WhatsApp.</p><form onSubmit={submit}><label>Name<input name="name" required value={form.name} onChange={update} autoComplete="name" /></label><label>Age<input name="age" required type="number" min="13" max="100" value={form.age} onChange={update} /></label><label>Fitness goal<select name="goal" value={form.goal} onChange={update}>{goals.map(([, goal]) => <option key={goal}>{goal}</option>)}<option>Other</option></select></label><label>Preferred training time<input name="time" required placeholder="e.g. 7 AM – 8 AM" value={form.time} onChange={update} /></label><label>Anything else? <small>(optional)</small><textarea name="message" rows="2" value={form.message} onChange={update} /></label><PrimaryButton type="submit">Continue to WhatsApp <i>↗</i></PrimaryButton></form></section></div> }
function MonthlyPlanModal({ plan, initialGoal, onClose }) { const [form, setForm] = useState({ name: '', age: '', goal: initialGoal, time: '', message: '' }); const update = event => setForm({ ...form, [event.target.name]: event.target.value }); const submit = event => { event.preventDefault(); const message = `Hi Viraj, I am interested in the ${plan.name} monthly personal training plan (₹${plan.price}/month).\n\nName: ${form.name}\n\nAge: ${form.age}\n\nGoal: ${form.goal}\n\nPreferred time: ${form.time}\n\nMessage: ${form.message || '—'}\n\nI understand the ₹149 trial fee is adjusted against the first-month PT fee if I continue.`; window.open(whatsappLink(message), '_blank', 'noopener,noreferrer'); onClose() }; return <div className="modal-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && onClose()}><section className="booking-modal monthly-plan-modal" role="dialog" aria-modal="true" aria-labelledby="monthly-plan-title" tabIndex="-1" onKeyDown={event => event.key === 'Escape' && onClose()}><button className="close-button" type="button" onClick={onClose} aria-label="Close monthly plan enquiry" autoFocus>×</button><p className="eyebrow"><span></span>{plan.name} · ₹{plan.price}/month</p><h2 id="monthly-plan-title">START YOUR<br /><em>MONTHLY PLAN.</em></h2><p className="form-intro">Share your details and message Viraj directly on WhatsApp. If you have completed the ₹149 trial, that fee is adjusted against your first month.</p><form onSubmit={submit}><label>Name<input name="name" required value={form.name} onChange={update} autoComplete="name" /></label><label>Age<input name="age" required type="number" min="13" max="100" value={form.age} onChange={update} /></label><label>Fitness goal<select name="goal" value={form.goal} onChange={update}>{goals.map(([, goal]) => <option key={goal}>{goal}</option>)}<option>Other</option></select></label><label>Preferred training time<input name="time" required placeholder="e.g. 7 AM – 8 AM" value={form.time} onChange={update} /></label><label>Anything else? <small>(optional)</small><textarea name="message" rows="2" value={form.message} onChange={update} /></label><PrimaryButton type="submit">Send plan enquiry <i>↗</i></PrimaryButton></form></section></div> }
function ApproachSheet({ onClose, onSee }) { return <BottomSheet onClose={onClose} label="What makes Viraj different?"><p className="eyebrow"><span></span>A different approach</p><h2>WHAT MAKES VIRAJ<br /><em>DIFFERENT?</em></h2><p><strong>Consistency comes first. Results follow.</strong></p><p>Anyone can give you exercises. The goal here is to help you build consistency, train correctly, stay accountable and keep progressing toward what you actually want to achieve.</p><div><PrimaryButton onClick={onSee}>See my approach <i>↓</i></PrimaryButton><button className="button-reset muted-button" type="button" onClick={onClose}>Maybe later</button></div></BottomSheet> }

export default App

const honeyAfterPhotos = [
  ['/images/honey-after.jpeg', 'Honey Koshta after training, back pose'],
  ['/images/honey-after-front.jpeg', 'Honey Koshta after training at UNIX GYM'],
]

function HoneyAfterImage() { const [index, setIndex] = useState(0); useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined; const timer = window.setInterval(() => setIndex(current => (current + 1) % honeyAfterPhotos.length), 2800); return () => window.clearInterval(timer) }, []); const [src, alt] = honeyAfterPhotos[index]; return <img className="honey-after-switch" key={src} src={src} alt={alt} loading="lazy" decoding="async" /> }

function HoneyTimeline() { return <div className="honey-timeline" aria-label="Honey Koshta progress timeline"><div><b>March 2026</b><span>Before</span></div><i aria-hidden="true"></i><div><b>July 2026</b><span>Progress update</span></div><i aria-hidden="true"></i><div><b>Ongoing</b><span>Grinding daily</span></div></div> }

function HoneyResultPopup({ onClose }) { return <BottomSheet onClose={onClose} label="Honey Koshta's training result"><div className="honey-popup"><p className="eyebrow"><span></span>Client result</p><h2>READY TO<br /><em>TRANSFORM?</em></h2><p>See Honey Koshta’s approved progress through consistent training.</p><div className="honey-popup-images"><figure><img src="/images/honey-before.jpeg" alt="Honey Koshta before beginning training in March 2026" /><figcaption>Before · March 2026</figcaption></figure><figure><HoneyAfterImage /><figcaption>After · July 2026</figcaption></figure></div><HoneyTimeline /><p className="result-disclaimer">Individual results vary.</p><a className="button button-primary" href="/pricing" onClick={onClose}>Check packages <i>↗</i></a></div></BottomSheet> }
function OfferSheet({ onClose }) { return <BottomSheet onClose={onClose} label="30 percent off personal training packages"><div className="offer-sheet"><p className="eyebrow"><span></span>Limited-time offer</p><h2><em>30% OFF</em><br />GOING ON NOW.</h2><p>Choose the coaching support that fits your goal. Grab your monthly package now.</p><div className="offer-packages"><div><b>Starter PT</b><span>₹1,999 / month</span></div><div><b>Personal 1:1</b><span>₹2,499 / month</span></div><div><b>Premium 1:1</b><span>₹3,499 / month</span></div></div><a className="button button-primary" href="/pricing" onClick={onClose}>Check packages <i>↗</i></a><button className="button-reset muted-button" type="button" onClick={onClose}>Maybe later</button></div></BottomSheet> }
