import { useMemo } from "react";
import { Link } from "react-router-dom";
import { questionSets } from "../data/questionBank";
import { useProgress } from "../hooks/useProgress";
import { useBookmarks } from "../hooks/useBookmarks";

type Tab = "bookmarks" | "wrong";

import { useState } from "react";

export function ReviewPage() {
  const [tab, setTab] = useState<Tab>("wrong");
  const { getAnswer } = useProgress();
  const { bookmarks, isBookmarked } = useBookmarks();

  // Find sets with wrong answers
  const wrongSets = useMemo(() => {
    return questionSets.filter((set) =>
      set.questions.some((q) => {
        const key = `${set.id}-q${q.number}`;
        const userAnswer = getAnswer(key);
        return userAnswer && userAnswer !== q.answer && q.answer;
      })
    );
  }, [getAnswer]);

  // Find bookmarked sets
  const bookmarkedSets = useMemo(() => {
    return questionSets.filter((set) => isBookmarked(set.id));
  }, [bookmarks, isBookmarked]);

  const displaySets = tab === "bookmarks" ? bookmarkedSets : wrongSets;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-800">Review</span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Review</h1>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 rounded-lg p-1 w-fit">
        <button
          onClick={() => setTab("wrong")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === "wrong"
              ? "bg-white text-gray-800 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Wrong Answers ({wrongSets.length})
        </button>
        <button
          onClick={() => setTab("bookmarks")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === "bookmarks"
              ? "bg-white text-gray-800 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Bookmarks ({bookmarkedSets.length})
        </button>
      </div>

      {/* Set list */}
      {displaySets.length > 0 ? (
        <div className="space-y-3">
          {displaySets.map((set) => {
            const wrongCount = set.questions.filter((q) => {
              const key = `${set.id}-q${q.number}`;
              const userAnswer = getAnswer(key);
              return userAnswer && userAnswer !== q.answer && q.answer;
            }).length;

            return (
              <Link
                key={set.id}
                to={`/practice/${set.year}/${set.id}`}
                className="block bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-medium text-gray-800">
                      {set.year} ({set.yearCE}) — Q{set.questionRange[0]}-
                      {set.questionRange[1]}
                    </span>
                    <span className="ml-3 text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                      {set.passageType}
                    </span>
                  </div>
                  {tab === "wrong" && (
                    <span className="text-sm text-red-600 font-medium">
                      {wrongCount} wrong
                    </span>
                  )}
                </div>
                {set.passage && (
                  <div className="mt-2 text-sm text-gray-500 line-clamp-1">
                    {set.passage.slice(0, 100)}...
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          {tab === "bookmarks"
            ? "No bookmarked sets yet. Use the bookmark button while practicing to save sets for review."
            : "No wrong answers yet. Start practicing to track your progress!"}
        </div>
      )}
    </div>
  );
}
