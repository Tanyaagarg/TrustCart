// src/components/StarRating.js
import React from 'react';

/**
 * StarRating – renders filled/half/empty stars
 * Props:
 *   rating    {number}  0–5
 *   size      {number}  px, default 16
 *   interactive {bool}  clickable input mode
 *   onChange  {fn}      called with new rating when interactive
 */
export default function StarRating({ rating = 0, size = 16, interactive = false, onChange }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div
      style={{
        display: 'inline-flex',
        gap: 2,
        cursor: interactive ? 'pointer' : 'default',
      }}
      role={interactive ? 'radiogroup' : undefined}
      aria-label={`Rating: ${rating} out of 5`}
    >
      {stars.map((star) => {
        const filled = star <= Math.floor(rating);
        const half = !filled && star - 0.5 <= rating;
        const color = filled || half ? 'var(--yellow)' : 'var(--border-light)';

        return (
          <span
            key={star}
            onClick={interactive ? () => onChange?.(star) : undefined}
            style={{
              fontSize: size,
              color,
              lineHeight: 1,
              transition: 'color 0.15s ease',
              userSelect: 'none',
            }}
            onMouseEnter={
              interactive
                ? (e) => {
                    e.currentTarget.parentElement
                      .querySelectorAll('span')
                      .forEach((s, i) => {
                        s.style.color = i < star ? 'var(--yellow)' : 'var(--border-light)';
                      });
                  }
                : undefined
            }
            onMouseLeave={
              interactive
                ? (e) => {
                    e.currentTarget.parentElement
                      .querySelectorAll('span')
                      .forEach((s, i) => {
                        s.style.color =
                          i < Math.floor(rating) ? 'var(--yellow)' : 'var(--border-light)';
                      });
                  }
                : undefined
            }
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
