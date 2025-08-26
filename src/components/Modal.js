import React from 'react';
import { formatCurrency } from '../utils/currency';

export default function Modal({ product, onClose, onAdd }) {
  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', gap: 12 }}>
          <img src={product.img} alt="sel" style={{ width: 220, borderRadius: 8 }} />
          <div style={{ flex: 1 }}>
            <h3>{product.title}</h3>
            <p className="small">{product.desc}</p>
            <div className="price">{formatCurrency(product.priceUSD, 'USD')}</div>
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              <button className="btn" onClick={() => { onAdd(product); onClose(); }}>Add to cart</button>
              <button className="btn" onClick={onClose} style={{ background: '#6b7280' }}>Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
