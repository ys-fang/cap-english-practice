import type { PassageType } from "../types/exam";

const PASSAGE_TYPE_LABELS: Record<string, string> = {
  all: "All Types",
  narrative: "Narrative",
  dialogue: "Dialogue",
  advertisement: "Advertisement",
  news: "News",
  poem: "Poem",
  chart: "Chart",
  cloze: "Cloze",
  letter: "Letter",
  guide: "Guide",
  essay: "Essay",
};

interface ExamSelectorProps {
  years: number[];
  passageTypes: string[];
  selectedYear: number | null;
  selectedType: PassageType | "all";
  onYearChange: (year: number | null) => void;
  onTypeChange: (type: PassageType | "all") => void;
}

export function ExamSelector({
  years,
  passageTypes,
  selectedYear,
  selectedType,
  onYearChange,
  onTypeChange,
}: ExamSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <select
        value={selectedYear ?? ""}
        onChange={(e) =>
          onYearChange(e.target.value ? Number(e.target.value) : null)
        }
        className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">All Years</option>
        {years.map((y) => (
          <option key={y} value={y}>
            {y} ({y + 1911})
          </option>
        ))}
      </select>

      <select
        value={selectedType}
        onChange={(e) => onTypeChange(e.target.value as PassageType | "all")}
        className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {["all", ...passageTypes].map((t) => (
          <option key={t} value={t}>
            {PASSAGE_TYPE_LABELS[t] || t}
          </option>
        ))}
      </select>
    </div>
  );
}
