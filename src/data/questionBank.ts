import type { QuestionSet } from "../types/exam";
import rawData from "./question-bank.json";

export const questionSets: QuestionSet[] = rawData as QuestionSet[];

export function getSetsByYear(year: number): QuestionSet[] {
  return questionSets.filter((s) => s.year === year);
}

export function getSetById(id: string): QuestionSet | undefined {
  return questionSets.find((s) => s.id === id);
}

export function getYears(): number[] {
  const years = new Set(questionSets.map((s) => s.year));
  return Array.from(years).sort((a, b) => a - b);
}

export function getPassageTypes(): string[] {
  const types = new Set(questionSets.map((s) => s.passageType));
  return Array.from(types).sort();
}
