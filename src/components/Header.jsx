import React from 'react';

const Header = ({ setView, view, cartCount, onOpenCart }) => {
  return (
    <header className="header">
      <div className="logo-container">
        <img src="logo-pizzaria.png" alt="Logo da Pizzaria" className="logo-img" />
      </div>
      <nav className="navbar" aria-label="Navegação Principal">
        <ul className="nav-list">
          <li className="nav-item">
            <a 
              className={`nav-link ${view === 'home' ? 'active' : ''}`} 
              onClick={() => setView('home')}
            >
              Home
            </a>
          </li>
          <li className="nav-item">
            <a 
              className="nav-link" 
              onClick={() => {
                setView('home');
                setTimeout(() => {
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              Menu
            </a>
          </li>
          <li className="nav-item">
            <a 
              className={`nav-link ${view === 'contact' ? 'active' : ''}`} 
              onClick={() => setView('contact')}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <div className="header-actions">
        <button className="btn-menu-mobile" aria-label="Abrir menu de navegação">☰</button>
        {view === 'home' && (
          <button className="btn-cart" onClick={onOpenCart}>
            <img src="assets/carrinho-de-compras.svg" alt="carrinho-de-compras" className="cart-icon" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
