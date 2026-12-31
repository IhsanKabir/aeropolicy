"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  searchEntries,
  groupResultsByType,
  CATEGORY_LABELS,
  type SearchEntry,
  type SearchResultType,
} from "@/lib/search";

const DEBOUNCE_MS = 150;
const RESULT_ORDER: SearchResultType[] = ["airline", "airport", "policy"];
const MAX_PER_CATEGORY = 5;

function useDebounce(value: string, delay: number): string {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase().trim());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-accent-light text-accent font-semibold rounded-sm">
        {text.slice(idx, idx + query.trim().length)}
      </mark>
      {text.slice(idx + query.trim().length)}
    </>
  );
}

interface ResultItemProps {
  entry: SearchEntry;
  query: string;
  isActive: boolean;
  onSelect: () => void;
}

function ResultItem({ entry, query, isActive, onSelect }: ResultItemProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (isActive && ref.current) {
      ref.current.scrollIntoView({ block: "nearest" });
    }
  }, [isActive]);

  return (
    <Link
      ref={ref}
      href={entry.href}
      onClick={onSelect}
      className={`flex items-start gap-3 px-4 py-2.5 transition-colors ${
        isActive ? "bg-surface-hover" : "hover:bg-surface-hover"
      }`}
      aria-selected={isActive}
    >
      <span className="mt-0.5 text-muted text-xs font-mono uppercase tracking-wider w-14 shrink-0 pt-0.5">
        {entry.type === "airline"
          ? entry.label.match(/\(([^)]+)\)/)?.[1] ?? ""
          : entry.type === "airport"
          ? entry.label.split("—")[0].trim()
          : ""}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-foreground leading-tight">
          {highlightMatch(
            entry.type === "airline"
              ? entry.label.replace(/\s*\([^)]+\)$/, "")
              : entry.type === "airport"
              ? entry.label.split("—").slice(1).join("—").trim()
              : entry.label,
            query
          )}
        </span>
        <span className="block text-xs text-muted mt-0.5 leading-tight">
          {highlightMatch(entry.description, query)}
        </span>
      </span>
    </Link>
  );
}

export function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debouncedQuery = useDebounce(query, DEBOUNCE_MS);

  const rawResults = debouncedQuery.length > 0 ? searchEntries(debouncedQuery) : [];
  const grouped = groupResultsByType(rawResults);

  // Build a flat ordered list for keyboard navigation
  const flatResults: SearchEntry[] = RESULT_ORDER.flatMap(
    (type) => grouped[type].slice(0, MAX_PER_CATEGORY)
  );

  const hasResults = flatResults.length > 0;

  const closeModal = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(-1);
  }, []);

  const openModal = useCallback(() => {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  }, []);

  // Global keyboard shortcut
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        if (open) {
          closeModal();
        } else {
          openModal();
        }
      }
      if (e.key === "Escape" && open) {
        closeModal();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, openModal, closeModal]);

  // Reset active index when results change
  useEffect(() => {
    setActiveIndex(-1);
  }, [debouncedQuery]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!hasResults) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, flatResults.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && flatResults[activeIndex]) {
        // Programmatic navigation — close then follow the link
        const href = flatResults[activeIndex].href;
        closeModal();
        window.location.href = href;
      }
    }
  }

  // Track which position in flat list each grouped entry maps to
  let globalIndex = 0;

  return (
    <>
      {/* Trigger button (desktop) */}
      <button
        type="button"
        onClick={openModal}
        aria-label="Search"
        className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm text-muted border border-border rounded-lg bg-surface hover:bg-surface-hover transition-colors min-w-[200px]"
      >
        <SearchIcon className="w-3.5 h-3.5 shrink-0" />
        <span className="flex-1 text-left">Search…</span>
        <kbd className="hidden lg:inline-flex items-center gap-0.5 text-[10px] font-mono bg-background border border-border rounded px-1 py-0.5 text-muted">
          <span>⌘</span><span>K</span>
        </kbd>
      </button>

      {/* Trigger icon (mobile) */}
      <button
        type="button"
        onClick={openModal}
        aria-label="Search"
        className="sm:hidden p-2 text-muted hover:text-foreground transition-colors"
      >
        <SearchIcon className="w-5 h-5" />
      </button>

      {/* Modal backdrop + panel */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={closeModal}
            aria-hidden="true"
          />

          {/* Panel */}
          <div
            ref={containerRef}
            className="relative w-full max-w-xl bg-surface border border-border rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              <SearchIcon className="w-4 h-4 text-muted shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search airlines, airports, policy types…"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted outline-none"
                aria-label="Search query"
                aria-controls="search-results"
                aria-expanded={hasResults}
                role="combobox"
                aria-autocomplete="list"
                aria-activedescendant={
                  activeIndex >= 0
                    ? `search-result-${activeIndex}`
                    : undefined
                }
              />
              <button
                type="button"
                onClick={closeModal}
                className="text-xs text-muted border border-border rounded px-1.5 py-0.5 hover:bg-surface-hover transition-colors font-mono"
                aria-label="Close search"
              >
                Esc
              </button>
            </div>

            {/* Results */}
            <div
              id="search-results"
              role="listbox"
              aria-label="Search results"
              className="max-h-[60vh] overflow-y-auto"
            >
              {debouncedQuery.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-muted">
                  Type to search airlines, airports, or policy types
                </div>
              )}

              {debouncedQuery.length > 0 && !hasResults && (
                <div className="px-4 py-8 text-center text-sm text-muted">
                  No results for{" "}
                  <span className="font-medium text-foreground">
                    &ldquo;{debouncedQuery}&rdquo;
                  </span>
                </div>
              )}

              {hasResults &&
                RESULT_ORDER.map((type) => {
                  const items = grouped[type].slice(0, MAX_PER_CATEGORY);
                  if (items.length === 0) return null;

                  return (
                    <div key={type}>
                      <div className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted bg-background border-b border-border">
                        {CATEGORY_LABELS[type]}
                      </div>
                      {items.map((entry) => {
                        const idx = globalIndex++;
                        return (
                          <div key={entry.href} id={`search-result-${idx}`} role="option">
                            <ResultItem
                              entry={entry}
                              query={debouncedQuery}
                              isActive={activeIndex === idx}
                              onSelect={closeModal}
                            />
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
            </div>

            {/* Footer hint */}
            {hasResults && (
              <div className="flex items-center gap-4 px-4 py-2 border-t border-border bg-background text-[11px] text-muted">
                <span className="flex items-center gap-1">
                  <kbd className="border border-border rounded px-1 font-mono">↑↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="border border-border rounded px-1 font-mono">↵</kbd>
                  select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="border border-border rounded px-1 font-mono">Esc</kbd>
                  close
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="8.5" cy="8.5" r="5.5" />
      <line x1="12.5" y1="12.5" x2="17" y2="17" />
    </svg>
  );
}
