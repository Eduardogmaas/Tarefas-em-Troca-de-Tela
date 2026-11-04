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
      include: { activity: true },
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
