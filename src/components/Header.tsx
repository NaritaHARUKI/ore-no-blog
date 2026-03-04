"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header({
  onSearchOpen,
}: {
  onSearchOpen: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <div className="inner">
        <Link href="/" className="logo">
          ore-no-blog
        </Link>
        <nav className="nav">
          <Link href="/" className="nav-link">
            Home
          </Link>
          <Link href="/tags" className="nav-link">
            Tags
          </Link>
          <button
            onClick={onSearchOpen}
            className="search-btn"
            aria-label="検索を開く"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <kbd className="kbd">⌘K</kbd>
          </button>
        </nav>
      </div>
      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 40;
          background-color: rgba(224, 232, 240, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid transparent;
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
          will-change: box-shadow;
        }
        .header.scrolled {
          box-shadow: var(--shadow-neu-raised-sm);
          border-bottom-color: rgba(197, 205, 214, 0.4);
        }
        .inner {
          max-width: 64rem;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          transition: padding 0.3s ease;
        }
        .scrolled .inner {
          padding: 0.625rem 1.5rem;
        }
        .inner :global(.logo) {
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--color-neu-text);
          text-decoration: none;
          transition: font-size 0.3s ease;
        }
        .scrolled .inner :global(.logo) {
          font-size: 1.125rem;
        }
        .nav {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .nav :global(.nav-link) {
          border-radius: var(--radius-neu-sm);
          padding: 0.375rem 0.75rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-neu-text-light);
          text-decoration: none;
          transition: box-shadow 0.15s;
        }
        .nav :global(.nav-link:hover) {
          box-shadow: var(--shadow-neu-raised-sm);
        }
        .search-btn {
          margin-left: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.375rem;
          border-radius: var(--radius-neu-sm);
          padding: 0.375rem 0.75rem;
          font-size: 0.875rem;
          color: var(--color-neu-text-light);
          background: none;
          border: none;
          cursor: pointer;
          box-shadow: var(--shadow-neu-raised-sm);
          transition: box-shadow 0.15s;
        }
        .search-btn:hover {
          box-shadow: var(--shadow-neu-inset-sm);
        }
        .kbd {
          display: none;
          border-radius: 4px;
          background: rgba(197, 205, 214, 0.4);
          padding: 0.125rem 0.375rem;
          font-family: var(--font-mono);
          font-size: 0.75rem;
        }
        @media (min-width: 640px) {
          .kbd {
            display: inline-block;
          }
        }
      `}</style>
    </header>
  );
}
