import { FlatList, View } from 'react-native';
import { useState } from 'react';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityCard } from '../components/ActivityCard';
import { Button } from '../../../components/Button';
import { useActivities, useDeactivateActivity } from '../hooks/useActivities';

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

const ConfirmBox = styled.View`
  padding: ${({ theme }) => theme.spacing.md}px;
  border-radius: ${({ theme }) => theme.radius.md}px;
  background-color: ${({ theme }) => theme.colors.dangerLight};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.danger};
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const ConfirmText = styled.Text`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
`;

const Spacer = styled.View`
  height: ${({ theme }) => theme.spacing.sm}px;
`;

export function ActivitiesListScreen({ route, navigation }: any) {
  const { childId, childName } = route.params;
  const { data: activities } = useActivities(childId);
  const { mutate: deactivate, isPending } = useDeactivateActivity();
  const [activityToDeactivate, setActivityToDeactivate] = useState<{ id: string; title: string } | null>(null);

  return (
    <Container>
      <Title>Atividades de {childName}</Title>

      <FlatList
        data={activities ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <ActivityCard
              title={item.title}
              rewardMinutes={item.rewardMinutes}
              recurrence={item.recurrence}
              icon={item.icon}
              onPress={() => navigation.navigate('ActivityForm', { childId, activity: item })}
            />
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
              <View style={{ flex: 1 }}>
                <Button variant='secondary' onPress={() => navigation.navigate('ActivityForm', { childId, activity: item })}>Editar</Button>
              </View>
              <View style={{ flex: 1 }}>
                <Button variant='danger' disabled={isPending} onPress={() => setActivityToDeactivate({ id: item.id, title: item.title })}>Desativar</Button>
              </View>
            </View>
            {activityToDeactivate?.id === item.id ? (
              <ConfirmBox>
                <ConfirmText>
                  Desativar “{activityToDeactivate.title}”? Ela deixará de aparecer para a criança. O histórico será preservado.
                </ConfirmText>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <View style={{ flex: 1 }}>
                    <Button variant='secondary' disabled={isPending} onPress={() => setActivityToDeactivate(null)}>Cancelar</Button>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Button variant='danger' loading={isPending} onPress={() => deactivate(item.id, { onSuccess: () => setActivityToDeactivate(null) })}>Confirmar</Button>
                  </View>
                </View>
              </ConfirmBox>
            ) : null}
          </View>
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
