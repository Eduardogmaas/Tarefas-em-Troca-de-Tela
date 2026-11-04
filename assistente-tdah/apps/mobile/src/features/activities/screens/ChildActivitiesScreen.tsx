import { FlatList } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityCard } from '../components/ActivityCard';
import { BalanceCard } from '../../rewards/components/BalanceCard';
import { useActivities } from '../hooks/useActivities';
import { useCreateCompletion } from '../../completions/hooks/useCompletions';
import { useMyBalance } from '../../rewards/hooks/useBalance';
import { useAuth } from '../../../contexts/AuthContext';
import { LogoutButton } from '../../../components/LogoutButton';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.md}px;
`;

const HeaderRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const Greeting = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.subtitle}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const SectionLabel = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: ${({ theme }) => theme.spacing.md}px 0 ${({ theme }) => theme.spacing.sm}px;
`;

export function ChildActivitiesScreen() {
  const { user } = useAuth();
  const { data: activities } = useActivities(user?.id);
  const { data: balance } = useMyBalance();
  const { mutate: complete } = useCreateCompletion();

  return (
    <Container>
      <HeaderRow>
        <Greeting>Oi, {user?.name}</Greeting>
        <LogoutButton />
      </HeaderRow>

      <BalanceCard minutes={balance?.totalMinutesEarned ?? 0} />

      <SectionLabel>Atividades de hoje</SectionLabel>

      <FlatList
        data={activities ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ActivityCard
            title={item.title}
            rewardMinutes={item.rewardMinutes}
            status="AVAILABLE"
            onComplete={() => complete(item.id)}
          />
        )}
      />
    </Container>
  );
}
