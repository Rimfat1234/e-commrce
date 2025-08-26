import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="logo">MetaShop</div>
      <nav style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/shop" style={{ color: 'white', textDecoration: 'none' }}>Shop</Link>
        <Link to="/checkout" style={{ color: 'white', textDecoration: 'none' }}>Checkout</Link>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>
          Cart <span className="cart-badge">{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}
