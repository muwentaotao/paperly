import "server-only";

import type { BookVolume, Prisma } from "@prisma/client";

import { prisma } from "./prisma";

export async function listKnowledgePoints(options: {
  volume?: BookVolume;
  includeInactive?: boolean;
} = {}) {
  return prisma.knowledgePoint.findMany({
    where: {
      volume: options.volume,
      isActive: options.includeInactive ? undefined : true,
    },
    orderBy: [
      {
        volume: "asc",
      },
      {
        sortOrder: "asc",
      },
      {
        unitName: "asc",
      },
      {
        lessonTitle: "asc",
      },
      {
        name: "asc",
      },
    ],
  });
}

export async function createKnowledgePoint(
  data: Prisma.KnowledgePointCreateInput,
) {
  return prisma.knowledgePoint.create({
    data,
  });
}

export async function updateKnowledgePoint(
  id: string,
  data: Prisma.KnowledgePointUpdateInput,
) {
  return prisma.knowledgePoint.update({
    where: {
      id,
    },
    data,
  });
}

export async function setKnowledgePointActive(
  id: string,
  isActive: boolean,
) {
  return prisma.knowledgePoint.update({
    where: {
      id,
    },
    data: {
      isActive,
    },
  });
}
