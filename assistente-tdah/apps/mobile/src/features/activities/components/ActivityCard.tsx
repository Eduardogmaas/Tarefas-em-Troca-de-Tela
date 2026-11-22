import styled from 'styled-components/native';
import { Button } from '../../../components/Button';

interface ActivityCardProps {
  title: string;
  rewardMinutes: number;
  recurrence?: 'ONCE' | 'DAILY' | 'WEEKLY';
  status?: 'PENDING' | 'AVAILABLE' | 'DONE';
  onComplete?: () => void;
  onPress?: () => void;
}

const recurrenceLabel = {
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
  flex-direction: row;
  align-items: center;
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

export function ActivityCard({
  title,
  rewardMinutes,
  recurrence,
  status,
  onComplete,
  onPress,
}: ActivityCardProps) {
  return (
    <Container onPress={onPress} disabled={!onPress} activeOpacity={0.7}>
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
        <Button variant="success" onPress={onComplete}>
          Concluí
        </Button>
      )}
    </Container>
  );
}
