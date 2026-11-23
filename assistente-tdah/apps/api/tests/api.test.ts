import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';

// Os repositórios são simulados: nenhum teste acessa o banco de dados.
vi.mock('../src/services/prisma', () => ({ prisma: {} }));
vi.mock('../src/services/notification.service', () => ({ sendPushNotification: vi.fn() }));
vi.mock('../src/repositories/users.repository', () => ({
  usersRepository: { findById: vi.fn(), findChildById: vi.fn() },
}));
vi.mock('../src/repositories/activities.repository', () => ({
  activitiesRepository: {
    create: vi.fn(),
    update: vi.fn(),
    findById: vi.fn(),
    findByChildIdWithStatusData: vi.fn(),
    findByIdWithStatusData: vi.fn(),
  },
}));
vi.mock('../src/repositories/completions.repository', () => ({
  completionsRepository: {
    create: vi.fn(),
    approve: vi.fn(),
    review: vi.fn(),
    findByIdWithActivity: vi.fn(),
  },
}));
vi.mock('../src/repositories/screen-time.repository', () => ({
  screenTimeRepository: { getBalance: vi.fn(), spend: vi.fn(), listByChildId: vi.fn() },
}));

import { app } from '../src/app';
import { usersRepository } from '../src/repositories/users.repository';
import { activitiesRepository } from '../src/repositories/activities.repository';
import { completionsRepository } from '../src/repositories/completions.repository';
import { screenTimeRepository } from '../src/repositories/screen-time.repository';

process.env.JWT_SECRET = 'segredo-de-teste';

const parentId = randomUUID();
const childId = randomUUID();
const parentToken = `Bearer ${jwt.sign({ sub: parentId, role: 'PARENT' }, 'segredo-de-teste')}`;
const childToken = `Bearer ${jwt.sign({ sub: childId, role: 'CHILD' }, 'segredo-de-teste')}`;

// atividade da criança de teste, com as conclusões que o status considera
function activityOf(owner: string, completions: { status: string; completedAt: Date }[] = [], extra = {}) {
  return { id: randomUUID(), childId: owner, active: true, recurrence: 'DAILY', completions, ...extra };
}

beforeEach(() => vi.resetAllMocks());

describe('autenticação e perfil', () => {
  it('1. requisição sem token é recusada (401)', async () => {
    const res = await request(app).get('/activities').query({ childId });
    expect(res.status).toBe(401);
  });

  it('2. criança não pode criar atividade (403)', async () => {
    const res = await request(app)
      .post('/activities')
      .set('Authorization', childToken)
      .send({ childId, title: 'Ler', rewardMinutes: 10 });
    expect(res.status).toBe(403);
    expect(activitiesRepository.create).not.toHaveBeenCalled();
  });
});

describe('atividades', () => {
  it('3. recusa recompensa negativa (400)', async () => {
    const res = await request(app)
      .post('/activities')
      .set('Authorization', parentToken)
      .send({ childId: randomUUID(), title: 'Ler', rewardMinutes: -5 });
    expect(res.status).toBe(400);
    expect(activitiesRepository.create).not.toHaveBeenCalled();
  });

  it('4. responsável não lista atividades de filho de outra família (404)', async () => {
    vi.mocked(usersRepository.findChildById).mockResolvedValue(null); // "esse filho não é seu"
    const res = await request(app)
      .get('/activities')
      .query({ childId: randomUUID() })
      .set('Authorization', parentToken);
    expect(res.status).toBe(404);
    expect(activitiesRepository.findByChildIdWithStatusData).not.toHaveBeenCalled();
  });

  it('5. PATCH não aceita trocar o parentId (400)', async () => {
    // a atividade é do responsável: a propriedade passa e quem barra é o schema
    vi.mocked(activitiesRepository.findById).mockResolvedValue({ id: 'a1', parentId } as any);
    const res = await request(app)
      .patch('/activities/a1')
      .set('Authorization', parentToken)
      .send({ parentId: randomUUID() });
    expect(res.status).toBe(400);
    expect(activitiesRepository.update).not.toHaveBeenCalled();
  });
});

