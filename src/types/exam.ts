export interface ImageSource {
  type: "screenshot" | "generated";
  src: string;
  alt: string;
  pageNumber?: number;
}

export interface Question {
  number: number;
  stem: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  answer: "A" | "B" | "C" | "D" | "";
  isCloze: boolean;
}

export type PassageType =
  | "narrative"
  | "dialogue"
  | "advertisement"
  | "news"
  | "poem"
  | "chart"
  | "cloze"
  | "letter"
  | "guide"
  | "essay";

export interface QuestionSet {
  id: string;
  year: number;
  yearCE: number;
  questionRange: [number, number];
  passageType: PassageType;
  passage: string;
  hasImage: boolean;
  images: ImageSource[];
  questions: Question[];
}

export type AnswerChoice = "A" | "B" | "C" | "D";

export interface UserProgress {
  answers: Record<string, AnswerChoice>;
  bookmarks: string[];
  lastVisited: string;
}

export interface YearStats {
  year: number;
  yearCE: number;
  totalSets: number;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
}
