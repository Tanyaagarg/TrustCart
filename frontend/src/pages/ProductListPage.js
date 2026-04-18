// src/pages/ProductListPage.js
import React, { useEffect, useState } from 'react';
import { getProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';

const Spinner = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-muted)', fontSize: 14 }}>
    <span style={{
      width: 18, height: 18,
      border: '2px solid var(--border)', borderTopColor: 'var(--accent)',
      borderRadius: '50%', animation: 'spin 0.7s linear infinite',
      display: 'inline-block',
    }} />
    Loading products...
  </div>
);

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getProducts();
        setProducts(res.data);
      } catch {
        setError('Failed to load products. Make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filtered = products.filter(p => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      {/* Page header */}
      <div style={{ marginBottom: 40, animation: 'fadeUp 0.4s ease forwards' }}>
        <h1 style={{ fontSize: 36, fontFamily: 'var(--font-display)', fontWeight: 800, marginBottom: 8 }}>
          All Products
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)' }}>
          Browse our catalog and read AI-verified genuine reviews.
        </p>
      </div>

      {/* Search + Filters */}
      <div style={{
        display: 'flex', gap: 12, flexWrap: 'wrap',
        marginBottom: 32, animation: 'fadeUp 0.45s ease forwards',
      }}>
        {/* Search input */}
        <div style={{ position: 'relative', flexGrow: 1, minWidth: 200 }}>
          <span style={{
            position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
            color: 'var(--text-muted)', fontSize: 16, pointerEvents: 'none',
          }}>🔍</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            style={{
              width: '100%', paddingLeft: 38, paddingRight: 14,
              paddingTop: 10, paddingBottom: 10,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              color: 'var(--text-primary)', fontSize: 14,
              fontFamily: 'var(--font-body)', outline: 'none',
              transition: 'border-color 0.15s',
            }}
            onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
            onBlur={e => (e.target.style.borderColor = 'var(--border)')}
          />
        </div>

        {/* Category filters */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '9px 16px',
                background: selectedCategory === cat ? 'var(--accent-gradient)' : 'var(--bg-card)',
                border: `1px solid ${selectedCategory === cat ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 20,
                color: selectedCategory === cat ? '#fff' : 'var(--text-secondary)',
                fontSize: 13, fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.15s',
                fontFamily: 'var(--font-body)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      {!loading && !error && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 16,
          marginBottom: 24, fontSize: 13, color: 'var(--text-muted)',
        }}>
          <span>{filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
          <span style={{ color: 'var(--border)' }}>•</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: 'var(--green-gradient)', display: 'inline-block',
            }} />
            AI spam detection active
          </span>
        </div>
      )}

      {/* States */}
      {loading && (
        <div style={{ paddingTop: 60, display: 'flex', justifyContent: 'center' }}>
          <Spinner />
        </div>
      )}

      {error && (
        <div style={{
          padding: '20px 24px',
          background: 'var(--red-dim)',
          border: '1px solid rgba(247,95,95,0.25)',
          borderRadius: 'var(--radius)',
          color: 'var(--red)', fontSize: 14,
        }}>
          {error}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div style={{
          textAlign: 'center', paddingTop: 60,
          color: 'var(--text-muted)', fontSize: 14,
        }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          No products match your search.
        </div>
      )}

      {/* Product grid */}
      {!loading && !error && filtered.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {filtered.map((product, i) => (
            <div
              key={product._id}
              style={{
                animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
              }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
