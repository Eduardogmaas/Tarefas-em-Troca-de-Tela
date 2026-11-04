import { prisma } from '../services/prisma';
import { Recurrence } from '@prisma/client';

interface CreateActivityInput {
  parentId: string;
  childId: string;
  title: string;
  description?: string;
  rewardMinutes: number;
  recurrence: Recurrence;
}

export const activitiesRepository = {
  create(data: CreateActivityInput) {
    return prisma.activity.create({ data });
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

  // usada na checagem de propriedade (o pai só edita atividades da própria família)
  findByIdAndParentId(id: string, parentId: string) {
    return prisma.activity.findFirst({ where: { id, parentId } });
  },

  update(id: string, data: Partial<CreateActivityInput & { active: boolean }>) {
    return prisma.activity.update({ where: { id }, data });
  },

  deactivate(id: string) {
    return prisma.activity.update({ where: { id }, data: { active: false } });
  },
};
