import React from 'react'

export default function Modal({product, onClose}){
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <img src={product.img} alt={product.name} className="modal-img" />
        <h3>{product.name}</h3>
        <p>{product.desc}</p>
        <p className="muted">All items shown are available at Prince Electro World. For price and availability please call <a href="tel:+919621042237">96210 42237</a>.</p>
        <a className="btn" href="tel:+919621042237">Call to Enquire</a>
      </div>
    </div>
  )
}
