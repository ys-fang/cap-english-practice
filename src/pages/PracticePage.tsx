import { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  getSetsByYear,
  getSetById,
  getYears,
  getPassageTypes,
  questionSets,
} from "../data/questionBank";
import { useProgress } from "../hooks/useProgress";
import { useBookmarks } from "../hooks/useBookmarks";
import { QuestionSetView } from "../components/QuestionSet";
import { ExamSelector } from "../components/ExamSelector";
import type { AnswerChoice, PassageType } from "../types/exam";

export function PracticePage() {
  const { year: yearParam, setId: setIdParam } = useParams();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<PassageType | "all">("all");
  const { submitAnswer, getAnswer } = useProgress();
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const selectedYear = yearParam ? Number(yearParam) : null;
  const years = getYears();
  const passageTypes = getPassageTypes();

  // Get filtered sets
  const filteredSets = useMemo(() => {
    let sets = selectedYear ? getSetsByYear(selectedYear) : questionSets;
    if (selectedType !== "all") {
      sets = sets.filter((s) => s.passageType === selectedType);
    }
    return sets;
  }, [selectedYear, selectedType]);

  // Current set (if viewing a specific one)
  const currentSet = setIdParam ? getSetById(setIdParam) : null;

  // Build user answers map for current set
  const userAnswers = useMemo(() => {
    if (!currentSet) return {};
    const map: Record<string, AnswerChoice | undefined> = {};
    for (const q of currentSet.questions) {
      const key = `${currentSet.id}-q${q.number}`;
      map[key] = getAnswer(key);
    }
    return map;
  }, [currentSet, getAnswer]);

  // If viewing a specific set
  if (currentSet) {
    // Find next/prev sets for navigation
    const allSets = selectedYear
      ? getSetsByYear(selectedYear)
      : questionSets;
    const currentIndex = allSets.findIndex((s) => s.id === currentSet.id);
    const prevSet = currentIndex > 0 ? allSets[currentIndex - 1] : null;
    const nextSet =
      currentIndex < allSets.length - 1 ? allSets[currentIndex + 1] : null;

    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/practice/${currentSet.year}`}
            className="hover:text-blue-600"
          >
            {currentSet.year} ({currentSet.yearCE})
          </Link>
          <span>/</span>
          <span className="text-gray-800">
            Q{currentSet.questionRange[0]}-{currentSet.questionRange[1]}
          </span>
        </div>

        <QuestionSetView
          set={currentSet}
          userAnswers={userAnswers}
          isBookmarked={isBookmarked(currentSet.id)}
          onAnswer={submitAnswer}
          onBookmark={() => toggleBookmark(currentSet.id)}
        />

        {/* Navigation */}
        <div className="mt-8 flex justify-between items-center border-t border-gray-200 pt-4">
          {prevSet ? (
            <Link
              to={`/practice/${currentSet.year}/${prevSet.id}`}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              &larr; Q{prevSet.questionRange[0]}-{prevSet.questionRange[1]}
            </Link>
          ) : (
            <div />
          )}
          {nextSet ? (
            <Link
              to={`/practice/${currentSet.year}/${nextSet.id}`}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Q{nextSet.questionRange[0]}-{nextSet.questionRange[1]} &rarr;
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    );
  }

  // Set list view
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <span>/</span>
        {selectedYear ? (
          <span className="text-gray-800">
            {selectedYear} ({selectedYear + 1911})
          </span>
        ) : (
          <span className="text-gray-800">All Years</span>
        )}
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-4">
        {selectedYear
          ? `${selectedYear} (${selectedYear + 1911}) — Part 2 Question Sets`
          : "All Question Sets"}
      </h1>

      {/* Filters */}
      <div className="mb-6">
        <ExamSelector
          years={years}
          passageTypes={passageTypes}
          selectedYear={selectedYear}
          selectedType={selectedType}
          onYearChange={(y) => {
            navigate(y ? `/practice/${y}` : `/practice`);
          }}
          onTypeChange={setSelectedType}
        />
      </div>

      {/* Set list */}
      <div className="space-y-3">
        {filteredSets.map((set) => {
          const answered = set.questions.filter((q) =>
            getAnswer(`${set.id}-q${q.number}`)
          ).length;
          const correct = set.questions.filter(
            (q) => getAnswer(`${set.id}-q${q.number}`) === q.answer
          ).length;

          return (
            <Link
              key={set.id}
              to={`/practice/${set.year}/${set.id}`}
              className="block bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium text-gray-800">
                    Q{set.questionRange[0]}-{set.questionRange[1]}
                  </span>
                  {!selectedYear && (
                    <span className="ml-2 text-sm text-gray-500">
                      ({set.year})
                    </span>
                  )}
                  <span className="ml-3 text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                    {set.passageType}
                  </span>
                  {set.hasImage && (
                    <span className="ml-2 text-xs px-2 py-0.5 rounded bg-amber-100 text-amber-700">
                      has image
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500">
                  {answered > 0 ? (
                    <span>
                      {answered}/{set.questions.length} done
                      {answered === set.questions.length && (
                        <span className="ml-1 text-green-600">
                          ({Math.round((correct / set.questions.length) * 100)}%)
                        </span>
                      )}
                    </span>
                  ) : (
                    <span>{set.questions.length} questions</span>
                  )}
                </div>
              </div>
              {set.passage && (
                <div className="mt-2 text-sm text-gray-500 line-clamp-2">
                  {set.passage.slice(0, 120)}...
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {filteredSets.length === 0 && (
        <div className="text-center text-gray-500 py-12">
          No question sets found for the selected filters.
        </div>
      )}
    </div>
  );
}
