import "server-only";

import type { Prisma } from "@prisma/client";

import { prisma } from "./prisma";

export async function createSourcePaper(data: Prisma.SourcePaperCreateInput) {
  return prisma.sourcePaper.create({
    data,
  });
}

export async function listSourcePapers(options: {
  take?: number;
  skip?: number;
} = {}) {
  return prisma.sourcePaper.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: options.take,
    skip: options.skip,
  });
}

export async function getSourcePaperById(id: string) {
  return prisma.sourcePaper.findUnique({
    where: {
      id,
    },
    include: {
      questions: {
        where: {
          deletedAt: null,
        },
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });
}

export async function updateSourcePaper(
  id: string,
  data: Prisma.SourcePaperUpdateInput,
) {
  return prisma.sourcePaper.update({
    where: {
      id,
    },
    data,
  });
}
