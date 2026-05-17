export const BOOK_VOLUMES = [
  "QI_SHANG",
  "QI_XIA",
  "BA_SHANG",
  "BA_XIA",
  "JIU_SHANG",
  "JIU_XIA",
] as const;

export type BookVolume = (typeof BOOK_VOLUMES)[number];

export const QUESTION_TYPES = [
  "SINGLE_CHOICE",
  "TRUE_FALSE",
  "MATERIAL",
  "SHORT_ANSWER",
  "FILL_BLANK",
  "OTHER",
] as const;

export type QuestionType = (typeof QUESTION_TYPES)[number];

export const REVIEW_STATUSES = [
  "AI_PARSED",
  "PENDING_REVIEW",
  "APPROVED",
  "REJECTED",
] as const;

export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export const AI_OUTPUT_REVIEW_STATUSES = [
  "AI_PARSED",
  "PENDING_REVIEW",
] as const;

export type AiOutputReviewStatus =
  (typeof AI_OUTPUT_REVIEW_STATUSES)[number];

export const ASSET_TYPES = ["IMAGE", "TABLE"] as const;

export type AssetType = (typeof ASSET_TYPES)[number];

export type StandardDifficulty = 1 | 2 | 3;

export interface StandardQuestionOption {
  key: string;
  label: string;
  sortOrder: number;
}

export interface StandardQuestionAsset {
  type: AssetType;
  r2Key: string;
  url: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number | null;
  width: number | null;
  height: number | null;
  sortOrder: number;
  placeholder: string;
}

export interface StandardQuestionKnowledgePoint {
  name: string;
  volume: BookVolume;
  unitName: string;
  lessonTitle: string;
  confidence: number | null;
  isPrimary: boolean;
  explanationText: string | null;
  isZhongkao: boolean;
  isMock: boolean;
}

export interface QuestionParseIssue {
  code: string;
  message: string;
  path?: string;
  severity: "INFO" | "WARNING" | "ERROR";
}

export interface StandardQuestion {
  type: QuestionType;
  stem: string;
  answer: string;
  difficulty: StandardDifficulty | null;
  difficultyConfidence: number | null;
  difficultyReason: string | null;
  knowledgeConfidence: number | null;
  reviewStatus: AiOutputReviewStatus;
  reviewReason: string | null;
  parseIssues: QuestionParseIssue[];
  aiWarnings: string[];
  aiUncertain: boolean;
  sourceQuestionNo: string | null;
  hasImage: boolean;
  hasTable: boolean;
  contentHash: string | null;
  answerHash: string | null;
  options: StandardQuestionOption[];
  assets: StandardQuestionAsset[];
  knowledgePoints: StandardQuestionKnowledgePoint[];
}
