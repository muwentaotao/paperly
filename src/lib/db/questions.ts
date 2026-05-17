import "server-only";

import type { Prisma, ReviewStatus } from "@prisma/client";

import { prisma } from "./prisma";

export async function listQuestionsByStatus(
  reviewStatus: ReviewStatus,
  options: {
    includeDeleted?: boolean;
    take?: number;
    skip?: number;
  } = {},
) {
  return prisma.question.findMany({
    where: {
      reviewStatus,
      deletedAt: options.includeDeleted ? undefined : null,
    },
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
      sourcePaper: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: options.take,
    skip: options.skip,
  });
}

export async function getQuestionById(id: string) {
  return prisma.question.findUnique({
    where: {
      id,
    },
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
      sourcePaper: true,
    },
  });
}

export async function createQuestion(data: Prisma.QuestionCreateInput) {
  return prisma.question.create({
    data,
  });
}

export async function updateQuestion(
  id: string,
  data: Prisma.QuestionUpdateInput,
) {
  return prisma.question.update({
    where: {
      id,
    },
    data,
  });
}

export async function updateQuestionReviewStatus(
  id: string,
  reviewStatus: ReviewStatus,
  reviewReason?: string | null,
) {
  return prisma.question.update({
    where: {
      id,
    },
    data: {
      reviewStatus,
      reviewReason,
    },
  });
}

export async function softDeleteQuestion(id: string) {
  return prisma.question.update({
    where: {
      id,
    },
    data: {
      deletedAt: new Date(),
    },
  });
}

export async function restoreQuestion(id: string) {
  return prisma.question.update({
    where: {
      id,
    },
    data: {
      deletedAt: null,
    },
  });
}
