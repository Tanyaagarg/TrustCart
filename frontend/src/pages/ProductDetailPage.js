// src/pages/ProductDetailPage.js
import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduct, getReviews } from '../utils/api';
import StarRating from '../components/StarRating';
import ReviewCard from '../components/ReviewCard';
import ReviewForm from '../components/ReviewForm';
import { useCart } from '../context/CartContext';

const Spinner = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-muted)', fontSize: 14 }}>
    <span style={{
      width: 18, height: 18,
      border: '2px solid var(--border)', borderTopColor: 'var(--accent)',
      borderRadius: '50%', animation: 'spin 0.7s linear infinite',
      display: 'inline-block',
    }} />
    Loading...
  </div>
);

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, getItemQuantity } = useCart();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState({ genuine: [], spam: [] });
  const [avgRating, setAvgRating] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [showSpam, setShowSpam] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Fetch product
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getProduct(id);
        setProduct(res.data);
      } catch {
        navigate('/products');
      } finally {
        setLoadingProduct(false);
      }
    };
    fetch();
  }, [id, navigate]);

  // Fetch reviews
  const fetchReviews = useCallback(async () => {
    setLoadingReviews(true);
    try {
      const res = await getReviews(id);
      setReviews({ genuine: res.data.genuine, spam: res.data.spam });
      setAvgRating(res.data.avgRating);
    } catch {
      // silently fail
    } finally {
      setLoadingReviews(false);
    }
  }, [id]);

  useEffect(() => { fetchReviews(); }, [fetchReviews]);

  // After new review submitted, re-fetch
  const handleReviewAdded = () => fetchReviews();

  // After delete, remove from local state
  const handleDelete = (deletedId) => {
    setReviews(prev => ({
      genuine: prev.genuine.filter(r => r._id !== deletedId),
      spam: prev.spam.filter(r => r._id !== deletedId),
    }));
  };

  if (loadingProduct) {
    return (
      <div style={{ maxWidth: 1200, margin: '80px auto', padding: '0 24px', display: 'flex', justifyContent: 'center' }}>
        <Spinner />
      </div>
    );
  }

  if (!product) return null;

  const cartQuantity = getItemQuantity(product._id);

  const categoryEmoji = {
    Smartphones: '📱', Footwear: '👟', Laptops: '💻',
    Audio: '🎧', Wearables: '⌚', Tablets: '📟', Cameras: '📷',
  };

  const totalReviews = reviews.genuine.length + reviews.spam.length;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      {/* Back */}
      <button
        onClick={() => navigate('/products')}
        style={{
          background: 'none', border: 'none',
          color: 'var(--text-muted)', cursor: 'pointer',
          fontSize: 14, display: 'flex', alignItems: 'center', gap: 6,
          marginBottom: 28, padding: 0,
          transition: 'color 0.15s',
        }}
        onMouseEnter={e => (e.target.style.color = 'var(--text-primary)')}
        onMouseLeave={e => (e.target.style.color = 'var(--text-muted)')}
      >
        ← Back to Products
      </button>

      {/* Product Hero */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40,
        marginBottom: 56, animation: 'fadeUp 0.4s ease forwards',
      }}
        className="product-hero"
      >
        {/* Image */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          aspectRatio: '1',
        }}>
          {imgError ? (
            <div style={{
              width: '100%', height: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 80,
            }}>
              {categoryEmoji[product.category] || '📦'}
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={() => setImgError(true)}
            />
          )}
        </div>

        {/* Product Info */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
            textTransform: 'uppercase', color: 'var(--accent)',
            background: 'var(--accent-dim)', padding: '4px 10px',
            borderRadius: 4, display: 'inline-block', marginBottom: 16, alignSelf: 'flex-start',
          }}>
            {product.category}
          </span>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 32, fontWeight: 800,
            lineHeight: 1.15, marginBottom: 16, color: 'var(--text-primary)',
          }}>
            {product.title}
          </h1>

          {/* Rating summary */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            marginBottom: 20,
            padding: '12px 16px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            width: 'fit-content',
          }}>
            {avgRating ? (
              <>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 28, fontWeight: 800, color: 'var(--yellow)',
                }}>
                  {avgRating}
                </span>
                <div>
                  <StarRating rating={parseFloat(avgRating)} size={16} />
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    {reviews.genuine.length} genuine review{reviews.genuine.length !== 1 ? 's' : ''}
                  </div>
                </div>
              </>
            ) : (
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                No reviews yet. Be the first!
              </span>
            )}
          </div>

          <p style={{
            fontSize: 15, color: 'var(--text-secondary)',
            lineHeight: 1.7, marginBottom: 28,
          }}>
            {product.description}
          </p>

          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 38, fontWeight: 800, color: 'var(--text-primary)',
          }}>
            ${product.price.toLocaleString()}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <button
              onClick={() => addToCart(product)}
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
              {cartQuantity > 0 ? `Add another to cart (${cartQuantity} in cart)` : 'Add to cart'}
            </button>

            <button
              onClick={() => navigate('/cart')}
              style={{
                padding: '11px 18px',
                background: 'transparent',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text-secondary)',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              View cart
            </button>
          </div>

          {/* Review count chips */}
          <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
            <span style={{
              fontSize: 12, padding: '5px 12px',
              background: 'var(--green-dim)',
              border: '1px solid rgba(62,207,142,0.2)',
              borderRadius: 20, color: 'var(--green)',
            }}>
              ✓ {reviews.genuine.length} Genuine
            </span>
            {reviews.spam.length > 0 && (
              <span style={{
                fontSize: 12, padding: '5px 12px',
                background: 'var(--red-dim)',
                border: '1px solid rgba(247,95,95,0.2)',
                borderRadius: 20, color: 'var(--red)',
              }}>
                🚨 {reviews.spam.length} Spam Detected
              </span>
            )}
            <span style={{
              fontSize: 12, padding: '5px 12px',
              background: 'var(--accent-dim)',
              border: '1px solid rgba(79,142,247,0.2)',
              borderRadius: 20, color: 'var(--accent)',
            }}>
              🤖 AI-Verified
            </span>
          </div>
        </div>
      </div>

      {/* Two-column layout: Reviews + Form */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 380px',
        gap: 40,
        alignItems: 'start',
      }}>
        {/* ── Left: Reviews ─────────────────────────────── */}
        <div>
          {/* Genuine Reviews */}
          <section style={{ marginBottom: 40 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20,
            }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>
                Genuine Reviews
              </h2>
              <span style={{
                fontSize: 12, fontWeight: 700,
                color: 'var(--green)', background: 'var(--green-dim)',
                border: '1px solid rgba(62,207,142,0.2)',
                padding: '3px 10px', borderRadius: 20,
              }}>
                {reviews.genuine.length}
              </span>
            </div>

            {loadingReviews ? (
              <Spinner />
            ) : reviews.genuine.length === 0 ? (
              <div style={{
                padding: '32px', textAlign: 'center',
                background: 'var(--bg-card)', border: '1px dashed var(--border)',
                borderRadius: 'var(--radius)', color: 'var(--text-muted)', fontSize: 14,
              }}>
                No genuine reviews yet. Be the first to review!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {reviews.genuine.map(review => (
                  <ReviewCard
                    key={review._id}
                    review={review}
                    isSpam={false}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Spam Reviews (collapsible) */}
          {reviews.spam.length > 0 && (
            <section>
              <button
                onClick={() => setShowSpam(s => !s)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--text-secondary)', marginBottom: 16, padding: 0,
                  fontFamily: 'var(--font-display)', fontSize: 16,
                  transition: 'color 0.15s',
                }}
              >
                <span style={{
                  background: 'var(--red-dim)',
                  border: '1px solid rgba(247,95,95,0.3)',
                  color: 'var(--red)',
                  borderRadius: 6, padding: '2px 8px', fontSize: 12, fontWeight: 700,
                }}>
                  🚨 {reviews.spam.length} SPAM
                </span>
                {showSpam ? '▾ Hide spam reviews' : '▸ Show spam reviews'}
              </button>

              {showSpam && (
                <div style={{
                  display: 'flex', flexDirection: 'column', gap: 12,
                  padding: '16px',
                  background: 'rgba(247,95,95,0.03)',
                  border: '1px solid rgba(247,95,95,0.12)',
                  borderRadius: 'var(--radius)',
                  animation: 'fadeIn 0.2s ease forwards',
                }}>
                  <p style={{ fontSize: 12, color: 'var(--red)', marginBottom: 4 }}>
                    These reviews were automatically flagged as spam by our AI model and are hidden from the main listing.
                  </p>
                  {reviews.spam.map(review => (
                    <ReviewCard
                      key={review._id}
                      review={review}
                      isSpam={true}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              )}
            </section>
          )}
        </div>

        {/* ── Right: Add Review form ─────────────────────── */}
        <div style={{
          position: 'sticky', top: 88,
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px 24px',
          animation: 'fadeUp 0.5s ease forwards',
        }}>
          {/* AI badge */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 12px',
            background: 'var(--accent-dim)',
            border: '1px solid rgba(79,142,247,0.2)',
            borderRadius: 8,
            marginBottom: 20,
          }}>
            <span style={{ fontSize: 16 }}>🤖</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
                AI Spam Detection
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                Reviews are analyzed by our ML model
              </div>
            </div>
          </div>

          <ReviewForm productId={id} onReviewAdded={handleReviewAdded} />
        </div>
      </div>

      {/* Responsive styles via inline style tag */}
      <style>{`
        @media (max-width: 900px) {
          .product-hero { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 380px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
