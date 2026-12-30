import { useState } from 'react'
import { X } from 'lucide-react'
export default function Gallery() {
  const images = [
    ['/images/gallery/beans.jpg','Roasted coffee beans'],
    ['/images/products/product-cappuccino.jpg','Cappuccino in ceramic'],
    ['/images/gallery/brewing.jpg','Coffee brewing equipment'],
    ['/images/interiors/interior-2.jpg','Modern cafe interior'],
    ['/images/gallery/dessert.jpg','Chocolate dessert'],
    ['/images/gallery/coffee-pack.jpg','Coffee packaging'],
    ['/images/gallery/cafe-detail.jpg','Cafe architecture detail'],
    ['/images/products/product-pastry.jpg','Fresh bakery'],
  ]
  const [active, setActive] = useState(null)
  return (
    <main className="page-main">
      <section className="page-hero compact"><p className="eyebrow">Coffee, considered</p><h1>Gallery</h1></section>
      <section className="gallery-grid">{images.map(([src, alt], index) => <button key={src} className={`gallery-item item-${index % 5}`} onClick={() => setActive({ src, alt })}><img src={src} alt={alt} /></button>)}</section>
      {active && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}><button aria-label="Close image" onClick={() => setActive(null)}><X /></button><img src={active.src} alt={active.alt} onClick={(e) => e.stopPropagation()} /></div>}
    </main>
  )
}
