"use client";

import type { TocItem } from "@/lib/types";

export default function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <details open className="toc">
      <summary>目次</summary>
      <nav>
        <ul>
          {items.map((item) => (
            <li key={item.id} className={item.level === 3 ? "indent" : ""}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <style jsx>{`
        .toc {
          margin-bottom: 2rem;
          border-radius: var(--radius-neu);
          background-color: var(--color-neu-bg);
          padding: 1.25rem;
          box-shadow: var(--shadow-neu-inset);
        }
        summary {
          cursor: pointer;
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--color-neu-text);
        }
        nav {
          margin-top: 0.75rem;
        }
        ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
          font-size: 0.875rem;
        }
        li.indent {
          padding-left: 1rem;
        }
        a {
          color: var(--color-neu-text-light);
          text-decoration: none;
          transition: color 0.15s;
        }
        a:hover {
          color: var(--color-neu-accent);
        }
      `}</style>
    </details>
  );
}
