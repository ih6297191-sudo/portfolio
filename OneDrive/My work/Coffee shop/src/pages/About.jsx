import SectionHeading from '../components/SectionHeading'
export default function About() {
  return (
    <main>
      <section className="page-hero about-hero"><div><p className="eyebrow light">Our story</p><h1>Coffee with<br />a point of view.</h1></div></section>
      <section className="section about-intro"><SectionHeading eyebrow="BEAN HOUSE" title="A daily ritual, made remarkable." text="We believe the finest coffee experiences come from restraint: exceptional beans, thoughtful craft and a welcome that feels genuine." /></section>
      <section className="story-section reverse"><div className="story-copy"><p className="eyebrow">Our philosophy</p><h2>Quality in every quiet detail.</h2><p>From the first selection to the final pour, we work with precision and patience. Our menu changes slowly, driven by seasons, origins and the pleasure of a perfectly made cup.</p></div><div className="story-image"><img src="/images/interiors/interior-2.jpg" alt="Elegant empty cafe seating" /></div></section>
      <section className="section sourcing"><div><p className="eyebrow">Sourcing</p><h2>Close to origin.<br />Clear in character.</h2></div><p>We source seasonally from independent producers across East Africa, Central America and South America. Every lot is chosen for distinctive sweetness, balance and its responsible growing story.</p></section>
      <section className="values-section section"><SectionHeading eyebrow="What guides us" title="Our values" align="center" /><div className="values-grid"><article><span>01</span><h3>Transparency</h3><p>Clear origins, honest relationships and thoughtful communication.</p></article><article><span>02</span><h3>Craft</h3><p>Measured, repeatable and always improving.</p></article><article><span>03</span><h3>Welcome</h3><p>Premium never means distant. Every guest belongs here.</p></article></div></section>
    </main>
  )
}
