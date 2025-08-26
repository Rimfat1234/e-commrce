import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../utils/currency';

export default function Checkout({ cart, usdToNgn, onClear }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState('card');

  const totalUSD = cart.reduce((s, i) => s + i.qty * i.priceUSD, 0);
  const totalNGN = usdToNgn ? Math.round(totalUSD * usdToNgn) : null;

  async function pay() {
    if (method === 'card') {
      alert('Card payment chosen — integrate Stripe Checkout with backend.');
    } else if (method === 'paystack') {
      alert('Paystack chosen — implement Paystack inline or redirect flow.');
    } else if (method === 'bank') {
      alert(`Bank transfer selected. Please transfer NGN ${totalNGN ?? '—'} to account: 0001234567 (MetaShop). After payment, upload proof.`);
    } else if (method === 'cod') {
      alert('Cash on delivery selected. Order placed — pay when courier arrives.');
    }
    onClear();
    navigate('/');
  }

  return (
    <div className="container">
      <h2>Checkout</h2>
      <div className="checkout-grid">
        <div>
          <div className="card">
            <h3>Shipping info</h3>
            <div style={{ display: 'grid', gap: 8 }}>
              <input placeholder="Full name" value={name} onChange={e => setName(e.target.value)}
                     style={{ padding: '0.6rem', borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
                     style={{ padding: '0.6rem', borderRadius: 8, border: '1px solid #e5e7eb' }} />
            </div>
          </div>

          <div className="card" style={{ marginTop: 12 }}>
            <h3>Payment method</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label><input type="radio" checked={method === 'card'} onChange={() => setMethod('card')} /> Pay with card (Stripe)</label>
              <label><input type="radio" checked={method === 'paystack'} onChange={() => setMethod('paystack')} /> Paystack (NGN)</label>
              <label><input type="radio" checked={method === 'bank'} onChange={() => setMethod('bank')} /> Bank transfer</label>
              <label><input type="radio" checked={method === 'cod'} onChange={() => setMethod('cod')} /> Cash on Delivery</label>
            </div>
            <div style={{ marginTop: 12 }}>
              <button className="btn" onClick={pay}>
                Pay {formatCurrency(totalUSD, 'USD')}{usdToNgn && <> / NGN {totalNGN}</>}
              </button>
            </div>
          </div>
        </div>

        <aside>
          <div className="card">
            <h4>Order summary</h4>
            {cart.map(i => (
              <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{i.title}</div>
                  <div className="small">Qty: {i.qty}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div>{formatCurrency(i.qty * i.priceUSD, 'USD')}</div>
                </div>
              </div>
            ))}
            <hr style={{ margin: '12px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div className="small">Total</div>
              <div className="price">{formatCurrency(totalUSD, 'USD')}</div>
            </div>
            {usdToNgn && <div className="small">≈ NGN {totalNGN}</div>}
          </div>
        </aside>
      </div>
    </div>
  );
}
