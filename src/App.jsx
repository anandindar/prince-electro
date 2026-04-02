import React, {useState} from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductCard from './components/ProductCard'
import Modal from './components/Modal'

const PHONE_IMAGES = [
  '/Phone Image/images.jpg',
  '/Phone Image/images (1).jpg',
  '/Phone Image/images (2).jpg',
  '/Phone Image/images (3).jpg',
  '/Phone Image/images (4).jpg',
  '/Phone Image/images (6).jpg',
  '/Phone Image/Accessory.jpg',
  '/Phone Image/Data Cables.jpg',
  '/Phone Image/Accessory smart phone.jpg',
  '/Phone Image/All Cover.jpg',
  '/Phone Image/Cover.jpg'
]

const ELECTRONICS_IMAGES = [
  '/Electronics Images/images.jpg',
  '/Electronics Images/Cileing FAn.jpg',
  '/Electronics Images/Table Fan.jpg',
  '/Electronics Images/Fan.jpg',
  '/Electronics Images/Juicer Mixture Iron.jpg',
  '/Electronics Images/Massager.jpg',
  '/Electronics Images/Electronics Item.jpg',
  '/Electronics Images/Home Theater.jpg',
  '/Electronics Images/Speaker.jpg',
  '/Electronics Images/Smart Watch.jpg',
  '/Electronics Images/Tempered.jpg'
]

const BRAND_LOGOS = [
  '/Brands/Huawei.jpg',
  '/Brands/Life Good.jpg',
  '/Brands/Mi.jpg',
  '/Brands/Motorola.jpg',
  '/Brands/One plus.jpg',
  '/Brands/Oppo.jpg',
  '/Brands/Realme.jpg',
  '/Brands/Samsung.png',
  '/Brands/SOny.jpg',
  '/Brands/Vivo.jpg',
  '/Brands/Whirlpool.jpg'
]

const PRODUCTS = [
  { id: 1, name: 'Smartphone Range', desc: 'Different brands and models of smartphones available.', img: PHONE_IMAGES[0] },
  { id: 2, name: 'Mobile Accessories', desc: 'Covers, chargers, data cables, earphones and more.', img: PHONE_IMAGES[6] },
  { id: 3, name: 'TV & Entertainment', desc: 'LED / smart TVs and related entertainment items.', img: ELECTRONICS_IMAGES[0] },
  { id: 4, name: 'Ceiling & Table Fans', desc: 'Ceiling fans, table fans and energy-efficient models.', img: ELECTRONICS_IMAGES[1] },
  { id: 5, name: 'Home Appliances', desc: 'Juicer, mixer, iron and other daily-use appliances.', img: ELECTRONICS_IMAGES[4] },
  { id: 6, name: 'Health & Other Electronics', desc: 'Massagers and assorted electronics for home use.', img: ELECTRONICS_IMAGES[5] }
]

const FEATURED_PRODUCTS = PRODUCTS.slice(0, 3)

