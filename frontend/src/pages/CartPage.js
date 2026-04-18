// src/pages/CartPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const categoryEmoji = {
  Smartphones: '📱',
  Footwear: '👟',
  Laptops: '💻',
  Audio: '🎧',
  Wearables: '⌚',
  Tablets: '📟',
  Cameras: '📷',
};

export default function CartPage() {
  const navigate = useNavigate();
  const { items, subtotal, cartCount, addToCart, updateQuantity, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '72px 24px' }}>
        <div style={{
          maxWidth: 520,
          margin: '0 auto',
          textAlign: 'center',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '48px 32px',
          animation: 'fadeUp 0.4s ease forwards',
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
          <h1 style={{ fontSize: 28, marginBottom: 10 }}>Your cart is empty</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
            Add products from the catalog or a product detail page to build your cart.
          </p>
          <button
            onClick={() => navigate('/products')}
            style={{
              padding: '11px 18px',
              background: 'var(--accent-gradient)',
              border: 'none',
              borderRadius: 8,
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Browse products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 60px' }}>
      <div style={{ marginBottom: 32, animation: 'fadeUp 0.4s ease forwards' }}>
        <h1 style={{ fontSize: 36, fontFamily: 'var(--font-display)', fontWeight: 800, marginBottom: 8 }}>
          Your Cart
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)' }}>
          {cartCount} item{cartCount !== 1 ? 's' : ''} ready for checkout.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 320px', gap: 24, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {items.map((item) => (
            <div
              key={item.product._id}
              style={{
                display: 'grid',
                gridTemplateColumns: '110px minmax(0, 1fr) auto',
                gap: 18,
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: 16,
                alignItems: 'center',
              }}
            >
              <div style={{
                width: 110,
                height: 110,
                borderRadius: 14,
                overflow: 'hidden',
                background: 'var(--bg-elevated)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34,
              }}>
                {item.product.image ? (
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  categoryEmoji[item.product.category] || '📦'
                )}
              </div>

              <div style={{ minWidth: 0 }}>
                <span style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  background: 'var(--accent-dim)',
                  padding: '3px 8px',
                  borderRadius: 4,
                }}>
                  {item.product.category}
                </span>
                <h2 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 18,
                  marginTop: 10,
                  marginBottom: 8,
                  color: 'var(--text-primary)',
                }}>
                  {item.product.title}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6 }}>
                  {item.product.description}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800 }}>
                  ${(item.product.price * item.quantity).toLocaleString()}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                      background: 'var(--bg)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                    }}
                  >
                    −
                  </button>
                  <span style={{ minWidth: 30, textAlign: 'center', fontWeight: 700 }}>{item.quantity}</span>
                  <button
                    onClick={() => addToCart(item.product)}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                      background: 'var(--bg)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                    }}
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.product._id)}
                  style={{
                    border: 'none',
                    background: 'none',
                    color: 'var(--red)',
                    fontSize: 13,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside style={{
          position: 'sticky',
          top: 88,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: 24,
        }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 18 }}>
            Order Summary
          </h2>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, color: 'var(--text-secondary)' }}>
            <span>Items</span>
            <span>{cartCount}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, color: 'var(--text-secondary)' }}>
            <span>Subtotal</span>
            <span>${subtotal.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18, color: 'var(--text-secondary)' }}>
            <span>Shipping</span>
            <span>Calculated later</span>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 16,
            borderTop: '1px solid var(--border)',
            marginBottom: 20,
          }}>
            <span style={{ fontWeight: 700 }}>Estimated total</span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800 }}>
              ${subtotal.toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => navigate('/products')}
            style={{
              width: '100%',
              padding: '11px 16px',
              background: 'var(--accent-gradient)',
              border: 'none',
              borderRadius: 8,
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              marginBottom: 10,
            }}
          >
            Continue shopping
          </button>

          <button
            onClick={clearCart}
            style={{
              width: '100%',
              padding: '11px 16px',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 8,
              color: 'var(--text-secondary)',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Clear cart
          </button>
        </aside>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: minmax(0, 1fr) 320px"] {
            grid-template-columns: 1fr !important;
          }
          aside[style*="position: sticky"] {
            position: static !important;
          }
        }

        @media (max-width: 640px) {
          div[style*="grid-template-columns: 110px minmax(0, 1fr) auto"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}