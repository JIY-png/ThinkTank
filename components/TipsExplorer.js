"use client";

import { useState } from "react";
import { BookmarkIcon as BookmarkOutline, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as BookmarkSolid } from "@heroicons/react/24/solid";
import TipCard from "@/components/TipCard";
import useSavedTips from "@/lib/useSavedTips";
import { tips, categories } from "@/lib/tips";

// Tips grid with search, category filter and bookmarks.
export default function TipsExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [savedOnly, setSavedOnly] = useState(false);
  const { saved, toggle } = useSavedTips();

  const q = query.trim().toLowerCase();
  const visible = tips.filter(
    (t) =>
      (category === "All" || t.category === category) &&
      (!savedOnly || saved.includes(t.id)) &&
      (!q || `${t.title} ${t.description}`.toLowerCase().includes(q))
  );

  return (
    <>
      <div className="toolbar">
        <label className="search">
          <MagnifyingGlassIcon className="search-icon" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search tips"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search tips"
          />
        </label>
        <div className="chips">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              className={`chip${category === c ? " active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
          <button
            className={`chip${savedOnly ? " active" : ""}`}
            onClick={() => setSavedOnly((v) => !v)}
          >
            Saved ({saved.length})
          </button>
        </div>
      </div>

      {visible.length === 0 && <p>No tips match. Try a different search or filter.</p>}
      <div className="grid">
        {visible.map(({ id, Icon, title, description, category: cat }) => {
          const isSaved = saved.includes(id);
          const Bookmark = isSaved ? BookmarkSolid : BookmarkOutline;
          return (
            <TipCard
              key={id}
              icon={<Icon aria-hidden="true" />}
              title={title}
              description={description}
              badge={cat}
              action={
                <button
                  className="bookmark"
                  onClick={() => toggle(id)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? `Remove ${title} from saved` : `Save ${title}`}
                >
                  <Bookmark />
                </button>
              }
            />
          );
        })}
      </div>
    </>
  );
}
