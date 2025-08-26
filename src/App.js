import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { fetchUsdToNgn } from './utils/currency';
import './App.css';

export default function App() {
  const [usdToNgn, setUsdToNgn] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchUsdToNgn().then(rate => setUsdToNgn(rate));
  }, []);

  function addToCart(product) {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id);
      if (found) return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function updateQty(id, qty) {
    setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p));
  }

  function removeItem(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <>
      <Header cartCount={cart.reduce((s, i) => s + i.qty, 0)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} usdToNgn={usdToNgn} />} />
        <Route path="/cart" element={<Cart cart={cart} updateQty={updateQty} removeItem={removeItem} />} />
        <Route path="/checkout" element={<Checkout cart={cart} usdToNgn={usdToNgn} onClear={clearCart} />} />
        <Route path="*" element={<div className="container"><h2>Not found</h2></div>} />
      </Routes>
      <footer className="footer">© {new Date().getFullYear()} MetaShop — built with CRA</footer>
    </>
  );
}
