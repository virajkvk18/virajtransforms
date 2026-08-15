import { Footer, MobileStickyCTA, Navbar, PrimaryButton, WhatsAppButton } from './components/ui.jsx'

const goals = [
  ['FAT LOSS', 'Training focused on improving fitness and supporting a sustainable fat-loss journey.'],
  ['MUSCLE GAIN', 'Structured resistance training focused on building strength and muscle.'],
  ['STRENGTH', 'Build strength with guidance informed by Viraj’s competitive powerlifting experience.'],
  ['GENERAL FITNESS', 'For people who want to become fitter, stronger and more capable.'],
  ['BEGINNER FITNESS', 'For people who are new to structured gym training and want a clear place to start.'],
]
const included = ['Guided training', 'Exercise demonstrations', 'Form correction', 'Goal-oriented training', 'Accountability', 'Motivation', 'Flexible scheduling', 'WhatsApp communication']

export default function Training({ onTrial, onContact }) {
  return <main className="training-page"><Navbar onTrial={onTrial} />
    <section className="training-hero" aria-labelledby="training-page-title"><p className="eyebrow"><span></span>UNIX GYM · AADHARTAL, JABALPUR</p><h1 id="training-page-title">PERSONAL TRAINING<br /><em>THAT FITS YOUR GOAL.</em></h1><p>The purpose is not simply to give someone exercises. It is to provide guidance, accountability, consistency and goal-oriented training.</p><div><PrimaryButton onClick={onTrial}>Book ₹149 trial <i>↗</i></PrimaryButton><WhatsAppButton onClick={onContact} /></div></section>
    <section className="training-goals" aria-labelledby="training-goals-title"><div className="training-goals-heading"><p className="eyebrow"><span></span>Goal-oriented coaching</p><h2 id="training-goals-title">START WHERE<br /><em>YOU ARE.</em></h2></div><div className="training-goal-list">{goals.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p><i>↗</i></article>)}</div></section>
    <section className="online-coaching" aria-labelledby="online-coaching-title"><div><p className="eyebrow"><span></span>Train from anywhere</p><h2 id="online-coaching-title">ONLINE TRAINING<br /><em>& COACHING.</em></h2><p>Online coaching is also available for clients who want guidance, accountability and goal-oriented training from wherever they train.</p></div><div><p className="online-plan-note">The same monthly plans are available online.</p><div className="online-plan-list"><span>Starter PT<br /><b>₹1,999/month</b></span><span>Personal 1:1<br /><b>₹2,499/month</b></span><span>Premium 1:1<br /><b>₹3,499/month</b></span></div><a className="button button-primary" href="/pricing">Explore online plans <i>↗</i></a></div></section>
    <section className="what-you-get"><div><p className="eyebrow"><span></span>What you get</p><h2>GUIDANCE THAT<br /><em>STAYS WITH YOU.</em></h2><p>Practical support in the gym, with clear communication around your training.</p></div><div className="included-grid">{included.map((item, index) => <article key={item}><b>0{index + 1}</b><span>{item}</span><i>+</i></article>)}</div></section>
    <section className="training-end"><p className="eyebrow"><span></span>One session can be a start</p><h2>LET’S TRAIN<br /><em>WITH DIRECTION.</em></h2><div><PrimaryButton onClick={onTrial}>Book ₹149 trial <i>↗</i></PrimaryButton><WhatsAppButton onClick={onContact} /></div></section>
    <Footer /><MobileStickyCTA onTrial={onTrial} onContact={onContact} />
  </main>
}
