import { useState, useCallback, useEffect } from "react";
import type { AnswerChoice, UserProgress } from "../types/exam";

const STORAGE_KEY = "cap-exam-progress";

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        answers: parsed.answers || {},
        bookmarks: parsed.bookmarks || [],
        lastVisited: parsed.lastVisited || "",
      };
    }
  } catch {
    // ignore
  }
  return { answers: {}, bookmarks: [], lastVisited: "" };
}

function saveProgress(progress: UserProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const submitAnswer = useCallback(
    (questionId: string, answer: AnswerChoice) => {
      setProgress((prev) => ({
        ...prev,
        answers: { ...prev.answers, [questionId]: answer },
      }));
    },
    []
  );

  const getAnswer = useCallback(
    (questionId: string): AnswerChoice | undefined => {
      return progress.answers[questionId];
    },
    [progress.answers]
  );

  const setLastVisited = useCallback((setId: string) => {
    setProgress((prev) => ({ ...prev, lastVisited: setId }));
  }, []);

  const clearProgress = useCallback(() => {
    setProgress({ answers: {}, bookmarks: [], lastVisited: "" });
  }, []);

  const getYearStats = useCallback(
    (
      _year: number,
      sets: { id: string; questions: { number: number; answer: string }[] }[]
    ) => {
      let totalQuestions = 0;
      let answeredQuestions = 0;
      let correctAnswers = 0;

      for (const set of sets) {
        for (const q of set.questions) {
          totalQuestions++;
          const key = `${set.id}-q${q.number}`;
          const userAnswer = progress.answers[key];
          if (userAnswer) {
            answeredQuestions++;
            if (userAnswer === q.answer) {
              correctAnswers++;
            }
          }
        }
      }

      return { totalQuestions, answeredQuestions, correctAnswers };
    },
    [progress.answers]
  );

  return {
    progress,
    submitAnswer,
    getAnswer,
    setLastVisited,
    clearProgress,
    getYearStats,
  };
}
