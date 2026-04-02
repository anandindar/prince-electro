import React from 'react'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">Prince Electro World • Gurwalia Bazar</p>
          <h2>Complete Electronics & Electricals Under One Roof</h2>
          <p className="hero-subtitle">Mobiles, TVs, home appliances, fans, LED lights, switches, wiring and more – everything you need in one trusted local shop.</p>

          <div className="hero-actions">
            <a className="btn" href="tel:+919621042237">Call for enquiry</a>
            <a className="btn outline" href="#products">View products</a>
          </div>

          <ul className="hero-list">
            <li>Smartphones & mobile accessories</li>
            <li>Fans, LEDs & electrical fittings</li>
            <li>Home & kitchen appliances</li>
          </ul>
        </div>
        <div className="hero-media" aria-hidden="true">
          <div className="hero-media-card">
            <img src="/Phone Image/images (1).jpg" alt="" className="hero-media-img" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}
