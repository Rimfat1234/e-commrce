import React from 'react';
import { formatCurrency } from '../utils/currency';

export default function ProductCard({ product, usdToNgn, onQuickView, onAdd }) {
  return (
    <div className="card">
      <img src={product.img} alt={product.title} style={{ width: '100%', borderRadius: 8 }} />
      <h3 style={{ margin: '0.5rem 0' }}>{product.title}</h3>
      <p className="small">{product.desc}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <div>
          <div className="price">{formatCurrency(product.priceUSD, 'USD')}</div>
          {usdToNgn && <div className="small">≈ NGN {(product.priceUSD * usdToNgn).toFixed(0)}</div>}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={() => onQuickView(product)}>Quick view</button>
          <button className="btn" onClick={() => onAdd(product)}>Add</button>
        </div>
      </div>
    </div>
  );
}
