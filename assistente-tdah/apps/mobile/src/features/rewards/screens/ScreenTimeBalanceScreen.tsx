import { FlatList } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, CardLabel } from '../../../components/Card';
import { useChildBalance, useChildHistory } from '../../children/hooks/useChildren';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.md}px;
`;

const Title = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.subtitle}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const Value = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.display}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
  text-align: center;
`;

const SectionLabel = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: ${({ theme }) => theme.spacing.md}px 0 ${({ theme }) => theme.spacing.sm}px;
`;

const HistoryRow = styled.View`
  background-color: ${({ theme }) => theme.colors.surface};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.sm}px ${({ theme }) => theme.spacing.md}px;
  margin-bottom: ${({ theme }) => theme.spacing.xs}px;
  flex-direction: row;
  justify-content: space-between;
`;

const ActivityName = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const RewardText = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  color: ${({ theme }) => theme.colors.success};
`;

export function ScreenTimeBalanceScreen({ route }: any) {
  const { childId, childName } = route.params;
  const { data: balance } = useChildBalance(childId);
  const { data: history } = useChildHistory(childId);

  return (
    <Container>
      <Title>Saldo de {childName}</Title>

      <Card highlighted>
        <CardLabel highlighted style={{ textAlign: 'center' }}>
          Saldo atual
        </CardLabel>
        <Value>{balance?.totalMinutesEarned ?? 0} min</Value>
      </Card>

      <SectionLabel>Histórico recente</SectionLabel>

      <FlatList
        data={history ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HistoryRow>
            <ActivityName>{item.activityTitle}</ActivityName>
            <RewardText>+{item.rewardMinutesGranted} min</RewardText>
          </HistoryRow>
        )}
      />
    </Container>
  );
}
