// src/components/ReviewForm.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StarRating from './StarRating';
import { submitReview } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function ReviewForm({ productId, onReviewAdded }) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [text, setText] = useState('');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isLoggedIn) {
    return (
      <div style={{
        background: 'var(--bg-elevated)',
        border: '1px dashed var(--border-light)',
        borderRadius: 'var(--radius)',
        padding: '24px',
        textAlign: 'center',
      }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 14, fontSize: 14 }}>
          You must be logged in to write a review.
        </p>
        <button
          onClick={() => navigate('/login')}
          style={{
            padding: '9px 20px',
            background: 'var(--accent-gradient)',
            border: 'none',
            borderRadius: 8,
            color: '#fff',
            fontWeight: 600,
            fontSize: 14,
            cursor: 'pointer',
          }}
        >
          Login to Review
        </button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (rating === 0) return setError('Please select a star rating.');
    if (text.trim().length < 5) return setError('Review must be at least 5 characters.');

    setLoading(true);
    try {
      const res = await submitReview({ text: text.trim(), rating, productId });
      const { review, spamDetected } = res.data;

      setSuccessMsg(
        spamDetected
          ? '⚠️ Your review was submitted but flagged as spam by our AI.'
          : '✅ Review submitted successfully!'
      );
      setText('');
      setRating(0);
      onReviewAdded?.(review, spamDetected);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    background: 'var(--bg)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: '10px 14px',
    color: 'var(--text-primary)',
    fontSize: 14,
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color 0.15s',
    resize: 'vertical',
    minHeight: 100,
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--text-primary)' }}>
        Write a Review
      </h3>

      {/* Star picker */}
      <div>
        <label style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
          Your Rating *
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <StarRating rating={rating} size={28} interactive onChange={setRating} />
          {rating > 0 && (
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {['', 'Terrible', 'Poor', 'Average', 'Good', 'Excellent'][rating]}
            </span>
          )}
        </div>
      </div>

      {/* Text area */}
      <div>
        <label style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
          Your Review *
        </label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Share your experience with this product..."
          style={inputStyle}
          maxLength={1000}
          onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
        />
        <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'right', marginTop: 4 }}>
          {text.length}/1000
        </div>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          padding: '10px 14px',
          background: 'var(--red-dim)',
          border: '1px solid rgba(247,95,95,0.25)',
          borderRadius: 8,
          fontSize: 13,
          color: 'var(--red)',
        }}>
          {error}
        </div>
      )}

      {/* Success */}
      {successMsg && (
        <div style={{
          padding: '10px 14px',
          background: successMsg.includes('spam') ? 'var(--yellow-dim)' : 'var(--green-dim)',
          border: `1px solid ${successMsg.includes('spam') ? 'rgba(247,201,72,0.25)' : 'rgba(62,207,142,0.25)'}`,
          borderRadius: 8,
          fontSize: 13,
          color: successMsg.includes('spam') ? 'var(--yellow)' : 'var(--green)',
        }}>
          {successMsg}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        style={{
          padding: '11px 24px',
          background: loading ? 'var(--border)' : 'var(--accent-gradient)',
          border: 'none',
          borderRadius: 8,
          color: loading ? 'var(--text-muted)' : '#fff',
          fontSize: 14,
          fontWeight: 600,
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.15s',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          alignSelf: 'flex-start',
        }}
      >
        {loading ? (
          <>
            <span style={{
              width: 14, height: 14,
              border: '2px solid var(--text-muted)',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 0.6s linear infinite',
              display: 'inline-block',
            }} />
            Analyzing with AI...
          </>
        ) : (
          'Submit Review'
        )}
      </button>
    </form>
  );
}
