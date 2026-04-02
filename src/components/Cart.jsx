import React from 'react'

export default function Cart({items, onClose, onRemove}){
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <h3>Your cart</h3>
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul className="cart-list">
            {items.map((it, idx) => (
              <li key={idx} className="cart-item">
                <img src={it.img} alt={it.name} className="cart-thumb" />
                <div>
                  <strong>{it.name}</strong>
                </div>
                <button className="btn outline small" onClick={() => onRemove(idx)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
        <p className="muted" style={{marginTop:'0.75rem'}}>For price details and final billing please call <a href="tel:+919621042237">96210 42237</a>.</p>
        <a className="btn" href="tel:+919621042237">Call to Enquire</a>
      </div>
    </div>
  )
}
