// src/components/ProductCard.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { addToCart, getItemQuantity } = useCart();

  const cartQuantity = getItemQuantity(product._id);

  const handleAddToCart = (event) => {
    event.stopPropagation();
    addToCart(product);
  };

  const cardStyle = {
    background: 'var(--bg-card)',
    border: `1px solid ${hovered ? 'var(--border-light)' : 'var(--border)'}`,
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
    boxShadow: hovered ? '0 12px 40px rgba(0,0,0,0.5)' : 'none',
  };

  const imgStyle = {
    width: '100%',
    height: 220,
    objectFit: 'cover',
    background: 'var(--bg-elevated)',
    transition: 'transform 0.3s ease',
    transform: hovered ? 'scale(1.03)' : 'scale(1)',
  };

  const fallbackStyle = {
    width: '100%',
    height: 220,
    background: 'var(--bg-elevated)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 48,
  };

  const categoryEmoji = {
    Smartphones: '📱', Footwear: '👟', Laptops: '💻',
    Audio: '🎧', Wearables: '⌚', Tablets: '📟',
    Cameras: '📷',
  };

  return (
    <div
      style={cardStyle}
      onClick={() => navigate(`/products/${product._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={{ overflow: 'hidden' }}>
        {imgError ? (
          <div style={fallbackStyle}>
            {categoryEmoji[product.category] || '📦'}
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.title}
            style={imgStyle}
            onError={() => setImgError(true)}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '16px 20px 20px' }}>
        {/* Category badge */}
        <span style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
          background: 'var(--accent-dim)',
          padding: '3px 8px',
          borderRadius: 4,
        }}>
          {product.category}
        </span>

        {/* Title */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 16,
          fontWeight: 700,
          marginTop: 10,
          marginBottom: 6,
          color: 'var(--text-primary)',
          lineHeight: 1.3,
        }}>
          {product.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
          marginBottom: 16,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {product.description}
        </p>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 20,
            fontWeight: 800,
            color: 'var(--text-primary)',
          }}>
            ${product.price.toLocaleString()}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
            <button
              onClick={handleAddToCart}
              style={{
                padding: '7px 12px',
                borderRadius: 8,
                border: '1px solid rgba(79,142,247,0.2)',
                background: 'var(--accent-dim)',
                color: 'var(--accent)',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {cartQuantity > 0 ? `In cart · ${cartQuantity}` : 'Add to cart'}
            </button>
            <span style={{
              fontSize: 12,
              color: 'var(--accent)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}>
              View Reviews →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
