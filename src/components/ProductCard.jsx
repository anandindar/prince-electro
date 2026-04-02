import React from 'react'

export default function ProductCard({product, onDetails}){
  return (
    <article className="card" onClick={onDetails} style={{cursor: 'pointer'}}>
      <div className="card-figure">
        <img src={product.img} alt={product.name} className="card-img" loading="lazy" />
        <div className="card-overlay">
          <h4>{product.name}</h4>
          <p className="desc">{product.desc}</p>
          <span className="price-tag">Call 96210 42237 for enquiry</span>
        </div>
      </div>
    </article>
  )
}
