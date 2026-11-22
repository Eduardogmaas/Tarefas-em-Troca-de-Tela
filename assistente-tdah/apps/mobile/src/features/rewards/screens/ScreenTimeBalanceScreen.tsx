import { useState } from 'react';
import { FlatList } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../../components/Button';
import { Card, CardLabel } from '../../../components/Card';
import { TextInput } from '../../../components/TextInput';
import {
  useChildBalance,
  useChildTransactions,
  useSpendScreenTime,
} from '../../children/hooks/useChildren';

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

const Totals = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin-top: ${({ theme }) => theme.spacing.xs}px;
`;

const SectionLabel = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: ${({ theme }) => theme.spacing.md}px 0 ${({ theme }) => theme.spacing.sm}px;
`;

const ErrorText = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.danger};
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
`;

const TransactionRow = styled.View`
  background-color: ${({ theme }) => theme.colors.surface};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.sm}px ${({ theme }) => theme.spacing.md}px;
  margin-bottom: ${({ theme }) => theme.spacing.xs}px;
  flex-direction: row;
  justify-content: space-between;
`;

const Description = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  color: ${({ theme }) => theme.colors.textPrimary};
  flex: 1;
`;

const Amount = styled.Text<{ earned: boolean }>`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  color: ${({ theme, earned }) => (earned ? theme.colors.success : theme.colors.danger)};
`;

export function ScreenTimeBalanceScreen({ route }: any) {
  const { childId, childName } = route.params;
  const { data: balance } = useChildBalance(childId);
  const { data: transactions } = useChildTransactions(childId);
  const { mutateAsync: spend, isPending } = useSpendScreenTime(childId);

  const [minutes, setMinutes] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  async function handleSpend() {
    setError('');
    const value = Number(minutes);
    if (!Number.isInteger(value) || value < 1) {
      setError('Informe os minutos usados (número inteiro maior que zero)');
      return;
    }
    try {
      await spend({ minutes: value, note: note.trim() || undefined });
      setMinutes('');
      setNote('');
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Não foi possível registrar o uso');
    }
  }

  return (
    <Container>
      <FlatList
        data={transactions ?? []}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <>
            <Title>Saldo de {childName}</Title>

            <Card highlighted>
              <CardLabel highlighted style={{ textAlign: 'center' }}>
                Saldo atual
              </CardLabel>
              <Value>{balance?.balanceMinutes ?? 0} min</Value>
              <Totals>
                Ganhou {balance?.totalEarned ?? 0} min · Usou {balance?.totalSpent ?? 0} min
              </Totals>
            </Card>

            <SectionLabel>Registrar uso de tela</SectionLabel>
            <TextInput
              label="Minutos usados"
              value={minutes}
              onChangeText={setMinutes}
              keyboardType="number-pad"
              placeholder="Ex.: 30"
            />
            <TextInput
              label="Observação (opcional)"
              value={note}
              onChangeText={setNote}
              maxLength={200}
              placeholder="Ex.: Jogo no tablet"
            />
            {error ? <ErrorText>{error}</ErrorText> : null}
            <Button onPress={handleSpend} loading={isPending}>
              Registrar uso
            </Button>

            <SectionLabel>Extrato</SectionLabel>
          </>
        }
        renderItem={({ item }) => {
          const earned = item.minutes > 0;
          return (
            <TransactionRow>
              <Description>{item.description}</Description>
              <Amount earned={earned}>
                {earned ? '+' : '−'}
                {Math.abs(item.minutes)} min
              </Amount>
            </TransactionRow>
          );
        }}
      />
    </Container>
  );
}

/*import { FlatList } from 'react-native';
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
}*/
