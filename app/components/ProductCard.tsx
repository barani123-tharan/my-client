import { useState } from 'react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  // Customization state
  const [material, setMaterial] = useState('');
  const [customText, setCustomText] = useState('');

  const isJewelry = product.category === 'Resin Work' || product.category === 'Jewellary';
  const isKeychain = product.category === 'Keychains';

  const handleAdd = () => {
    // Open modal instead of adding directly if it can be customized
    setShowModal(true);
  };

  const confirmAdd = () => {
    addToCart(product, { material, customText });
    setShowModal(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    // Reset state
    setMaterial('');
    setCustomText('');
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        {product.isSale && <div className="sale-tag">Sale</div>}
        <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
        
        <div className="action-icons">
          <button className="icon-button" aria-label="Add to Wishlist">♡</button>
          <button className="icon-button" aria-label="Quick View">👁</button>
        </div>
      </div>
      
      <div className="product-details">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-pricing">
          <span className="original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
          <span className="discounted-price">₹{product.discountedPrice.toLocaleString('en-IN')}</span>
        </div>
      </div>
      
      <button className="add-to-cart-btn" onClick={handleAdd} style={{ background: added ? '#4CAF50' : 'white', color: added ? 'white' : 'var(--text-primary)' }}>
        {added ? 'ADDED TO CART ✓' : 'CUSTOMIZE & ADD'}
      </button>

      {/* Customize Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)} style={{ zIndex: 1100 }}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ padding: '20px' }}>
            <div className="modal-header" style={{ padding: '0 0 15px 0', marginBottom: '15px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Customize {product.title}</h3>
              <span onClick={() => setShowModal(false)} style={{ fontSize: '1.5rem', cursor: 'pointer' }}>✕</span>
            </div>
            
            <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
              <img src={product.image} alt={product.title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
              <div>
                <p style={{ color: 'var(--price-red)', fontWeight: 600 }}>₹{product.discountedPrice.toLocaleString('en-IN')}</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Add your personal touch below.</p>
              </div>
            </div>

            {isJewelry && (
              <div style={{ marginBottom: '15px' }}>
                <label className="form-label">Material Finish</label>
                <select className="form-select" value={material} onChange={e => setMaterial(e.target.value)} style={{ marginBottom: '0' }}>
                  <option value="">-- Select Material --</option>
                  <option value="Silver">Silver Base</option>
                  <option value="Gold">Gold Base</option>
                  <option value="Rose Gold">Rose Gold Base</option>
                  <option value="None">Standard (No Metal Base)</option>
                </select>
              </div>
            )}

            {(isKeychain || isJewelry || product.category === 'Paper Art' || product.category === 'Blood Art') && (
              <div style={{ marginBottom: '20px' }}>
                <label className="form-label">Custom Name / Text</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter name or text to be included..." 
                  value={customText} 
                  onChange={e => setCustomText(e.target.value)} 
                  style={{ marginBottom: '0' }}
                />
              </div>
            )}

            <button className="btn-primary" onClick={confirmAdd}>
              Confirm & Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
