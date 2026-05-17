import "server-only";

import type { Prisma } from "@prisma/client";

import { prisma } from "./prisma";

export async function createGeneratedPaperDraft(
  data: Prisma.GeneratedPaperCreateInput,
) {
  return prisma.generatedPaper.create({
    data,
  });
}

export async function getGeneratedPaperById(id: string) {
  return prisma.generatedPaper.findUnique({
    where: {
      id,
    },
    include: {
      questions: {
        include: {
          question: {
            include: {
              options: {
                orderBy: {
                  sortOrder: "asc",
                },
              },
              assets: {
                orderBy: {
                  sortOrder: "asc",
                },
              },
              knowledgePoints: true,
            },
          },
        },
        orderBy: {
          sortOrder: "asc",
        },
      },
    },
  });
}

export async function listGeneratedPaperDrafts() {
  return prisma.generatedPaper.findMany({
    where: {
      status: "DRAFT",
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
}

export async function addQuestionToGeneratedPaper(
  generatedPaperId: string,
  questionId: string,
  data: {
    sortOrder: number;
    score: number;
  },
) {
  return prisma.paperQuestion.create({
    data: {
      generatedPaperId,
      questionId,
      sortOrder: data.sortOrder,
      score: data.score,
    },
  });
}

export async function removeQuestionFromGeneratedPaper(
  generatedPaperId: string,
  questionId: string,
) {
  return prisma.paperQuestion.delete({
    where: {
      generatedPaperId_questionId: {
        generatedPaperId,
        questionId,
      },
    },
  });
}

export async function updatePaperQuestionOrder(
  generatedPaperId: string,
  items: Array<{
    questionId: string;
    sortOrder: number;
  }>,
) {
  return prisma.$transaction(
    items.map((item) =>
      prisma.paperQuestion.update({
        where: {
          generatedPaperId_questionId: {
            generatedPaperId,
            questionId: item.questionId,
          },
        },
        data: {
          sortOrder: item.sortOrder,
        },
      }),
    ),
  );
}

export async function updatePaperQuestionScore(
  generatedPaperId: string,
  questionId: string,
  score: number,
) {
  return prisma.paperQuestion.update({
    where: {
      generatedPaperId_questionId: {
        generatedPaperId,
        questionId,
      },
    },
    data: {
      score,
    },
  });
}

export async function updateGeneratedPaper(
  id: string,
  data: Prisma.GeneratedPaperUpdateInput,
) {
  return prisma.generatedPaper.update({
    where: {
      id,
    },
    data,
  });
}
