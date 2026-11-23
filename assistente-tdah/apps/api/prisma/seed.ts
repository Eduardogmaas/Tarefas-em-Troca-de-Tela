import { PrismaClient, Recurrence } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const DAY = 24 * 60 * 60 * 1000;
const now = new Date();
const daysAgo = (n: number) => new Date(now.getTime() - n * DAY);

type ActivityRef = { id: string; childId: string; rewardMinutes: number };

async function createActivity(data: {
  parentId: string;
  childId: string;
  title: string;
  rewardMinutes: number;
  recurrence: Recurrence;
  icon: string;
  steps?: string[];
}) {
  const { steps = [], ...rest } = data;
  return prisma.activity.create({
    data: {
      ...rest,
      steps: { create: steps.map((title, position) => ({ title, position })) },
    },
  });
}

// conclusão aprovada + o ganho correspondente no extrato
async function approved(activity: ActivityRef, parentId: string, when: Date) {
  const completion = await prisma.activityCompletion.create({
    data: {
      activityId: activity.id,
      childId: activity.childId,
      status: 'APPROVED',
      completedAt: when,
      reviewedAt: when,
      reviewedBy: parentId,
      rewardMinutesGranted: activity.rewardMinutes,
    },
  });
  await prisma.screenTimeTransaction.create({
    data: {
      childId: activity.childId,
      type: 'EARNED',
      minutes: activity.rewardMinutes,
      completionId: completion.id,
      createdById: parentId,
      createdAt: when,
    },
  });
}

// conclusão aguardando o responsável
async function pending(activity: ActivityRef) {
  await prisma.activityCompletion.create({
    data: { activityId: activity.id, childId: activity.childId, status: 'PENDING', completedAt: now },
  });
}

// uso de tela registrado pelo responsável (minutos positivos; grava negativo)
async function spent(childId: string, parentId: string, minutes: number, note: string, when: Date) {
  await prisma.screenTimeTransaction.create({
    data: { childId, type: 'SPENT', minutes: -minutes, note, createdById: parentId, createdAt: when },
  });
}

async function main() {
  // apaga tudo, na ordem inversa das dependências
  await prisma.screenTimeTransaction.deleteMany();
  await prisma.activityCompletion.deleteMany();
  await prisma.activityStep.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('123456', 10);

  const parent = await prisma.user.create({
    data: { name: 'Maria (responsável)', email: 'responsavel@demo.com', passwordHash, role: 'PARENT' },
  });
  const lucas = await prisma.user.create({
    data: { name: 'Lucas', email: 'lucas@demo.com', passwordHash, role: 'CHILD', parentId: parent.id },
  });
  const ana = await prisma.user.create({
    data: { name: 'Ana', email: 'ana@demo.com', passwordHash, role: 'CHILD', parentId: parent.id },
  });

  const p = parent.id;

  // ---------- Lucas ----------
  // disponível, com 3 passos
  await createActivity({
    parentId: p, childId: lucas.id, title: 'Arrumar o quarto', rewardMinutes: 15,
    recurrence: 'DAILY', icon: 'home-outline',
    steps: ['Guardar os brinquedos', 'Colocar a roupa no cesto', 'Arrumar a cama'],
  });

  // feita hoje
  const escovar = await createActivity({
    parentId: p, childId: lucas.id, title: 'Escovar os dentes', rewardMinutes: 5,
    recurrence: 'DAILY', icon: 'happy-outline',
  });
  await approved(escovar, p, now);

  // aguardando aprovação (e aprovada ontem, para o extrato)
  const ler = await createActivity({
    parentId: p, childId: lucas.id, title: 'Ler um livro', rewardMinutes: 15,
    recurrence: 'DAILY', icon: 'book-outline',
  });
  await approved(ler, p, daysAgo(1));
  await pending(ler);

  // disponível hoje (aprovada há 3 dias)
  const licao = await createActivity({
    parentId: p, childId: lucas.id, title: 'Fazer a lição de casa', rewardMinutes: 20,
    recurrence: 'DAILY', icon: 'pencil-outline',
  });
  await approved(licao, p, daysAgo(3));

  // feita nesta semana
  const louca = await createActivity({
    parentId: p, childId: lucas.id, title: 'Lavar a louça', rewardMinutes: 10,
    recurrence: 'WEEKLY', icon: 'water-outline',
  });
  await approved(louca, p, now);

  // disponível hoje (aprovada há 2 dias)
  const cama = await createActivity({
    parentId: p, childId: lucas.id, title: 'Arrumar a cama', rewardMinutes: 10,
    recurrence: 'DAILY', icon: 'bed-outline',
  });
  await approved(cama, p, daysAgo(2));

  // usos de tela
  await spent(lucas.id, p, 20, 'Jogo no tablet', daysAgo(1));
  await spent(lucas.id, p, 10, 'Desenho animado', now);

  // ---------- Ana ----------
  const escovarAna = await createActivity({
    parentId: p, childId: ana.id, title: 'Escovar os dentes', rewardMinutes: 5,
    recurrence: 'DAILY', icon: 'happy-outline',
  });
  await pending(escovarAna);

  const lerAna = await createActivity({
    parentId: p, childId: ana.id, title: 'Ler um livro', rewardMinutes: 15,
    recurrence: 'DAILY', icon: 'book-outline',
  });
  await approved(lerAna, p, daysAgo(1));

  console.log('Seed concluído.');
  console.log('Responsável: responsavel@demo.com / 123456');
  console.log('Filhos:      lucas@demo.com / 123456  e  ana@demo.com / 123456');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());