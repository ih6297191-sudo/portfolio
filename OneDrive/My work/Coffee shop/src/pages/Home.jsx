import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Coffee, Leaf, Clock3, MapPin } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import Newsletter from '../components/Newsletter'
import { products, categories } from '../data/products'

export default function Home() {
  return (
    <main>
      <section className="hero">
        <img src="/images/hero/hero-espresso.jpg" alt="Espresso in a ceramic cup on a wooden table" />
        <div className="hero-overlay" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
          <p className="eyebrow light">Specialty coffee · Dhaka</p>
          <h1>Every Cup<br />Tells a Story.</h1>
          <p>Thoughtfully sourced. Carefully roasted. Poured with purpose.</p>
          <Link className="button cream" to="/menu">Explore Our Menu <ArrowRight size={18} /></Link>
        </motion.div>
      </section>

      <section className="section category-section">
        <SectionHeading eyebrow="Curated for every moment" title="Discover our coffee" />
        <div className="category-grid">{categories.map((category, i) => <motion.div key={category.name} className="category-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
          <Link to={`/menu?category=${encodeURIComponent(category.name)}`}><img src={category.image} alt={category.name} /><div><p>{category.label}</p><h3>{category.name}</h3><span>Explore <ArrowRight size={15} /></span></div></Link>
        </motion.div>)}</div>
      </section>

      <section className="section warm-section">
        <div className="heading-row"><SectionHeading eyebrow="Guest favourites" title="Best sellers" text="The cups our community returns to, again and again." /><Link className="text-link" to="/menu">View full menu <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="story-section">
        <div className="story-image"><img src="/images/interiors/interior.jpg" alt="Warm, empty specialty coffee shop interior" /></div>
        <div className="story-copy"><p className="eyebrow">Our story</p><h2>Made from origin,<br />served with intention.</h2><p>BEAN HOUSE began with a simple idea: exceptional coffee should feel both memorable and unpretentious. We partner with small farms, roast with restraint, and serve every cup with care.</p><Link className="text-link" to="/about">Discover our philosophy <ArrowRight size={16} /></Link></div>
      </section>

      <section className="promo-banner">
        <img src="/images/banners/banner.jpg" alt="Freshly roasted coffee beans" />
        <div><p className="eyebrow light">The slow morning ritual</p><h2>Freshly baked.<br />Always worth it.</h2><Link className="button cream" to="/menu?category=Desserts%20%26%20Bakery">Explore Bakery <ArrowRight size={18} /></Link></div>
      </section>

      <section className="section values-section">
        <SectionHeading eyebrow="The BEAN HOUSE standard" title="Why choose us" align="center" />
        <div className="values-grid">
          <article><Coffee /><h3>Specialty Coffee</h3><p>Scored above 84 points and selected for character, clarity and traceability.</p></article>
          <article><Leaf /><h3>Thoughtful Sourcing</h3><p>Responsible relationships that honour growers and protect remarkable origins.</p></article>
          <article><Clock3 /><h3>Crafted Daily</h3><p>Small-batch roasting and fresh pastry, prepared for every morning.</p></article>
        </div>
      </section>

      <section className="section house-section">
        <SectionHeading eyebrow="At the House" title="More than a daily cup" text="A slower way to enjoy coffee, from carefully selected origins to the small rituals that make a visit memorable." />
        <div className="house-grid">
          <Link to="/about" className="house-card"><img src="/images/gallery/coffee-pack.jpg" alt="Specialty coffee packaging" /><div><p>Our approach</p><h3>How we source</h3><span>Discover our coffee <ArrowRight size={15} /></span></div></Link>
          <Link to="/menu" className="house-card"><img src="/images/gallery/brewing.jpg" alt="Coffee brewing equipment" /><div><p>On the bar</p><h3>Crafted by hand</h3><span>Explore the menu <ArrowRight size={15} /></span></div></Link>
          <Link to="/locations" className="house-card"><img src="/images/interiors/interior-2.jpg" alt="Modern Bean House cafe interior" /><div><p>Your neighbourhood</p><h3>Stay a while</h3><span>Find a location <ArrowRight size={15} /></span></div></Link>
        </div>
      </section>

      <section className="location-strip"><div><p className="eyebrow">Our flagship</p><h2>Come stay awhile.</h2><p><MapPin size={17} /> 24 Gulshan Avenue, Dhaka</p><p>Daily · 7:00 AM — 10:00 PM</p></div><Link className="button outline" to="/locations">View Locations <ArrowRight size={18} /></Link></section>
      <Newsletter />
    </main>
  )
}
