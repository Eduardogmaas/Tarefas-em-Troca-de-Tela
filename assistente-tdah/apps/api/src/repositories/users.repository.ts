import { prisma } from '../services/prisma';
import { Role } from '@prisma/client';

interface CreateParentInput {
  email: string;
  passwordHash: string;
  name: string;
}

interface CreateChildInput {
  email: string;
  passwordHash: string;
  name: string;
  parentId: string; // obrigatório no tipo — não dá pra esquecer
}

export const usersRepository = {
  findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  createParent(data: CreateParentInput) {
    return prisma.user.create({
      data: { ...data, role: Role.PARENT }, // parentId nunca é passado aqui
    });
  },

  createChild(data: CreateChildInput) {
    return prisma.user.create({
      data: { ...data, role: Role.CHILD }, // parentId é obrigatório no tipo
    });
  },

  updatePushToken(id: string, expoPushToken: string) {
    return prisma.user.update({ where: { id }, data: { expoPushToken } });
  },

  findChildrenByParentId(parentId: string) {
    return prisma.user.findMany({
      where: { parentId, role: Role.CHILD },
      orderBy: { name: 'asc' },
    });
  },

  findChildById(id: string, parentId: string) {
    // garante que o filho pertence ao pai que está consultando
    return prisma.user.findFirst({
      where: { id, parentId, role: Role.CHILD },
    });
  },

  deleteChild(id: string, parentId: string) {
    return prisma.user.deleteMany({
      where: { id, parentId, role: Role.CHILD },
    });
  },
};
