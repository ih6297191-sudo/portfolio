import { useState } from 'react'
import { Mail, MessageCircle, MapPin, ChevronDown } from 'lucide-react'

const contactEmail = 'thebeanhousestandard@gmail.com'
const whatsappUrl = 'https://wa.me/8801577709756'

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0)
  const faqs = [
    ['Do you offer dairy alternatives?','Yes. Oat and almond milk are available as alternatives.'],
    ['Is this shop open every day?','All demo locations are open daily, with individual hours shown on the Locations page.'],
    ['Can I reserve a table?','At the moment, seating is available on a first-come basis.'],
  ]
  return (
    <main className="page-main">
      <section className="page-hero compact contact-hero"><h1>Contact</h1><p className="eyebrow">US</p></section>
      <section className="contact-section">
        <div className="contact-info"><p>Questions, thoughtful feedback or a simple coffee conversation—we’d love to hear from you.</p><div><Mail /><span><strong>Email</strong><a href={`mailto:${contactEmail}`}>{contactEmail}</a></span></div><div><MessageCircle /><span><strong>WhatsApp</strong><a className="whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer">Message us on WhatsApp</a></span></div><div><MapPin /><span><strong>Flagship</strong>24 Gulshan Avenue, Dhaka</span></div></div>
      </section>
      <section className="section faq-section"><p className="eyebrow">Good to know</p><h2 className="section-title">Frequently asked</h2>{faqs.map(([question, answer], i) => <div className="faq" key={question}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{question}</span><ChevronDown className={openFaq === i ? 'open' : ''} /></button>{openFaq === i && <p>{answer}</p>}</div>)}</section>
    </main>
  )
}
