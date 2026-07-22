"use client";

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bloodSendingMethod: '',
    details: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const needsBlood = cart.some(item => item.product.category === 'Blood Art');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const res = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: cart.map(c => {
            let desc = `${c.quantity}x ${c.product.title}`;
            let extras = [];
            if (c.customizations?.material) extras.push(`Material: ${c.customizations.material}`);
            if (c.customizations?.customText) extras.push(`Text: "${c.customizations.customText}"`);
            if (extras.length > 0) desc += ` (${extras.join(', ')})`;
            return desc;
          }).join(' | '),
          totalPrice,
          ...formData
        })
      });

      if (res.ok) {
        setSubmitStatus('success');
        clearCart();
        setFormData({ name: '', email: '', phone: '', bloodSendingMethod: '', details: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main style={{ padding: '20px', paddingBottom: '100px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
        <Link href="/" style={{ textDecoration: 'none', fontSize: '1.5rem', marginRight: '15px' }}>←</Link>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Shopping Cart ({totalItems})</h1>
      </div>

      {cart.length === 0 && submitStatus !== 'success' ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🛒</div>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Your cart is empty</h2>
          <Link href="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none' }}>Continue Shopping</Link>
        </div>
      ) : submitStatus === 'success' ? (
        <div style={{ textAlign: 'center', marginTop: '50px', padding: '30px', background: '#e8f5e9', borderRadius: '8px', color: '#2e7d32' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Order Placed Successfully!</h2>
          <p>Thank you for your order. We will contact you soon.</p>
          <Link href="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none' }}>Back to Shop</Link>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
            {cart.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: '15px', padding: '15px', background: 'white', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <img src={item.product.image} alt={item.product.title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '5px' }}>{item.product.title}</h3>
                  
                  {item.customizations?.material && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Material: {item.customizations.material}</div>
                  )}
                  {item.customizations?.customText && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Text: "{item.customizations.customText}"</div>
                  )}

                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '5px' }}>Qty: {item.quantity}</div>
                  <div style={{ color: 'var(--price-red)', fontWeight: 600, marginTop: '5px' }}>₹{(item.product.discountedPrice * item.quantity).toLocaleString('en-IN')}</div>
                </div>
                <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
              </div>
            ))}
          </div>

          <div style={{ padding: '20px', background: 'white', border: '1px solid var(--border-color)', borderRadius: '8px', marginBottom: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 600 }}>
              <span>Total:</span>
              <span style={{ color: 'var(--price-red)' }}>₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ background: 'white', padding: '20px', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '20px' }}>Checkout Details</h2>
            
            <label className="form-label">Full Name *</label>
            <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="form-input" />
            
            <label className="form-label">Email Address *</label>
            <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="form-input" />
            
            <label className="form-label">Phone Number *</label>
            <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="form-input" />

            {needsBlood && (
              <div style={{ background: '#fff0f0', padding: '15px', borderRadius: '4px', marginBottom: '15px', border: '1px solid #ffcdd2' }}>
                <label className="form-label" style={{ color: '#c62828' }}>Blood Sending Method (Required for Blood Art) *</label>
                <select required value={formData.bloodSendingMethod} onChange={e => setFormData({...formData, bloodSendingMethod: e.target.value})} className="form-select" style={{ marginBottom: 0 }}>
                  <option value="">-- Select a method --</option>
                  <option value="Mail-in Kit Request">Request a Mail-in Kit</option>
                  <option value="In-Person Drop-off">In-Person Drop-off</option>
                  <option value="Already Sent">I have already sent it</option>
                </select>
              </div>
            )}

            <label className="form-label">Additional Details / Order Notes</label>
            <textarea value={formData.details} onChange={e => setFormData({...formData, details: e.target.value})} className="form-textarea" rows={3}></textarea>

            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Processing...' : 'Place Order'}
            </button>
            
            {submitStatus === 'error' && (
              <div style={{ color: 'red', marginTop: '15px', textAlign: 'center' }}>Failed to submit order. Please try again.</div>
            )}
          </form>
        </>
      )}
    </main>
  );
}
