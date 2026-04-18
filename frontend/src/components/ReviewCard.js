// src/components/ReviewCard.js
import React from 'react';
import StarRating from './StarRating';
import { useAuth } from '../context/AuthContext';
import { deleteReview } from '../utils/api';

export default function ReviewCard({ review, isSpam = false, onDelete }) {
  const { user } = useAuth();
  const isOwner = user && review.userId?._id === user.id;

  const date = new Date(review.createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  const handleDelete = async () => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await deleteReview(review._id);
      onDelete?.(review._id);
    } catch {
      alert('Failed to delete review.');
    }
  };

  return (
    <div style={{
      background: isSpam ? 'rgba(247,95,95,0.04)' : 'var(--bg-elevated)',
      border: `1px solid ${isSpam ? 'rgba(247,95,95,0.2)' : 'var(--border)'}`,
      borderRadius: 'var(--radius)',
      padding: '16px 20px',
      animation: 'fadeUp 0.3s ease forwards',
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
        {/* Author + date */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: isSpam ? 'var(--red-dim)' : 'var(--accent-dim)',
            border: `1px solid ${isSpam ? 'rgba(247,95,95,0.3)' : 'var(--border)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700,
            color: isSpam ? 'var(--red)' : 'var(--accent)',
            fontFamily: 'var(--font-display)',
            flexShrink: 0,
          }}>
            {review.userId?.name?.[0]?.toUpperCase() || '?'}
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
              {review.userId?.name || 'Anonymous'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{date}</div>
          </div>
        </div>

        {/* Right: badges + delete */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {isSpam && (
            <span style={{
              fontSize: 11, fontWeight: 700, letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--red)', background: 'var(--red-dim)',
              padding: '3px 8px', borderRadius: 4,
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              🚨 Spam
            </span>
          )}
          {review.spamScore > 0 && (
            <span style={{
              fontSize: 11, color: 'var(--text-muted)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              padding: '3px 7px', borderRadius: 4,
            }}>
              {Math.round(review.spamScore * 100)}% spam score
            </span>
          )}
          {isOwner && (
            <button
              onClick={handleDelete}
              title="Delete your review"
              style={{
                background: 'none', border: 'none',
                color: 'var(--text-muted)', cursor: 'pointer',
                fontSize: 14, padding: '2px 6px',
                borderRadius: 4,
                transition: 'color 0.15s',
              }}
              onMouseEnter={e => (e.target.style.color = 'var(--red)')}
              onMouseLeave={e => (e.target.style.color = 'var(--text-muted)')}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Stars */}
      <div style={{ marginBottom: 8 }}>
        <StarRating rating={review.rating} size={14} />
      </div>

      {/* Review text */}
      <p style={{
        fontSize: 14,
        color: isSpam ? 'var(--text-muted)' : 'var(--text-secondary)',
        lineHeight: 1.65,
      }}>
        {review.text}
      </p>
    </div>
  );
}
