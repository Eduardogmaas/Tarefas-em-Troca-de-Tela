import { FlatList } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../../components/Avatar';
import { Button } from '../../../components/Button';
import { useChildren, useChildBalance } from '../hooks/useChildren';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.md}px;
`;

const Title = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.title}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const Row = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.colors.surface};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const Name = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Balance = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.rewardText};
`;

function ChildRow({ id, name, onPress }: { id: string; name: string; onPress: () => void }) {
  const { data: balance } = useChildBalance(id);
  return (
    <Row onPress={onPress} activeOpacity={0.7}>
      <Avatar name={name} />
      <StyledInfo>
        <Name>{name}</Name>
        <Balance>Saldo: {balance?.totalMinutesEarned ?? 0} min</Balance>
      </StyledInfo>
    </Row>
  );
}

const StyledInfo = styled.View`
  flex: 1;
`;

const Spacer = styled.View`
  height: ${({ theme }) => theme.spacing.sm}px;
`;

export function ChildrenListScreen({ navigation }: any) {
  const { data: children } = useChildren();

  return (
    <Container>
      <Title>Seus filhos</Title>

      <FlatList
        data={children ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChildRow
            id={item.id}
            name={item.name}
            onPress={() => navigation.navigate('ActivitiesList', { childId: item.id, childName: item.name })}
          />
        )}
      />

      <Button variant="secondary" onPress={() => navigation.navigate('ApprovalQueue')}>
        Aprovações pendentes
      </Button>
      <Spacer />
      <Button onPress={() => navigation.navigate('AddChild')}>+ Adicionar filho</Button>
    </Container>
  );
}
