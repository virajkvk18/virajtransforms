import { Footer, MobileStickyCTA, Navbar, PrimaryButton, WhatsAppButton } from './components/ui.jsx'

const achievements = [['01', '10× GOLD MEDALIST', 'Competition achievement'], ['02', '1× JABALPUR STRONGEST SUB-JUNIOR', 'Strength competition achievement'], ['03', 'DISTRICT-LEVEL EXPERIENCE', 'Competitive powerlifting'], ['04', 'STATE-LEVEL EXPERIENCE', 'Competitive powerlifting']]

export default function Journey({ onTrial, onContact }) {
  return <main className="journey-page"><Navbar onTrial={onTrial} />
    <section className="journey-hero" aria-labelledby="journey-title"><p className="eyebrow"><span></span>Viraj’s powerlifting journey</p><h1 id="journey-title">BUILT<br /><em>UNDER THE BAR.</em></h1><p>4+ years of competitive powerlifting.</p><img className="journey-hero-media real-media" src="/images/viraj-deadlift-competition.jpeg" alt="Viraj Kumar Vishwakarma competing in a deadlift event" fetchPriority="high" decoding="async" /></section>
    <section className="journey-intro"><p>Powerlifting is where preparation becomes visible: a consistent routine, a deliberate lift and the willingness to keep learning. It is a part of Viraj’s training experience — and a foundation for the way he coaches.</p></section>
    <section className="achievement-timeline" aria-label="Powerlifting achievements"><div className="timeline-title"><p className="eyebrow"><span></span>Competition record</p><h2>THE WORK<br /><em>SHOWS UP.</em></h2></div><div className="timeline-list">{achievements.map(([number, title, label]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{label}</p></div><i>↗</i></article>)}</div></section>
    <section className="media-reserve" aria-label="Viraj's competition and training media"><img className="media-large real-media" src="/images/viraj-deadlift-training.jpeg" alt="Viraj Kumar Vishwakarma training a deadlift at UNIX GYM" loading="lazy" decoding="async" /><div className="media-stack"><img className="real-media" src="/images/viraj-medal.jpeg" alt="Viraj's first-prize deadlift championship medal and award" loading="lazy" decoding="async" /><div className="photo-placeholder"><span>TRAINING / LIFTING VIDEOS<br />TO BE ADDED</span></div><div className="photo-placeholder"><span>COMPETITION FOOTAGE<br />TO BE ADDED</span></div></div></section>
    <section className="journey-cta"><p className="eyebrow"><span></span>Bring direction to your training</p><h2>TRAIN WITH<br /><em>VIRAJ.</em></h2><div><PrimaryButton onClick={onTrial}>Book ₹149 trial <i>↗</i></PrimaryButton><WhatsAppButton onClick={onContact}>Train with Viraj</WhatsAppButton></div></section>
    <Footer /><MobileStickyCTA onTrial={onTrial} onContact={onContact} />
  </main>
}
