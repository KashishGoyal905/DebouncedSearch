import { useState } from 'react'
import './App.css'
import useDebounce from './hooks/useDebounce';
import { useQuery } from '@tanstack/react-query';
import { useTheme } from 'next-themes';
import fetchProducts from './services/fetchProducts';

const THEME_OPTIONS = ['light', 'dark', 'system'] as const;

function App() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);
  const trimmedQuery = debouncedQuery.trim();
  const { theme, setTheme } = useTheme();

  const { data, isError, error, isLoading } = useQuery({
    queryKey: ['products', trimmedQuery],
    queryFn: ({ signal }) => fetchProducts(trimmedQuery, signal),
    enabled: trimmedQuery.length > 0,
    staleTime: 30_000,
  });

  return (
    <main className="page">
      <div className="container">
        <header className="header">
          <div className="header-top">
            <span className="badge">TanStack Query</span>
            <div className="theme-switcher" role="group" aria-label="Theme">
              {THEME_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`theme-btn ${theme === option ? 'active' : ''}`}
                  onClick={() => setTheme(option)}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <h1 className="title">Product Search</h1>
          <p className="subtitle">
            Instant debounced search with automatic request cancellation and caching.
          </p>
        </header>

        <section className="search-section">
          <label htmlFor="search" className="sr-only">
            Search products
          </label>
          <div className="search-box">
            <svg
              className="search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="Search products (e.g. phone, laptop, watch)..."
              id="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="search-actions">
              {isLoading && <span className="spinner" aria-label="Loading" />}
              {query.length > 0 && (
                <button
                  type="button"
                  className="clear-btn"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="query-meta" aria-label="Search state">
          <div className="meta-pill">
            <span className="meta-label">Query:</span>
            <span className="meta-value">{query || '—'}</span>
          </div>
          <div className="meta-pill">
            <span className="meta-label">Debounced:</span>
            <span className="meta-value">{debouncedQuery || '—'}</span>
          </div>
        </section>

        {isError && (
          <div className="error-banner" role="alert">
            <span>{error.message}</span>
          </div>
        )}

        {isLoading && (
          <div className="skeleton-list" aria-busy="true" aria-label="Loading results">
            {[1, 2, 3].map((item) => (
              <div key={item} className="skeleton-card">
                <div className="skeleton-line short" />
                <div className="skeleton-line long" />
              </div>
            ))}
          </div>
        )}

        {!isError && !isLoading && !data && (
          <div className="state-card">
            <p className="state-title">Start typing to search</p>
            <p className="state-desc">
              Results will appear here after you pause typing for 500ms.
            </p>
          </div>
        )}

        {data && (
          <>
            {data.products.length === 0 ? (
              <div className="state-card">
                <p className="state-title">No results found</p>
                <p className="state-desc">
                  Try adjusting your search terms to find what you’re looking for.
                </p>
              </div>
            ) : (
              <>
                <div className="results-header">
                  <span>
                    Showing <strong>{data.products.length}</strong> of{' '}
                    <strong>{data.total}</strong> results
                  </span>
                </div>
                <ul className="results-list">
                  {data.products.map((product) => (
                    <li key={product.id} className="product-card">
                      <div className="product-info">
                        <h2 className="product-title">{product.title}</h2>
                        <p className="product-description">{product.description}</p>
                      </div>
                      <span className="product-price">
                        ${product.price.toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default App;
