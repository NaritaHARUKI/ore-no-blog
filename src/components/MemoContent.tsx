"use client";

import { useEffect, useRef, useState } from "react";

type MemoPosition = { top: number; left: number };
type OpenMemo = { trigger: HTMLButtonElement; term: string; body: string };

export default function MemoContent({ html }: { html: string }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [memo, setMemo] = useState<OpenMemo | null>(null);
  const [position, setPosition] = useState<MemoPosition>({ top: 0, left: 0 });

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest<HTMLButtonElement>("[data-memo-trigger]");
      if (!trigger || !content.contains(trigger)) return;

      event.preventDefault();
      if (memo?.trigger === trigger) {
        setMemo(null);
        return;
      }

      const rect = trigger.getBoundingClientRect();
      const width = Math.min(320, window.innerWidth * 0.82);
      const estimatedHeight = 180;
      const above = rect.bottom + estimatedHeight > window.innerHeight;
      const left = Math.max(9, Math.min(rect.left, window.innerWidth - width - 9));
      const top = above ? Math.max(9, rect.top - estimatedHeight - 8) : rect.bottom + 8;
      setPosition({ top, left });
      setMemo({
        trigger,
        term: trigger.dataset.memoTerm ?? "",
        body: trigger.dataset.memoBody ?? "",
      });
    };

    content.addEventListener("click", onClick);
    return () => content.removeEventListener("click", onClick);
  }, [memo]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    content.querySelectorAll<HTMLButtonElement>("[data-memo-trigger]").forEach((trigger) => {
      trigger.setAttribute("aria-expanded", String(memo?.trigger === trigger));
    });
  }, [memo]);

  useEffect(() => {
    if (!memo) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".handwritten-memo-popup, [data-memo-trigger]")) return;
      if (target === memo.trigger || memo.trigger.contains(target as Node)) return;
      setMemo(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMemo(null);
        memo.trigger.focus();
      }
    };
    const closeOnScroll = () => setMemo(null);

    document.addEventListener("click", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("scroll", closeOnScroll, true);
    return () => {
      document.removeEventListener("click", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("scroll", closeOnScroll, true);
    };
  }, [memo]);

  return (
    <>
      <div
        ref={contentRef}
        className="prose-neu"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {memo && (
        <section
          className="handwritten-memo-popup"
          role="dialog"
          aria-label={`メモ：${memo.term}`}
          style={{ top: position.top, left: position.left }}
        >
          <button
            type="button"
            className="handwritten-memo-close"
            aria-label="メモを閉じる"
            onClick={() => {
              setMemo(null);
              memo.trigger.focus();
            }}
          >
            ×
          </button>
          <h2>メモ：{memo.term}</h2>
          <p>{memo.body}</p>
        </section>
      )}
    </>
  );
}
