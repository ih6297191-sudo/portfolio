import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Minus, Plus, ArrowLeft } from 'lucide-react'
import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'
import ProductCard from '../components/ProductCard'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id)) || products[0]
  const [size, setSize] = useState('Regular')
  const [temperature, setTemperature] = useState('Hot')
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen)
  const add = () => { addItem(product, { size, temperature, quantity }); setDrawerOpen(true) }
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).concat(products.filter((item) => item.id !== product.id)).slice(0, 3)
  return (
    <main className="page-main">
      <section className="product-detail">
        <Link className="back-link" to="/menu"><ArrowLeft size={16} /> Back to menu</Link>
        <div className="detail-image"><img src={product.image} alt={product.name} />{product.badge && <span className="badge">{product.badge}</span>}</div>
        <div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><strong className="detail-price">৳{product.price}</strong><p className="detail-description">{product.description}</p><div className="ingredients"><strong>Ingredients</strong><p>{product.ingredients}</p></div><div className="how-made"><strong>How it’s made</strong><p>{product.made || 'Prepared to order with our house-roasted coffee and carefully textured milk, using precise extraction and consistent finishing.'}</p></div>
          {product.category === 'Coffee Bags' ? <><div className="option-row"><strong>Format</strong><div>{['Whole Bean','Filter Grind','Espresso Grind'].map((item) => <button key={item} className={size === item ? 'active' : ''} onClick={() => setSize(item)}>{item}</button>)}</div></div><div className="option-row"><strong>Bag Size</strong><div>{['250g','500g'].map((item) => <button key={item} className={temperature === item ? 'active' : ''} onClick={() => setTemperature(item)}>{item}</button>)}</div></div></> :
          product.category !== 'Desserts & Bakery' && <><div className="option-row"><strong>Temperature</strong><div>{['Hot','Iced'].map((item) => <button key={item} className={temperature === item ? 'active' : ''} onClick={() => setTemperature(item)}>{item}</button>)}</div></div><div className="option-row"><strong>Size</strong><div>{['Small','Regular','Large'].map((item) => <button key={item} className={size === item ? 'active' : ''} onClick={() => setSize(item)}>{item}</button>)}</div></div></>}
          <div className="detail-actions"><div className="quantity large"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)}><Plus /></button></div><button className="button primary" onClick={add}>Add to Cart · ৳{product.price * quantity}</button></div>
        </div>
      </section>
      <section className="section"><p className="eyebrow">You may also enjoy</p><h2 className="section-title">Related selections</h2><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>
    </main>
  )
}
