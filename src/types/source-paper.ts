export interface SourcePaperSummary {
  id: string;
  title: string;
  sourceName: string | null;
  year: number | null;
  province: string | null;
  city: string | null;
  school: string | null;
  originalQuestionFileName: string | null;
  originalAnswerFileName: string | null;
  createdAt: Date;
  updatedAt: Date;
}
