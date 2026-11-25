"use client";

import { useState, useEffect } from "react";

const KEY = "savedTips";

// Bookmarked tip ids, persisted in localStorage.
export default function useSavedTips() {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem(KEY) || "[]"));
    } catch {}
  }, []);

  function toggle(id) {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  return { saved, toggle };
}
