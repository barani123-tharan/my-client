"use client";

import { useState } from 'react';
import { products, Product } from './data/products';
import ProductCard from './components/ProductCard';
import { useCart } from './context/CartContext';
import Link from 'next/link';

export default function Home() {
  const { totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 8000 });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const CATEGORIES = ['All', 'Jewellary', 'Photo Frames', 'Personalized Gifts', 'Hairclips', 'Key Chains', 'Resin Work', 'Paper Art', 'Blood Art'];
  
  // Mapping new category names to our data categories for filtering
  const dataCategories = ['Resin Work', 'Keychains', 'Paper Art', 'Blood Art'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => {
        // Simple mapping for demo
        if (activeCategory === 'Key Chains') return p.category === 'Keychains';
        if (activeCategory === 'Jewellary') return p.category === 'Resin Work';
        return p.category === activeCategory;
      });

  return (
    <main>
      <header className="top-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1.5rem', cursor: 'pointer' }} onClick={() => setIsSidebarOpen(true)}>☰</span>
          <Link href="/search" style={{ fontSize: '1.5rem', textDecoration: 'none' }}>🔍</Link>
        </div>
        
        <div style={{ fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center' }}>
          <span style={{ color: 'var(--accent-color)', fontSize: '2rem', marginRight: '2px' }}>A</span>
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: '0.9', marginTop: '6px' }}>
            <span style={{ fontSize: '0.8rem', letterSpacing: '2px' }}>RT</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)' }}>STORE</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Link href="/account" style={{ fontSize: '1.2rem', textDecoration: 'none' }}>👤</Link>
          <Link href="/cart" style={{ position: 'relative', textDecoration: 'none' }}>
            <span style={{ fontSize: '1.2rem' }}>🛍️</span>
            {totalItems > 0 && (
              <span style={{ 
                position: 'absolute', top: '-5px', right: '-8px', 
                background: '#fce4ec', color: 'black', 
                fontSize: '0.6rem', borderRadius: '50%', padding: '2px 5px', fontWeight: 'bold' 
              }}>{totalItems}</span>
            )}
          </Link>
        </div>
      </header>

      <div style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', borderBottom: '1px solid var(--border-color)' }}>
        <span onClick={() => setIsSidebarOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <span>Y</span> Filter
        </span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span 
            onClick={() => setViewMode('list')} 
            style={{ 
              border: '1px solid var(--border-color)', 
              padding: '2px 8px', 
              cursor: 'pointer',
              background: viewMode === 'list' ? '#f0f0f0' : 'transparent',
              fontWeight: viewMode === 'list' ? 'bold' : 'normal'
            }}
          >
            ☰
          </span>
          <span 
            onClick={() => setViewMode('grid')} 
            style={{ 
              border: '1px solid var(--border-color)', 
              padding: '2px 8px', 
              cursor: 'pointer',
              background: viewMode === 'grid' ? '#f0f0f0' : 'transparent',
              fontWeight: viewMode === 'grid' ? 'bold' : 'normal'
            }}
          >
            ⏸
          </span>
        </div>
        <span onClick={() => setIsSortOpen(true)} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>Sort ⌄</span>
      </div>

      <div className={`product-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Sort Modal */}
      {isSortOpen && (
        <div className="modal-overlay" onClick={() => setIsSortOpen(false)}>
          <div className="modal-content sort-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600 }}>SORT BY:</h3>
              <span onClick={() => setIsSortOpen(false)} style={{ fontSize: '1.5rem', cursor: 'pointer' }}>✕</span>
            </div>
            <ul className="sort-list">
              <li>Featured</li>
              <li>Most relevant</li>
              <li>Best selling</li>
              <li>Alphabetically, A-Z</li>
              <li>Alphabetically, Z-A</li>
              <li>Price, low to high</li>
              <li>Price, high to low</li>
              <li>Date, old to new</li>
              <li style={{ fontWeight: 'bold' }}>Date, new to old</li>
            </ul>
          </div>
        </div>
      )}

      {/* Sidebar Filter Modal */}
      {isSidebarOpen && (
        <div className="modal-overlay sidebar-overlay" onClick={() => setIsSidebarOpen(false)}>
          <div className="modal-content sidebar-modal" onClick={e => e.stopPropagation()}>
            <div className="sidebar-header">
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Sidebar</h3>
              <span onClick={() => setIsSidebarOpen(false)} style={{ fontSize: '1.5rem', cursor: 'pointer', color: 'white', position: 'absolute', right: '-40px', top: '10px' }}>✕</span>
            </div>
            
            <div className="sidebar-section">
              <h4 className="sidebar-subtitle">CATEGORIES <span>^</span></h4>
              <ul className="category-list">
                {CATEGORIES.slice(1).map(cat => (
                  <li key={cat} onClick={() => { setActiveCategory(cat); setIsSidebarOpen(false); }}>{cat}</li>
                ))}
              </ul>
            </div>

            <div className="sidebar-section">
              <h4 className="sidebar-subtitle">AVAILABILITY <span>^</span></h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" /> In Stock (20)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.5 }}>
                  <input type="checkbox" disabled /> Out Of Stock (0)
                </label>
              </div>
            </div>

            <div className="sidebar-section">
              <h4 className="sidebar-subtitle">PRICE <span>^</span></h4>
              <div style={{ margin: '20px 0' }}>
                {/* Fake Slider visual */}
                <div style={{ height: '4px', background: '#333', width: '100%', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-5px', top: '-6px', width: '16px', height: '16px', background: '#fff', border: '3px solid #333', borderRadius: '50%' }}></div>
                  <div style={{ position: 'absolute', right: '-5px', top: '-6px', width: '16px', height: '16px', background: '#fff', border: '3px solid #333', borderRadius: '50%' }}></div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ border: '1px solid #ccc', padding: '8px', flex: 1, display: 'flex', alignItems: 'center' }}>
                  <span style={{ marginRight: '5px', color: '#666' }}>₹</span>
                  <input type="number" value={priceRange.min} onChange={(e) => setPriceRange({...priceRange, min: parseInt(e.target.value) || 0})} style={{ border: 'none', width: '100%', outline: 'none' }} />
                </div>
                <span>to</span>
                <div style={{ border: '1px solid #ccc', padding: '8px', flex: 1, display: 'flex', alignItems: 'center' }}>
                  <span style={{ marginRight: '5px', color: '#666' }}>₹</span>
                  <input type="number" value={priceRange.max} onChange={(e) => setPriceRange({...priceRange, max: parseInt(e.target.value) || 0})} style={{ border: 'none', width: '100%', outline: 'none' }} />
                </div>
              </div>
              <button className="btn-primary" style={{ marginTop: '20px', background: '#222', borderRadius: '0' }} onClick={() => setIsSidebarOpen(false)}>
                APPLY
              </button>
            </div>
            
          </div>
        </div>
      )}
    </main>
  );
}
