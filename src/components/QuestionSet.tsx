import { useState, useCallback, useEffect } from "react";
import type { QuestionSet as QuestionSetType, AnswerChoice } from "../types/exam";
import { PassageView } from "./PassageView";
import { QuestionCard } from "./QuestionCard";
import { ImageViewer } from "./ImageViewer";
import { BookmarkButton } from "./BookmarkButton";

interface QuestionSetProps {
  set: QuestionSetType;
  userAnswers: Record<string, AnswerChoice | undefined>;
  isBookmarked: boolean;
  onAnswer: (questionId: string, answer: AnswerChoice) => void;
  onBookmark: () => void;
}

export function QuestionSetView({
  set,
  userAnswers,
  isBookmarked,
  onAnswer,
  onBookmark,
}: QuestionSetProps) {
  const [showResults, setShowResults] = useState(false);

  // Check if all questions have been answered
  const allAnswered = set.questions.every(
    (q) => userAnswers[`${set.id}-q${q.number}`]
  );

  // Check if results were already shown (user previously answered)
  const hasAnyAnswer = set.questions.some(
    (q) => userAnswers[`${set.id}-q${q.number}`]
  );

  // Auto-show results when all questions already answered (e.g., from localStorage)
  useEffect(() => {
    if (allAnswered && hasAnyAnswer) {
      setShowResults(true);
    }
  }, [allAnswered, hasAnyAnswer]);

  const handleSubmit = useCallback(() => {
    setShowResults(true);
  }, []);

  const correctCount = showResults
    ? set.questions.filter((q) => {
        const key = `${set.id}-q${q.number}`;
        return userAnswers[key] === q.answer;
      }).length
    : 0;

  // Keyboard shortcut handler
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (showResults) return;
      // Find the first unanswered question
      const unanswered = set.questions.find(
        (q) => !userAnswers[`${set.id}-q${q.number}`]
      );
      if (!unanswered) return;

      const keyMap: Record<string, AnswerChoice> = {
        "1": "A",
        "2": "B",
        "3": "C",
        "4": "D",
        a: "A",
        b: "B",
        c: "C",
        d: "D",
      };

      const answer = keyMap[e.key.toLowerCase()];
      if (answer) {
        onAnswer(`${set.id}-q${unanswered.number}`, answer);
      }

      if (e.key === "Enter" && allAnswered) {
        handleSubmit();
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [set, userAnswers, showResults, allAnswered, onAnswer, handleSubmit]);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            {set.year} ({set.yearCE}) — Questions {set.questionRange[0]}-
            {set.questionRange[1]}
          </h2>
          <div className="text-sm text-gray-500">
            {set.questions.length} questions
            {set.hasImage && " — includes image content"}
          </div>
        </div>
        <BookmarkButton isBookmarked={isBookmarked} onToggle={onBookmark} />
      </div>

      {/* Images (if any) */}
      {set.hasImage && set.images.length > 0 && (
        <div className="mb-4 space-y-3">
          {set.images.map((img, i) => (
            <ImageViewer key={i} source={img} />
          ))}
        </div>
      )}

      {set.hasImage && set.images.length === 0 && (
        <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm">
          This question set includes images (charts, maps, etc.) that are not
          available in text form. You may need to refer to the original PDF for
          full context.
        </div>
      )}

      {/* Passage */}
      <PassageView
        passage={set.passage}
        passageType={set.passageType}
        isCloze={set.passageType === "cloze"}
      />

      {/* Questions */}
      <div className="space-y-2">
        {set.questions.map((q) => {
          const key = `${set.id}-q${q.number}`;
          return (
            <QuestionCard
              key={q.number}
              question={q}
              userAnswer={userAnswers[key]}
              showResult={showResults}
              onSelect={(answer) => onAnswer(key, answer)}
            />
          );
        })}
      </div>

      {/* Submit / Results */}
      {!showResults ? (
        <div className="mt-6 flex items-center gap-4">
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
              allAnswered
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            Check Answers
          </button>
          {!allAnswered && (
            <span className="text-sm text-gray-500">
              Answer all questions to check ({set.questions.filter(
                (q) => userAnswers[`${set.id}-q${q.number}`]
              ).length}/{set.questions.length})
            </span>
          )}
          <span className="text-xs text-gray-400 ml-auto">
            Keys: 1-4 or A-D to answer, Enter to submit
          </span>
        </div>
      ) : (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="text-lg font-bold">
            Score: {correctCount}/{set.questions.length}
            <span className="ml-2 text-sm font-normal text-gray-500">
              ({Math.round((correctCount / set.questions.length) * 100)}%)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
