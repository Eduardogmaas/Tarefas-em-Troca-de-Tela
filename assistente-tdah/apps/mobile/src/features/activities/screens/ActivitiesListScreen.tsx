import { FlatList } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityCard } from '../components/ActivityCard';
import { Button } from '../../../components/Button';
import { useActivities } from '../hooks/useActivities';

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

const Spacer = styled.View`
  height: ${({ theme }) => theme.spacing.sm}px;
`;

export function ActivitiesListScreen({ route, navigation }: any) {
  const { childId, childName } = route.params;
  const { data: activities } = useActivities(childId);

  return (
    <Container>
      <Title>Atividades de {childName}</Title>

      <FlatList
        data={activities ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
            <ActivityCard
              title={item.title}
              rewardMinutes={item.rewardMinutes}
              recurrence={item.recurrence}
              icon={item.icon}
          />
        )}
      />

      <Button
        variant="secondary"
        onPress={() => navigation.navigate('ScreenTimeBalance', { childId, childName })}
      >
        Ver saldo e histórico
      </Button>
      <Spacer />
      <Button onPress={() => navigation.navigate('ActivityForm', { childId })}>+ Nova atividade</Button>
    </Container>
  );
}
