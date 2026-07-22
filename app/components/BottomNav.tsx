"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '../context/CartContext';

export default function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  return (
    <nav className="bottom-nav">
      <Link href="/" className={`nav-item ${pathname === '/' ? 'active' : ''}`}>
        <span className="nav-icon">🏠</span>
        <span>Home</span>
      </Link>
      <Link href="/search" className={`nav-item ${pathname === '/search' ? 'active' : ''}`}>
        <span className="nav-icon">🔍</span>
        <span>Search</span>
      </Link>
      <Link href="/blood-art-guide" className={`nav-item ${pathname === '/blood-art-guide' ? 'active' : ''}`}>
        <span className="nav-icon">🩸</span>
        <span>Guide</span>
      </Link>
      <Link href="/account" className={`nav-item ${pathname === '/account' ? 'active' : ''}`}>
        <span className="nav-icon">👤</span>
        <span>Account</span>
      </Link>
      <Link href="/cart" className={`nav-item ${pathname === '/cart' ? 'active' : ''}`}>
        <div style={{ position: 'relative' }}>
          <span className="nav-icon">🛍️</span>
          {totalItems > 0 && (
            <span style={{ 
              position: 'absolute', top: '-5px', right: '-8px', 
              background: '#fce4ec', color: 'black', 
              fontSize: '0.6rem', borderRadius: '50%', padding: '2px 5px', fontWeight: 'bold' 
            }}>{totalItems}</span>
          )}
        </div>
        <span>Cart</span>
      </Link>
    </nav>
  );
}
