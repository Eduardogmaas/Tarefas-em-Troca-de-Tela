import { prisma } from '../services/prisma';
import { TransactionType } from '@prisma/client';

export const screenTimeRepository = {
  // soma os minutos por tipo e devolve saldo, total ganho e total usado
  async getBalance(childId: string) {
    const groups = await prisma.screenTimeTransaction.groupBy({
      by: ['type'],
      where: { childId },
      _sum: { minutes: true },
    });
    const sumOf = (type: TransactionType) => groups.find((g) => g.type === type)?._sum.minutes ?? 0;
    const totalEarned = sumOf('EARNED');
    const totalSpent = -sumOf('SPENT'); // o uso é gravado negativo
    return { balanceMinutes: totalEarned - totalSpent, totalEarned, totalSpent };
  },

  // recebe minutos positivos e grava negativo
  spend(childId: string, minutes: number, createdById: string, note?: string) {
    return prisma.screenTimeTransaction.create({
      data: { childId, type: 'SPENT', minutes: -minutes, note, createdById },
    });
  },

  listByChildId(childId: string) {
    return prisma.screenTimeTransaction.findMany({
      where: { childId },
      include: { completion: { include: { activity: { select: { title: true } } } } },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  },
};