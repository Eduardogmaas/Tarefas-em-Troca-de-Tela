import { prisma } from '../services/prisma';
import { Recurrence } from '@prisma/client';

interface CreateActivityInput {
  parentId: string;
  childId: string;
  title: string;
  description?: string;
  rewardMinutes: number;
  recurrence: Recurrence;
  icon?: string;
}

export const activitiesRepository = {
    create({ steps = [], ...data }: CreateActivityInput & { steps?: string[] }) {
    return prisma.activity.create({
      data: {
        ...data,
        steps: { create: steps.map((title, position) => ({ title, position })) },
      },
    });
  },

  findByChildId(childId: string) {
    return prisma.activity.findMany({
      where: { childId, active: true },
      orderBy: { createdAt: 'desc' },
    });
  },

  findById(id: string) {
    return prisma.activity.findUnique({ where: { id } });
  },

    findByChildIdWithStatusData(childId: string, since: Date) {
    return prisma.activity.findMany({
      where: { childId, active: true },
      include: {
        steps: { orderBy: { position: 'asc' } },
        completions: {
          where: {
            OR: [
              { status: 'PENDING' },
              { status: 'APPROVED', completedAt: { gte: since } }, // aprovadas nesta semana
              { status: 'APPROVED', activity: { recurrence: 'ONCE' } }, // ONCE aprovada em qualquer data
            ],
          },
          select: { status: true, completedAt: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  findByIdWithStatusData(id: string, since: Date) {
    return prisma.activity.findUnique({
      where: { id },
      include: {
        completions: {
          where: {
            OR: [
              { status: 'PENDING' },
              { status: 'APPROVED', completedAt: { gte: since } },
              { status: 'APPROVED', activity: { recurrence: 'ONCE' } },
            ],
          },
          select: { status: true, completedAt: true },
        },
      },
    });
  },

  // usada na checagem de propriedade (o pai só edita atividades da própria família)
  findByIdAndParentId(id: string, parentId: string) {
    return prisma.activity.findFirst({ where: { id, parentId } });
  },

  update(id: string, data: Partial<CreateActivityInput & { active: boolean }> & { steps?: string[] }) {
    const { steps, ...activityData } = data;
    return prisma.activity.update({
      where: { id },
      data: {
        ...activityData,
        ...(steps !== undefined
          ? {
              steps: {
                deleteMany: {},
                create: steps.map((title, position) => ({ title, position })),
              },
            }
          : {}),
      },
    });
  },

  deactivate(id: string) {
    return prisma.activity.update({ where: { id }, data: { active: false } });
  },
};
