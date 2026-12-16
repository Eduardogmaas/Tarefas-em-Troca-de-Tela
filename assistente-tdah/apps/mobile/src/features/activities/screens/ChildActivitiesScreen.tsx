import { useEffect, useRef, useState } from 'react';
import { Animated, FlatList } from 'react-native';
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

const ErrorText = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.danger};
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
`;

const CheerBox = styled.View`
  background-color: ${({ theme }) => theme.colors.successLight};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.success};
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
`;

const CheerText = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  line-height: 22px;
  font-weight: ${({ theme }) => theme.typography.weights.bold};
  color: ${({ theme }) => theme.colors.textPrimary};
  text-align: center;
`;

const AnimatedCheerBox = Animated.createAnimatedComponent(CheerBox);

function Cheer({ text }: { text: string }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    opacity.setValue(0);
    scale.setValue(0.9);
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
    ]).start();
  }, [text, opacity, scale]);

  return (
    <AnimatedCheerBox
      style={{ opacity, transform: [{ scale }] }}
      accessibilityRole='summary'
      accessibilityLiveRegion='polite'
    >
      <CheerText>{text}</CheerText>
    </AnimatedCheerBox>
  );
} 

// disponíveis primeiro, depois as aguardando aprovação, depois as feitas
const statusOrder = { AVAILABLE: 0, PENDING: 1, DONE: 2 };

const messages = ['Muito bem!', 'Mandou bem!', 'Mais uma concluída!', 'Show de bola!'];

export function ChildActivitiesScreen() {
  const { user } = useAuth();
  const { data: activities } = useActivities(user?.id);
  const { data: balance } = useMyBalance();
  const { mutate: complete } = useCreateCompletion();
  const [error, setError] = useState('');
  const [cheer, setCheer] = useState<string | null>(null);

  function handleComplete(activityId: string) {
    setError('');
    complete(activityId, {
      onSuccess: () => {
        const pick = messages[Math.floor(Math.random() * messages.length)];
        setCheer(`${pick} Agora é só esperar a aprovação.`);
        setTimeout(() => setCheer(null), 3000);
      },
      onError: (err: any) =>
        setError(err.response?.data?.message ?? 'Não foi possível enviar a conclusão'),
    });
  }

  const sorted = [...(activities ?? [])].sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);

  return (
    <Container>
      <HeaderRow>
        <Greeting>Oi, {user?.name}</Greeting>
        <LogoutButton />
      </HeaderRow>

      <BalanceCard minutes={balance?.balanceMinutes ?? 0} />

      <SectionLabel>Atividades de hoje</SectionLabel>

      {error ? <ErrorText>{error}</ErrorText> : null}

      {cheer ? <Cheer text={cheer} /> : null}

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ActivityCard
            title={item.title}
            rewardMinutes={item.rewardMinutes}
            recurrence={item.recurrence}
            status={item.status}
            steps={item.steps}
            icon={item.icon}
            onComplete={() => handleComplete(item.id)}
          />
        )}
      />
    </Container>
  );
}