import { z } from "zod";

import {
  AI_OUTPUT_REVIEW_STATUSES,
  ASSET_TYPES,
  BOOK_VOLUMES,
  QUESTION_TYPES,
} from "@/types/question";

export const confidenceSchema = z.number().min(0).max(1);

export const standardDifficultySchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
]);

export const standardQuestionOptionSchema = z
  .object({
    key: z.string().trim().min(1),
    label: z.string().trim().min(1),
    sortOrder: z.number().int().nonnegative(),
  })
  .strict();

export const standardQuestionAssetSchema = z
  .object({
    type: z.enum(ASSET_TYPES),
    r2Key: z.string().trim().min(1),
    url: z.string().trim().min(1),
    fileName: z.string().trim().min(1),
    mimeType: z.string().trim().min(1),
    sizeBytes: z.number().int().nonnegative().nullable(),
    width: z.number().int().positive().nullable(),
    height: z.number().int().positive().nullable(),
    sortOrder: z.number().int().nonnegative(),
    placeholder: z
      .string()
      .trim()
      .regex(/^\[\[(IMAGE|TABLE)_\d{3}\]\]$/),
  })
  .strict();

export const standardQuestionKnowledgePointSchema = z
  .object({
    name: z.string().trim().min(1),
    volume: z.enum(BOOK_VOLUMES),
    unitName: z.string().trim().min(1),
    lessonTitle: z.string().trim().min(1),
    confidence: confidenceSchema.nullable(),
    isPrimary: z.boolean(),
    explanationText: z.string().trim().min(1).nullable(),
    isZhongkao: z.boolean(),
    isMock: z.boolean(),
  })
  .strict();

export const questionParseIssueSchema = z
  .object({
    code: z.string().trim().min(1),
    message: z.string().trim().min(1),
    path: z.string().trim().min(1).optional(),
    severity: z.enum(["INFO", "WARNING", "ERROR"]),
  })
  .strict();

export const standardQuestionSchema = z
  .object({
    type: z.enum(QUESTION_TYPES),
    stem: z.string().trim().min(1),
    answer: z.string().trim().min(1),
    difficulty: standardDifficultySchema.nullable(),
    difficultyConfidence: confidenceSchema.nullable(),
    difficultyReason: z.string().trim().min(1).nullable(),
    knowledgeConfidence: confidenceSchema.nullable(),
    reviewStatus: z.enum(AI_OUTPUT_REVIEW_STATUSES),
    reviewReason: z.string().trim().min(1).nullable(),
    parseIssues: z.array(questionParseIssueSchema),
    aiWarnings: z.array(z.string().trim().min(1)),
    aiUncertain: z.boolean(),
    sourceQuestionNo: z.string().trim().min(1).nullable(),
    hasImage: z.boolean(),
    hasTable: z.boolean(),
    contentHash: z.string().trim().min(1).nullable(),
    answerHash: z.string().trim().min(1).nullable(),
    options: z.array(standardQuestionOptionSchema),
    assets: z.array(standardQuestionAssetSchema),
    knowledgePoints: z.array(standardQuestionKnowledgePointSchema).min(1),
  })
  .strict()
  .superRefine((question, ctx) => {
    if (question.type === "SINGLE_CHOICE" && question.options.length === 0) {
      ctx.addIssue({
        code: "custom",
        message: "SINGLE_CHOICE questions must include options.",
        path: ["options"],
      });
    }

    if (question.type === "TRUE_FALSE" && !/^[TF]$/.test(question.answer)) {
      ctx.addIssue({
        code: "custom",
        message: "TRUE_FALSE answer must be T or F.",
        path: ["answer"],
      });
    }
  });

export const standardQuestionListSchema = z.array(standardQuestionSchema);

export type StandardQuestionInput = z.input<typeof standardQuestionSchema>;
export type StandardQuestionOutput = z.output<typeof standardQuestionSchema>;
