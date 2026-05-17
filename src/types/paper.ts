import type { ReviewStatus } from "./question";

export const PAPER_STATUSES = ["DRAFT", "EXPORTED"] as const;

export type PaperStatus = (typeof PAPER_STATUSES)[number];

export interface GeneratedPaperQuestion {
  questionId: string;
  sortOrder: number;
  score: number;
  reviewStatus: ReviewStatus;
}

export interface GeneratedPaperSummary {
  id: string;
  title: string;
  description: string | null;
  status: PaperStatus;
  totalScore: number;
  exportedQuestionDocxKey: string | null;
  exportedQuestionDocxUrl: string | null;
  exportedAnswerDocxKey: string | null;
  exportedAnswerDocxUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  questions: GeneratedPaperQuestion[];
}
