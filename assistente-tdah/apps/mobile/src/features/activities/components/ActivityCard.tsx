import { useState } from 'react';
import styled, { useTheme } from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../../components/Button';

interface ActivityStep {
  id: string;
  title: string;
}

interface ActivityCardProps {
  title: string;
  rewardMinutes: number;
  recurrence?: 'ONCE' | 'DAILY' | 'WEEKLY';
  status?: 'AVAILABLE' | 'PENDING' | 'DONE';
  steps?: ActivityStep[];
  icon?: string | null;
  onComplete?: () => void;
  onPress?: () => void;
}

const recurrenceLabel = {
  ONCE: 'Uma vez',
  DAILY: 'Todo dia',
  WEEKLY: 'Toda semana',
};

const doneLabel = {
  ONCE: 'Concluída ✓',
  DAILY: 'Feita hoje ✓',
  WEEKLY: 'Feita nesta semana ✓',
};

const Container = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.colors.surface};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
`;

const Row = styled.View`
  flex-direction: row;
  align-items: center;
`;

const IconBox = styled.View`
  margin-right: ${({ theme }) => theme.spacing.sm}px;
`;

const Info = styled.View`
  flex: 1;
`;

const Title = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: 2px;
`;

const Reward = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.rewardText};
`;

const RecurrenceBadge = styled.View`
  background-color: ${({ theme }) => theme.colors.primaryLight};
  padding: 4px ${({ theme }) => theme.spacing.sm}px;
  border-radius: ${({ theme }) => theme.radius.pill}px;
  margin-left: ${({ theme }) => theme.spacing.sm}px;
`;

const RecurrenceText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: ${({ theme }) => theme.typography.weights.medium};
`;

const PendingLabel = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.rewardText};
`;

const DoneLabel = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.success};
`;

const StepsBox = styled.View`
  margin-top: ${({ theme }) => theme.spacing.md}px;
`;

const ProgressTrack = styled.View`
  height: 8px;
  background-color: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.pill}px;
  overflow: hidden;
`;

const ProgressFill = styled.View`
  height: 100%;
  background-color: ${({ theme }) => theme.colors.success};
`;

const ProgressText = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: ${({ theme }) => theme.spacing.xs}px 0 ${({ theme }) => theme.spacing.sm}px;
`;

const DisabledHint = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  line-height: 18px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
`;

const StepRow = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.xs}px 0;
`;

const StepText = styled.Text<{ done: boolean }>`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  color: ${({ theme, done }) => (done ? theme.colors.textSecondary : theme.colors.textPrimary)};
  text-decoration-line: ${({ done }) => (done ? 'line-through' : 'none')};
  margin-left: ${({ theme }) => theme.spacing.sm}px;
  flex: 1;
`;

export function ActivityCard({
  title,
  rewardMinutes,
  recurrence,
  status,
  steps = [],
  icon,
  onComplete,
  onPress,
}: ActivityCardProps) {
  const theme = useTheme();

  // marcações dos passos: só na tela, não são gravadas no banco
  const [checked, setChecked] = useState<string[]>([]);
  const total = steps.length;
  const allDone = total === 0 || checked.length === total;

  function toggle(stepId: string) {
    setChecked((prev) => (prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]));
  }

  return (
    <Container onPress={onPress} disabled={!onPress} activeOpacity={0.7}>
      <Row>
        <IconBox>
          <Ionicons
            name={(icon ?? 'star-outline') as keyof typeof Ionicons.glyphMap}
            size={28}
            color={theme.colors.primary}
          />
        </IconBox>
        <Info>
          <Title>{title}</Title>
          {status === 'PENDING' ? (
            <PendingLabel>Aguardando aprovação</PendingLabel>
          ) : status === 'DONE' && recurrence ? (
            <DoneLabel>{doneLabel[recurrence]}</DoneLabel>
          ) : (
            <Reward>+{rewardMinutes} min de tela</Reward>
          )}
        </Info>

        {recurrence && (
          <RecurrenceBadge>
            <RecurrenceText>{recurrenceLabel[recurrence]}</RecurrenceText>
          </RecurrenceBadge>
        )}

        {status === 'AVAILABLE' && onComplete && (
          <Button variant="success" onPress={onComplete} disabled={!allDone}>
            Concluí
          </Button>
        )}
      </Row>

      {status === 'AVAILABLE' && total > 0 && (
        <StepsBox>
          <ProgressTrack>
            <ProgressFill style={{ width: `${(checked.length / total) * 100}%` }} />
          </ProgressTrack>
          <ProgressText>
            {checked.length} de {total} passos concluídos
          </ProgressText>
          {!allDone && onComplete ? (
            <DisabledHint>Marque todos os passos acima para liberar o botão “Concluí”.</DisabledHint>
          ) : null}

          {steps.map((step) => {
            const isChecked = checked.includes(step.id);
            return (
              <StepRow key={step.id} onPress={() => toggle(step.id)}>
                <Ionicons
                  name={isChecked ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={isChecked ? theme.colors.success : theme.colors.textSecondary}
                />
                <StepText done={isChecked}>{step.title}</StepText>
              </StepRow>
            );
          })}
        </StepsBox>
      )}
    </Container>
  );
}