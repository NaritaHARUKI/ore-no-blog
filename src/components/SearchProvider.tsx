"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Fuse from "fuse.js";
import type { PostMeta } from "@/lib/types";

interface SearchContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  query: string;
  setQuery: (v: string) => void;
  results: PostMeta[];
  loading: boolean;
}

const SearchContext = createContext<SearchContextValue>({
  open: false,
  setOpen: () => {},
  query: "",
  setQuery: () => {},
  results: [],
  loading: false,
});

export function useSearch() {
  return useContext(SearchContext);
}

export default function SearchProvider({
  children,
  open,
  onOpenChange,
}: {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PostMeta[]>([]);
  const [loading, setLoading] = useState(false);
  const fuseRef = useRef<Fuse<PostMeta> | null>(null);
  const indexLoaded = useRef(false);

  const loadIndex = useCallback(async () => {
    if (indexLoaded.current) return;
    indexLoaded.current = true;
    setLoading(true);
    try {
      const res = await fetch("/search-index.json");
      const data: PostMeta[] = await res.json();
      fuseRef.current = new Fuse(data, {
        keys: [
          { name: "title", weight: 2 },
          { name: "description", weight: 1 },
          { name: "tags", weight: 1.5 },
        ],
        threshold: 0.4,
        includeScore: true,
      });
    } catch {
      indexLoaded.current = false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Load index when dialog opens
  useEffect(() => {
    if (open) {
      loadIndex();
    }
  }, [open, loadIndex]);

  // Cmd+K shortcut
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  // Search on query change
  useEffect(() => {
    if (!fuseRef.current || !query.trim()) {
      setResults([]);
      return;
    }
    const fuseResults = fuseRef.current.search(query);
    setResults(fuseResults.map((r) => r.item));
  }, [query]);

  // Reset query on close
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  return (
    <SearchContext.Provider
      value={{
        open,
        setOpen: onOpenChange,
        query,
        setQuery,
        results,
        loading,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}
