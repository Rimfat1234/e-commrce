import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container">
      <div className="hero card">
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0 }}>Shop stylish gadgets & accessories</h1>
          <p className="small">Fast shipping across Nigeria • Secure payments • 7-day returns</p>
          <div style={{ marginTop: 12 }}>
            <Link to="/shop" className="btn">Start shopping</Link>
          </div>
        </div>
        <img src="https://picsum.photos/seed/hero/600/360" alt="hero"
             style={{ borderRadius: 10, maxWidth: 420, height: 'auto' }} />
      </div>
    </div>
  );
}