describe('conclusão de atividades', () => {
  it('6. criança não conclui atividade de outra criança (404)', async () => {
    const outraCrianca = randomUUID();
    vi.mocked(activitiesRepository.findByIdWithStatusData).mockResolvedValue(activityOf(outraCrianca) as any);
    const res = await request(app)
      .post('/completions')
      .set('Authorization', childToken)
      .send({ activityId: randomUUID() });
    expect(res.status).toBe(404);
    expect(completionsRepository.create).not.toHaveBeenCalled();
  });

  it('7. criança não conclui atividade que já está pendente (409)', async () => {
    const pendente = [{ status: 'PENDING', completedAt: new Date() }];
    vi.mocked(activitiesRepository.findByIdWithStatusData).mockResolvedValue(activityOf(childId, pendente) as any);
    const res = await request(app)
      .post('/completions')
      .set('Authorization', childToken)
      .send({ activityId: randomUUID() });
    expect(res.status).toBe(409);
    expect(completionsRepository.create).not.toHaveBeenCalled();
  });

  it('extra: criança não conclui atividade já feita no período (409)', async () => {
    const feita = [{ status: 'APPROVED', completedAt: new Date() }];
    vi.mocked(activitiesRepository.findByIdWithStatusData).mockResolvedValue(activityOf(childId, feita) as any);
    const res = await request(app)
      .post('/completions')
      .set('Authorization', childToken)
      .send({ activityId: randomUUID() });
    expect(res.status).toBe(409);
  });

  it('extra: criança não conclui atividade desativada (404)', async () => {
    vi.mocked(activitiesRepository.findByIdWithStatusData).mockResolvedValue(
      activityOf(childId, [], { active: false }) as any
    );
    const res = await request(app)
      .post('/completions')
      .set('Authorization', childToken)
      .send({ activityId: randomUUID() });
    expect(res.status).toBe(404);
  });

  it('11. atividade com conclusão rejeitada pode ser concluída de novo (201)', async () => {
    const rejeitada = [{ status: 'REJECTED', completedAt: new Date() }];
    vi.mocked(activitiesRepository.findByIdWithStatusData).mockResolvedValue(activityOf(childId, rejeitada) as any);
    vi.mocked(completionsRepository.create).mockResolvedValue({ id: 'c1' } as any);
    const res = await request(app)
      .post('/completions')
      .set('Authorization', childToken)
      .send({ activityId: randomUUID() });
    expect(res.status).toBe(201);
    expect(completionsRepository.create).toHaveBeenCalledTimes(1);
  });
});

describe('revisão de solicitações', () => {
  function completionWith(status: string) {
    return {
      id: 'c1',
      childId,
      status,
      activity: { parentId, rewardMinutes: 10, title: 'Ler' },
      child: { expoPushToken: null },
    } as any;
  }

  it('8. responsável não aprova uma solicitação já revisada (409)', async () => {
    vi.mocked(completionsRepository.findByIdWithActivity).mockResolvedValue(completionWith('APPROVED'));
    const res = await request(app)
      .patch('/completions/c1/review')
      .set('Authorization', parentToken)
      .send({ status: 'APPROVED' });
    expect(res.status).toBe(409);
    expect(completionsRepository.approve).not.toHaveBeenCalled();
  });

  it('extra: aprovar uma solicitação pendente registra o ganho da atividade (200)', async () => {
    vi.mocked(completionsRepository.findByIdWithActivity).mockResolvedValue(completionWith('PENDING'));
    vi.mocked(completionsRepository.approve).mockResolvedValue({ id: 'c1', status: 'APPROVED' } as any);
    const res = await request(app)
      .patch('/completions/c1/review')
      .set('Authorization', parentToken)
      .send({ status: 'APPROVED' });
    expect(res.status).toBe(200);
    expect(completionsRepository.approve).toHaveBeenCalledWith('c1', parentId, childId, 10);
  });

  it('extra: a revisão só aceita APPROVED ou REJECTED (400)', async () => {
    vi.mocked(completionsRepository.findByIdWithActivity).mockResolvedValue(completionWith('PENDING'));
    const res = await request(app)
      .patch('/completions/c1/review')
      .set('Authorization', parentToken)
      .send({ status: 'PENDING' });
    expect(res.status).toBe(400);
  });
});

describe('tempo de tela', () => {
  beforeEach(() => {
    // o filho pertence ao responsável logado
    vi.mocked(usersRepository.findById).mockResolvedValue({ id: childId, parentId } as any);
  });

  it('9. registro de uso maior que o saldo é recusado (422)', async () => {
    vi.mocked(screenTimeRepository.getBalance).mockResolvedValue({ balanceMinutes: 10, totalEarned: 10, totalSpent: 0 });
    const res = await request(app)
      .post(`/children/${childId}/screen-time/spend`)
      .set('Authorization', parentToken)
      .send({ minutes: 30 });
    expect(res.status).toBe(422);
    expect(res.body.message).toBe('Saldo insuficiente');
    expect(screenTimeRepository.spend).not.toHaveBeenCalled();
  });

  it('10. registro de uso dentro do saldo grava e devolve o saldo atualizado (201)', async () => {
    vi.mocked(screenTimeRepository.getBalance)
      .mockResolvedValueOnce({ balanceMinutes: 30, totalEarned: 30, totalSpent: 0 }) // antes
      .mockResolvedValueOnce({ balanceMinutes: 25, totalEarned: 30, totalSpent: 5 }); // depois
    const res = await request(app)
      .post(`/children/${childId}/screen-time/spend`)
      .set('Authorization', parentToken)
      .send({ minutes: 5, note: 'Jogo no tablet' });
    expect(res.status).toBe(201);
    expect(res.body.balanceMinutes).toBe(25);
    expect(screenTimeRepository.spend).toHaveBeenCalledWith(childId, 5, parentId, 'Jogo no tablet');
  });

  it('extra: responsável não registra uso para filho de outra família (403)', async () => {
    vi.mocked(usersRepository.findById).mockResolvedValue({ id: childId, parentId: randomUUID() } as any);
    const res = await request(app)
      .post(`/children/${childId}/screen-time/spend`)
      .set('Authorization', parentToken)
      .send({ minutes: 5 });
    expect(res.status).toBe(403);
    expect(screenTimeRepository.spend).not.toHaveBeenCalled();
  });
});