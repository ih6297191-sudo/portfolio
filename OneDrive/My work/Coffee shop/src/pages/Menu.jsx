import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import { products } from '../data/products'

export default function Menu() {
  const [params, setParams] = useSearchParams()
  const initial = params.get('category') || 'All Items'
  const [category, setCategory] = useState(initial)
  const [search, setSearch] = useState('')
  const categories = ['All Items','Espresso','Hot Coffee','Iced Coffee','Specialty Drinks','Tea & Others','Desserts & Bakery','Coffee Bags']
  const choose = (item) => { setCategory(item); item === 'All Items' ? setParams({}) : setParams({ category: item }) }
  const filtered = useMemo(() => products.filter((product) => (category === 'All Items' || product.category === category) && product.name.toLowerCase().includes(search.toLowerCase())), [category, search])
  return (
    <main className="page-main">
      <section className="page-hero compact"><p className="eyebrow">Fresh from our kitchen &amp; bar</p><h1>The Bean House Menu</h1><p className="menu-hero-copy">Thoughtful coffees, comforting bakes and seasonal favourites.</p></section>
      <section className="menu-section">
        <div className="menu-toolbar">
          <div className="category-tabs">{categories.map((item) => <button className={category === item ? 'active' : ''} key={item} onClick={() => choose(item)}>{item}</button>)}</div>
          <label className="search-box"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search menu" aria-label="Search products" /></label>
        </div>
        <SectionHeading eyebrow={`${filtered.length} selections`} title={category} />
        {filtered.length ? <div className="product-grid menu-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-cart"><h3>No drinks found</h3><p>Try another search or category.</p></div>}
      </section>
    </main>
  )
}
