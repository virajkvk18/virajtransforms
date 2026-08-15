import { CallButton, Footer, MobileStickyCTA, Navbar, PrimaryButton, WhatsAppButton } from './components/ui.jsx'

export default function Contact({ onTrial, onContact }) {
  return <main className="contact-page"><Navbar onTrial={onTrial} />
    <section className="contact-hero" aria-labelledby="contact-title"><p className="eyebrow"><span></span>Personal training at UNIX GYM</p><h1 id="contact-title">LET’S TALK ABOUT<br /><em>YOUR GOAL.</em></h1><p>Not sure which plan is right for you? Tell Viraj what you’re trying to achieve.</p></section>
    <section className="contact-options" aria-label="Contact Viraj"><a href="https://wa.me/916264449774" target="_blank" rel="noreferrer" onClick={onContact}><span>01</span><div><h2>WHATSAPP</h2><p>Start a conversation.</p></div><i>↗</i></a><a href="tel:+916264449774" onClick={onContact}><span>02</span><div><h2>CALL</h2><p>Talk directly with Viraj.</p></div><i>↗</i></a><a href="https://instagram.com/virajtransforms" target="_blank" rel="noreferrer" onClick={onContact}><span>03</span><div><h2>INSTAGRAM</h2><p>Follow @virajtransforms.</p></div><i>↗</i></a></section>
    <section className="contact-details"><div><p className="eyebrow"><span></span>Find Viraj</p><h2>UNIX GYM<br /><em>AADHARTAL, JABALPUR.</em></h2></div><div><a href="mailto:virajvishwakarma672@gmail.com">virajvishwakarma672@gmail.com</a><p>Personal Training by Viraj Kumar Vishwakarma<br />Madhya Pradesh, India</p><PrimaryButton onClick={onTrial}>Book ₹149 trial <i>↗</i></PrimaryButton></div></section>
    <Footer /><MobileStickyCTA onTrial={onTrial} onContact={onContact} />
  </main>
}
