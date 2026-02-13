import { useState, useCallback, useEffect } from "react";

const STORAGE_KEY = "cap-exam-bookmarks";

function loadBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return [];
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(loadBookmarks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = useCallback((setId: string) => {
    setBookmarks((prev) =>
      prev.includes(setId) ? prev.filter((id) => id !== setId) : [...prev, setId]
    );
  }, []);

  const isBookmarked = useCallback(
    (setId: string) => bookmarks.includes(setId),
    [bookmarks]
  );

  return { bookmarks, toggleBookmark, isBookmarked };
}
