import { FlatList } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompletionRow } from '../components/CompletionRow';
import { usePendingCompletions, useReviewCompletion } from '../hooks/useCompletions';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.md}px;
`;

const Title = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.subtitle}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Subtitle = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

function formatRelativeTime(dateString: string) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  if (diffMinutes < 60) return `há ${diffMinutes} min`;
  const diffHours = Math.floor(diffMinutes / 60);
  return `há ${diffHours}h`;
}

export function ApprovalQueueScreen() {
  const { data: completions } = usePendingCompletions();
  const { mutate: review } = useReviewCompletion();

  return (
    <Container>
      <Title>Aprovações pendentes</Title>
      <Subtitle>Todos os filhos</Subtitle>

      <FlatList
        data={completions ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CompletionRow
            childName={item.child.name}
            activityTitle={item.activity.title}
            rewardMinutes={item.activity.rewardMinutes}
            completedAt={formatRelativeTime(item.completedAt)}
            onApprove={() => review({ id: item.id, status: 'APPROVED' })}
            onReject={() => review({ id: item.id, status: 'REJECTED' })}
          />
        )}
      />
    </Container>
  );
}
