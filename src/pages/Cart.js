import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';

export default function CartPage({ cart, updateQty, removeItem }) {
  const totalUSD = cart.reduce((s, i) => s + i.qty * i.priceUSD, 0);

  return (
    <div className="container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <div className="card"><p>No items yet — start shopping!</p></div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {cart.map(item => (
            <div key={item.id} className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={item.img} alt="i" style={{ width: 110, borderRadius: 8 }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0 }}>{item.title}</h4>
                <div className="small">{formatCurrency(item.priceUSD, 'USD')}</div>
                <div style={{ marginTop: 8 }}>
                  <label className="small">Qty: </label>
                  <input
                    type="number"
                    value={item.qty}
                    min={1}
                    onChange={e => updateQty(item.id, Math.max(1, Number(e.target.value)))}
                    style={{ width: 70, marginLeft: 8, padding: '0.4rem' }}
                  />
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="price">{formatCurrency(item.qty * item.priceUSD, 'USD')}</div>
                <div style={{ marginTop: 8 }}>
                  <button className="btn" onClick={() => removeItem(item.id)} style={{ background: '#ef4444' }}>Remove</button>
                </div>
              </div>
            </div>
          ))}

          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="small">Subtotal</div>
              <div className="price">{formatCurrency(totalUSD, 'USD')}</div>
            </div>
            <Link to="/checkout" className="btn">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}
