import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import Modal from '../components/Modal';

// Sample products
const SAMPLE_PRODUCTS = [
  { id: 1, title: 'Aurora Headphones', priceUSD: 49.99, desc: 'Wireless over-ear with ANC', img: 'https://picsum.photos/seed/p1/600/400' },
  { id: 2, title: 'Nimbus Smartwatch', priceUSD: 79.5, desc: 'Fitness + notifications', img: 'https://picsum.photos/seed/p2/600/400' },
  { id: 3, title: 'Comet Sneakers', priceUSD: 65.0, desc: 'Breathable running shoes', img: 'https://picsum.photos/seed/p3/600/400' },
  { id: 4, title: 'Atlas Backpack', priceUSD: 39.0, desc: 'Water-resistant 20L', img: 'https://picsum.photos/seed/p4/600/400' },
  { id: 5, title: 'Lumen Desk Lamp', priceUSD: 29.99, desc: 'Adjustable warm/cool light', img: 'https://picsum.photos/seed/p5/600/400' },
  { id: 6, title: 'Pulse Bluetooth Speaker', priceUSD: 55.25, desc: '360° sound, 12h battery', img: 'https://picsum.photos/seed/p6/600/400' },
];

export default function Shop({ addToCart, usdToNgn }) {
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = SAMPLE_PRODUCTS.filter(p =>
    p.title.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2>Shop</h2>
        <div className="searchbar">
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search products..."
            style={{ padding: '0.6rem 0.8rem', borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
        </div>
      </div>

      <div className="products-grid">
        {filtered.map(p => (
          <ProductCard
            key={p.id}
            product={p}
            usdToNgn={usdToNgn}
            onQuickView={setSelected}
            onAdd={addToCart}
          />
        ))}
      </div>

      <Modal product={selected} onClose={() => setSelected(null)} onAdd={addToCart} />
    </div>
  );
}
