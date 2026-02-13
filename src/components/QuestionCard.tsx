import type { Question, AnswerChoice } from "../types/exam";
import { AnswerFeedback } from "./AnswerFeedback";

interface QuestionCardProps {
  question: Question;
  userAnswer?: AnswerChoice;
  showResult: boolean;
  onSelect: (answer: AnswerChoice) => void;
}

const OPTION_KEYS: AnswerChoice[] = ["A", "B", "C", "D"];

export function QuestionCard({
  question,
  userAnswer,
  showResult,
  onSelect,
}: QuestionCardProps) {
  const getOptionStyle = (key: AnswerChoice) => {
    const base =
      "w-full text-left px-4 py-3 rounded-lg border transition-colors flex items-start gap-3";

    if (showResult && question.answer) {
      if (key === question.answer) {
        return `${base} border-green-300 bg-green-50 text-green-800`;
      }
      if (key === userAnswer && key !== question.answer) {
        return `${base} border-red-300 bg-red-50 text-red-800`;
      }
      return `${base} border-gray-200 bg-gray-50 text-gray-500`;
    }

    if (key === userAnswer) {
      return `${base} border-blue-400 bg-blue-50 text-blue-800`;
    }

    return `${base} border-gray-200 hover:border-blue-300 hover:bg-blue-50/50`;
  };

  return (
    <div className="mb-6">
      <div className="font-medium text-gray-800 mb-3">
        <span className="text-blue-600 mr-1">Q{question.number}.</span>
        {question.stem || (question.isCloze ? "(Cloze — see passage above)" : "")}
      </div>

      <div className="space-y-2">
        {OPTION_KEYS.map((key) => {
          const text = question.options[key];
          if (!text && !showResult) return null;

          return (
            <button
              key={key}
              className={getOptionStyle(key)}
              onClick={() => !showResult && onSelect(key)}
              disabled={showResult}
            >
              <span className="font-semibold text-sm min-w-[1.5rem]">({key})</span>
              <span>{text || "—"}</span>
            </button>
          );
        })}
      </div>

      {showResult && userAnswer && (
        <AnswerFeedback
          userAnswer={userAnswer}
          correctAnswer={question.answer}
          questionNumber={question.number}
        />
      )}
    </div>
  );
}
