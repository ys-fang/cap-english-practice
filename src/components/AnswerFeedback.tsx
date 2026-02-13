import type { AnswerChoice } from "../types/exam";

interface AnswerFeedbackProps {
  userAnswer: AnswerChoice;
  correctAnswer: string;
  questionNumber: number;
}

export function AnswerFeedback({
  userAnswer,
  correctAnswer,
  questionNumber,
}: AnswerFeedbackProps) {
  const isCorrect = userAnswer === correctAnswer;

  if (!correctAnswer) {
    return (
      <div className="mt-2 text-sm text-gray-500 italic">
        Q{questionNumber}: Answer key not available
      </div>
    );
  }

  return (
    <div
      className={`mt-2 px-3 py-1.5 rounded-lg text-sm font-medium ${
        isCorrect ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
      }`}
    >
      {isCorrect ? (
        <span>Correct!</span>
      ) : (
        <span>
          Wrong — correct answer is ({correctAnswer})
        </span>
      )}
    </div>
  );
}
