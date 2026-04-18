// src/components/Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(13, 15, 20, 0.85)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid var(--border)',
    padding: '0 24px',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 20,
    letterSpacing: '-0.5px',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  logoMark: {
    width: 32,
    height: 32,
    background: 'var(--accent-gradient)',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
  },
  actions: { display: 'flex', alignItems: 'center', gap: 12 },
  userBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 12px',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: 20,
    fontSize: 13,
    color: 'var(--text-secondary)',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    background: 'var(--accent-gradient)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 11,
    fontWeight: 700,
    color: '#fff',
    fontFamily: 'var(--font-display)',
  },
  btnOutline: {
    padding: '7px 16px',
    border: '1px solid var(--border)',
    borderRadius: 8,
    background: 'transparent',
    color: 'var(--text-secondary)',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all var(--transition)',
  },
  btnPrimary: {
    padding: '7px 16px',
    border: 'none',
    borderRadius: 8,
    background: 'var(--accent-gradient)',
    color: '#fff',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all var(--transition)',
  },
};

export default function Navbar() {
  const { user, logout, isLoggedIn } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [hovering, setHovering] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <Link to="/products" style={styles.logo}>
          <div style={styles.logoMark}>🛒</div>
          TrustCart
        </Link>

        {/* Right side */}
        <div style={styles.actions}>
          <button
            style={{
              ...styles.btnOutline,
              position: 'relative',
              paddingRight: 18,
              ...(location.pathname === '/cart'
                ? { borderColor: 'var(--accent)', color: 'var(--text-primary)' }
                : hovering === 'cart'
                  ? { borderColor: 'var(--border-light)', color: 'var(--text-primary)' }
                  : {}),
            }}
            onMouseEnter={() => setHovering('cart')}
            onMouseLeave={() => setHovering(null)}
            onClick={() => navigate('/cart')}
          >
            Cart
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -7,
                right: -6,
                minWidth: 20,
                height: 20,
                padding: '0 6px',
                borderRadius: 999,
                background: 'var(--accent-gradient)',
                color: '#fff',
                fontSize: 11,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid rgba(13, 15, 20, 0.85)',
              }}>
                {cartCount}
              </span>
            )}
          </button>

          {isLoggedIn ? (
            <>
              <div style={styles.userBadge}>
                <div style={styles.avatar}>{user.name[0].toUpperCase()}</div>
                {user.name.split(' ')[0]}
              </div>
              <button
                style={{
                  ...styles.btnOutline,
                  ...(hovering === 'logout'
                    ? { borderColor: 'var(--red)', color: 'var(--red)' }
                    : {}),
                }}
                onMouseEnter={() => setHovering('logout')}
                onMouseLeave={() => setHovering(null)}
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {location.pathname !== '/login' && (
                <button
                  style={{
                    ...styles.btnOutline,
                    ...(hovering === 'login'
                      ? { borderColor: 'var(--border-light)', color: 'var(--text-primary)' }
                      : {}),
                  }}
                  onMouseEnter={() => setHovering('login')}
                  onMouseLeave={() => setHovering(null)}
                  onClick={() => navigate('/login')}
                >
                  Login
                </button>
              )}
              {location.pathname !== '/signup' && (
                <button
                  style={{
                    ...styles.btnPrimary,
                    ...(hovering === 'signup' ? { background: 'var(--accent-hover)' } : {}),
                  }}
                  onMouseEnter={() => setHovering('signup')}
                  onMouseLeave={() => setHovering(null)}
                  onClick={() => navigate('/signup')}
                >
                  Sign Up
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
