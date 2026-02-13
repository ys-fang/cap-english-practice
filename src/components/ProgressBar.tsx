interface ProgressBarProps {
  current: number;
  total: number;
  correct?: number;
  label?: string;
}

export function ProgressBar({ current, total, correct, label }: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;
  const correctPercentage =
    correct !== undefined && current > 0
      ? Math.round((correct / current) * 100)
      : undefined;

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>{label}</span>
          <span>
            {current}/{total}
            {correctPercentage !== undefined && (
              <span className="ml-2 text-green-600">({correctPercentage}% correct)</span>
            )}
          </span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-blue-600 h-full rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