export default function App(){
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <Header />
      <section className="hero-banner" aria-hidden="true">
        <img src="/banneer.jpg" alt="Prince Electro World store banner" className="hero-banner-img" />
      </section>
      <main>
        <Hero />

        <section className="highlight-strip">
          <div className="container highlight-inner">
            <div className="highlight-pill">
              <span className="highlight-icon">⚡</span>
              <div>
                <strong>Electronics & Electricals</strong>
                <p>Mobiles, TVs, speakers, fans, LEDs, wiring and more.</p>
              </div>
            </div>
            <div className="highlight-pill">
              <span className="highlight-icon">💰</span>
              <div>
                <strong>Best Local Prices</strong>
                <p>Value-for-money deals and seasonal offers in store.</p>
              </div>
            </div>
            <div className="highlight-pill">
              <span className="highlight-icon">🛠️</span>
              <div>
                <strong>Service & Support</strong>
                <p>Installation help and after-sales guidance you can trust.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="container store-stats">
          <div className="stats-grid">
            <article className="stat-card">
              <p className="stat-number">10+ years</p>
              <p className="stat-label">Serving local customers</p>
            </article>
            <article className="stat-card">
              <p className="stat-number">50+ brands</p>
              <p className="stat-label">Electronics & electricals</p>
            </article>
            <article className="stat-card">
              <p className="stat-number">1000s</p>
              <p className="stat-label">Of happy families served</p>
            </article>
          </div>
        </section>

        <section id="featured" className="container featured">
          <div className="featured-header">
            <h2 className="section-title">Featured Picks</h2>
            <p className="muted section-intro">A few popular items available now at Prince Electro World.</p>
          </div>
          <div className="featured-row">
            {FEATURED_PRODUCTS.map(p => (
              <article key={p.id} className="featured-card" onClick={() => setSelected(p)}>
                <img src={p.img} alt={p.name} className="featured-img" loading="lazy" />
                <div className="featured-body">
                  <h4>{p.name}</h4>
                  <p className="desc">{p.desc}</p>
                  <span className="featured-price">Call 96210 42237 for enquiry</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="products" className="container products">
          <h2 className="section-title">Explore Our Electronics & Electricals</h2>
          <p className="muted section-intro">This site is a catalog only — visit the shop or call us to check latest prices, offers and availability.</p>
          <div className="grid">
            {PRODUCTS.map(p => (
              <ProductCard key={p.id} product={p} onDetails={() => setSelected(p)} />
            ))}
          </div>
        </section>

        <section id="categories" className="container categories">
          <h3 className="section-title">Shop by Category</h3>
          <div className="category-grid">
            <article className="category-card">
              <span className="category-icon">📱</span>
              <h4>Phones & Accessories</h4>
              <p className="desc">Smartphones, basic phones, covers, chargers, earphones and more.</p>
            </article>
            <article className="category-card">
              <span className="category-icon">📺</span>
              <h4>TVs & Entertainment</h4>
              <p className="desc">LED / Smart TVs, set-top boxes, speakers and media devices.</p>
            </article>
            <article className="category-card">
              <span className="category-icon">🍳</span>
              <h4>Home Appliances</h4>
              <p className="desc">Mixers, irons, induction cooktops and daily-use kitchen appliances.</p>
            </article>
            <article className="category-card">
              <span className="category-icon">💡</span>
              <h4>Electricals</h4>
              <p className="desc">Fans, LED bulbs, switches, wiring, boards and fittings.</p>
            </article>
          </div>
        </section>

        <section id="services" className="container services">
          <h3 className="section-title">What You Get at Prince Electro World</h3>
          <div className="grid">
            <article className="card info-card">
              <h4>Electronics</h4>
              <p className="desc">Smartphones, TVs, speakers, set-top boxes, accessories and more.</p>
            </article>
            <article className="card info-card">
              <h4>Electricals</h4>
              <p className="desc">Fans, LED lights, switches, wiring, extension boards and fittings.</p>
            </article>
            <article className="card info-card">
              <h4>Home Appliances</h4>
              <p className="desc">Mixers, irons, induction cooktops, kitchen and daily-use appliances.</p>
            </article>
            <article className="card info-card">
              <h4>Service & Guidance</h4>
              <p className="desc">Friendly advice, product suggestions and after-sales support for your needs.</p>
            </article>
          </div>
        </section>

        <section className="container brands" aria-label="Brands available at Prince Electro World">
          <h3 className="section-title">Brands Available</h3>
          <p className="muted section-intro">We keep popular and trusted brands in mobiles, electronics and home appliances.</p>
          <div className="brands-grid">
            {BRAND_LOGOS.map((src, idx) => (
              <article key={`brand-${idx}`} className="brand-card">
                <div className="brand-logo-wrap">
                  <img src={src} alt="Brand logo" className="brand-logo-img" loading="lazy" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container testimonials" aria-label="Customer reviews">
          <h3 className="section-title">What Customers Say</h3>
          <p className="muted section-intro">Real feedback from customers who shop regularly at Prince Electro World.</p>
          <div className="testimonial-grid">
            <article className="testimonial-card">
              <p className="testimonial-text">“Good range of mobiles and accessories at reasonable prices. The owner explains options very clearly.”</p>
              <p className="testimonial-name">Rahul Kumar</p>
              <p className="testimonial-meta">Local customer • Phone & accessories</p>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-text">“We bought fans and LED lights for our home. They helped us choose the right products and also guided about wiring.”</p>
              <p className="testimonial-name">Priya Singh</p>
              <p className="testimonial-meta">Home setup • Fans & LEDs</p>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-text">“If we need any small electrical item or appliance, we directly visit Prince Electro World. Very helpful and quick service.”</p>
              <p className="testimonial-name">Sharma Family</p>
              <p className="testimonial-meta">Regular customers • Appliances & electricals</p>
            </article>
          </div>
        </section>

        <section className="container why-choose" aria-label="Why choose Prince Electro World">
          <h3 className="section-title">Why Choose Prince Electro World?</h3>
          <p className="muted section-intro">We focus on simple things that matter for families in and around Gurwalia Bazar.</p>
          <div className="why-grid">
            <article className="why-item">
              <h4>Genuine Products</h4>
              <p className="desc">We stock trusted brands in mobiles, electronics and electricals so you get long-term value, not short‑term compromise.</p>
            </article>
            <article className="why-item">
              <h4>Clear Guidance</h4>
              <p className="desc">Confused between models? We explain features in simple language and help you pick what is right for your budget.</p>
            </article>
            <article className="why-item">
              <h4>After‑Sales Support</h4>
              <p className="desc">From installation help to basic troubleshooting, our team stays available even after your purchase is completed.</p>
            </article>
            <article className="why-item">
              <h4>Local & Reliable</h4>
              <p className="desc">A family‑run store that understands local needs, festivals and daily life – with fair pricing and quick service.</p>
            </article>
          </div>
        </section>

        <section id="gallery" className="container gallery-section">
          <p className="muted section-intro">A glimpse of the phones, electronics and appliances available at Prince Electro World.</p>

          <h4 className="subheading">Phone Range</h4>
          <div className="grid gallery">
            {PHONE_IMAGES.map((src, idx) => (
              <article key={`phone-${idx}`} className="card">
                <div className="card-figure">
                  <img src={src} alt={`Phone ${idx + 1}`} className="card-img" loading="lazy" />
                </div>
              </article>
            ))}
          </div>

          <h4 className="subheading">Electronics & Appliances</h4>
          <div className="grid gallery">
            {ELECTRONICS_IMAGES.map((src, idx) => (
              <article key={`elec-${idx}`} className="card">
                <div className="card-figure">
                  <img src={src} alt={`Electronics ${idx + 1}`} className="card-img" loading="lazy" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about container">
          <h3 className="section-title">About Us</h3>
          <p className="section-intro">Prince Electro World is a family-run electronics and electricals shop focused on value and service. From mobiles and TVs to fans, LEDs, switches and wiring, we bring quality products and helpful after-sales support to our local community. Visit us or call to know more.</p>
        </section>
      </main>

      <footer id="contact" className="site-footer container">
        <div>
          <strong>Prince Electro World</strong>
          <p className="muted">Complete Electronics & Electricals Store</p>
          <p>Contact: <a href="tel:+919621042237">96210 42237</a></p>
          <p>Address: Gurwalia Bazar, Kushinagar, Uttar Pradesh</p>
          <p className="muted">Open Daily: 9:00 AM — 9:00 PM (Monday to Sunday)</p>
        </div>
        <div className="socials">
          <a href="#" aria-label="Facebook">Facebook</a>
          <a href="https://www.instagram.com/shop_man45?igsh=YnU0dXhscXhseWp4" aria-label="Prince Electro World Instagram" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </footer>

      <a className="floating-call" href="tel:+919621042237" aria-label="Call">📞</a>

      {selected && <Modal product={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
