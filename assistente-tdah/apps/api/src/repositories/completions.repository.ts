import { prisma } from '../services/prisma';
import { CompletionStatus } from '@prisma/client';

export const completionsRepository = {
  create(activityId: string, childId: string) {
    return prisma.activityCompletion.create({
      data: { activityId, childId },
    });
  },

  findPendingByParentId(parentId: string, childId?: string) {
    return prisma.activityCompletion.findMany({
      where: {
        status: CompletionStatus.PENDING,
        activity: { parentId },
        ...(childId ? { childId } : {}),
      },
      include: {
        activity: true,
        child: { select: { id: true, name: true } },
      },
      orderBy: { completedAt: 'asc' },
    });
  },

  // usada na checagem de propriedade antes de revisar
  findByIdWithActivity(id: string) {
    return prisma.activityCompletion.findUnique({
      where: { id },
      include: { activity: true, child: true },
    });
  },

  review(id: string, status: CompletionStatus, reviewedBy: string, rewardMinutesGranted?: number) {
    return prisma.activityCompletion.update({
      where: { id },
      data: {
        status,
        reviewedBy,
        reviewedAt: new Date(),
        rewardMinutesGranted: status === CompletionStatus.APPROVED ? rewardMinutesGranted : null,
      },
    });
  },

  async approve(id: string, reviewerId: string, childId: string, rewardMinutes: number) {
    return prisma.$transaction(async (tx) => {
      // o filtro status: PENDING impede aprovar duas vezes, mesmo com dois cliques simultâneos
      const { count } = await tx.activityCompletion.updateMany({
        where: { id, status: 'PENDING' },
        data: {
          status: 'APPROVED',
          reviewedBy: reviewerId,
          reviewedAt: new Date(),
          rewardMinutesGranted: rewardMinutes,
        },
      });
      if (count === 0) return null; // alguém já revisou

      await tx.screenTimeTransaction.create({
        data: { childId, type: 'EARNED', minutes: rewardMinutes, completionId: id, createdById: reviewerId },
      });
      return tx.activityCompletion.findUnique({ where: { id } });
    });
  },

  sumApprovedMinutesByChildId(childId: string) {
    return prisma.activityCompletion.aggregate({
      where: { childId, status: CompletionStatus.APPROVED },
      _sum: { rewardMinutesGranted: true },
    });
  },

  findApprovedHistoryByChildId(childId: string, limit = 20) {
    return prisma.activityCompletion.findMany({
      where: { childId, status: CompletionStatus.APPROVED },
      include: { activity: { select: { title: true } } },
      orderBy: { reviewedAt: 'desc' },
      take: limit,
    });
  },
};
