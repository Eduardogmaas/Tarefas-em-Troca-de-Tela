import { describe, it, expect } from 'vitest';
import { computeActivityStatus } from '../src/domain/activity-status';

// quarta-feira, 18/11/2026, 15h (no Date, o mês começa em 0: 10 = novembro)
const now = new Date(2026, 10, 18, 15, 0);
const today = new Date(2026, 10, 18, 8, 0);
const yesterday = new Date(2026, 10, 17, 20, 0);
const mondayThisWeek = new Date(2026, 10, 16, 9, 0);
const sundayLastWeek = new Date(2026, 10, 15, 20, 0);
const longAgo = new Date(2026, 0, 5, 10, 0);

describe('computeActivityStatus', () => {
  it('DAILY aprovada hoje fica DONE', () => {
    expect(computeActivityStatus('DAILY', [{ status: 'APPROVED', completedAt: today }], now)).toBe('DONE');
  });

  it('DAILY aprovada ontem volta a ficar AVAILABLE', () => {
    expect(computeActivityStatus('DAILY', [{ status: 'APPROVED', completedAt: yesterday }], now)).toBe('AVAILABLE');
  });

  it('conclusão rejeitada libera a atividade', () => {
    expect(computeActivityStatus('DAILY', [{ status: 'REJECTED', completedAt: today }], now)).toBe('AVAILABLE');
  });

  it('conclusão pendente deixa a atividade PENDING', () => {
    expect(computeActivityStatus('DAILY', [{ status: 'PENDING', completedAt: today }], now)).toBe('PENDING');
  });

  it('WEEKLY aprovada na segunda-feira desta semana fica DONE', () => {
    expect(computeActivityStatus('WEEKLY', [{ status: 'APPROVED', completedAt: mondayThisWeek }], now)).toBe('DONE');
  });

  it('WEEKLY aprovada no domingo da semana passada volta a ficar AVAILABLE', () => {
    expect(computeActivityStatus('WEEKLY', [{ status: 'APPROVED', completedAt: sundayLastWeek }], now)).toBe('AVAILABLE');
  });

  it('ONCE aprovada em qualquer data fica DONE para sempre', () => {
    expect(computeActivityStatus('ONCE', [{ status: 'APPROVED', completedAt: longAgo }], now)).toBe('DONE');
  });

  it('sem nenhuma conclusão a atividade está AVAILABLE', () => {
    expect(computeActivityStatus('DAILY', [], now)).toBe('AVAILABLE');
  });
});