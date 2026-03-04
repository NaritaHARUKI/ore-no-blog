"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearch } from "./SearchProvider";

export default function SearchDialog() {
  const { open, setOpen, query, setQuery, results, loading } = useSearch();
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    setActiveIndex(0);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [results]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      navigate(results[activeIndex].slug);
    }
  }

  function navigate(slug: string) {
    setOpen(false);
    router.push(`/blog/${slug}`);
  }

  if (!open) return null;

  return (
    <div className="overlay" onClick={() => setOpen(false)}>
      <div className="dialog" onClick={(e) => e.stopPropagation()}>
        <div className="input-row">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="search-icon"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="記事を検索..."
            className="input"
          />
          <kbd className="esc">ESC</kbd>
        </div>

        {loading && <p className="message">読み込み中...</p>}

        {!loading && query && results.length === 0 && (
          <p className="message">見つかりませんでした</p>
        )}

        {results.length > 0 && (
          <ul className="results">
            {results.map((post, i) => (
              <li key={post.slug}>
                <button
                  onClick={() => navigate(post.slug)}
                  className={`result-item ${i === activeIndex ? "active" : ""}`}
                >
                  <span className="result-title">{post.title}</span>
                  <span className="result-desc">{post.description}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <style jsx>{`
        .overlay {
          position: fixed;
          inset: 0;
          z-index: 50;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          background: rgba(44, 62, 80, 0.2);
          padding-top: 15vh;
          backdrop-filter: blur(4px);
        }
        .dialog {
          width: 100%;
          max-width: 32rem;
          border-radius: var(--radius-neu);
          background-color: var(--color-neu-bg);
          padding: 1rem;
          box-shadow: var(--shadow-neu-raised);
        }
        .input-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-radius: var(--radius-neu-sm);
          background-color: var(--color-neu-bg);
          padding: 0.75rem 1rem;
          box-shadow: var(--shadow-neu-inset);
        }
        .search-icon {
          flex-shrink: 0;
          color: var(--color-neu-text-light);
        }
        .input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--color-neu-text);
          font-size: 1rem;
        }
        .input::placeholder {
          color: rgba(90, 122, 150, 0.6);
        }
        .esc {
          border-radius: 4px;
          background: rgba(197, 205, 214, 0.4);
          padding: 0.125rem 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--color-neu-text-light);
        }
        .message {
          padding: 1.5rem 1rem;
          text-align: center;
          font-size: 0.875rem;
          color: var(--color-neu-text-light);
        }
        .results {
          margin-top: 0.75rem;
          max-height: 20rem;
          overflow-y: auto;
          list-style: none;
          padding: 0;
          margin-bottom: 0;
        }
        .result-item {
          width: 100%;
          border-radius: var(--radius-neu-sm);
          padding: 0.75rem 1rem;
          text-align: left;
          background: none;
          border: none;
          cursor: pointer;
          transition: box-shadow 0.15s;
        }
        .result-item:hover {
          box-shadow: var(--shadow-neu-raised-sm);
        }
        .result-item.active {
          box-shadow: var(--shadow-neu-inset-sm);
        }
        .result-title {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-neu-text);
        }
        .result-desc {
          display: block;
          margin-top: 0.125rem;
          font-size: 0.75rem;
          color: var(--color-neu-text-light);
        }
      `}</style>
    </div>
  );
}
