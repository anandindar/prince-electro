import React, {useState} from 'react'

export default function Header({cartCount = 0, onCartClick = () => {}}){
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <div className="brand">
          <img src="/logo.png" alt="Prince Electro World logo" className="logo" />
          <div>
            <h1 className="site-title">Prince Electro World</h1>
            <p className="tag">Electronics & Electricals under one roof</p>
          </div>
        </div>

        <nav className="main-nav" role="navigation" aria-label="Main navigation">
          <button className="nav-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
          <ul id="nav-list" className={`nav-list ${open? 'show':''}`}>
            <li><a href="#featured">Featured</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <a className="call" href="tel:+919621042237" aria-label="Call Prince Electro World">96210 42237</a>
        </div>
      </div>
    </header>
  )
}
