import styled from 'styled-components/native';
import { TouchableOpacity } from 'react-native';

interface CompletionRowProps {
  childName: string;
  activityTitle: string;
  rewardMinutes: number;
  completedAt: string;
  onApprove: () => void;
  onReject: () => void;
}

const Container = styled.View`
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

const Meta = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const ActionButton = styled(TouchableOpacity)<{ variant: 'approve' | 'reject' }>`
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.radius.sm}px;
  align-items: center;
  justify-content: center;
  margin-left: ${({ theme }) => theme.spacing.xs}px;
  background-color: ${({ theme, variant }) =>
    variant === 'approve' ? theme.colors.successLight : theme.colors.dangerLight};
`;

const ActionIcon = styled.Text<{ variant: 'approve' | 'reject' }>`
  font-size: 16px;
  color: ${({ theme, variant }) => (variant === 'approve' ? theme.colors.success : theme.colors.danger)};
`;

export function CompletionRow({
  childName,
  activityTitle,
  rewardMinutes,
  completedAt,
  onApprove,
  onReject,
}: CompletionRowProps) {
  return (
    <Container>
      <Info>
        <Title>{childName}</Title>
        <Title>{activityTitle}</Title>
        <Meta>+{rewardMinutes} min · {completedAt}</Meta>
      </Info>

      <ActionButton variant="reject" onPress={onReject} activeOpacity={0.7}>
        <ActionIcon variant="reject">✕</ActionIcon>
      </ActionButton>

      <ActionButton variant="approve" onPress={onApprove} activeOpacity={0.7}>
        <ActionIcon variant="approve">✓</ActionIcon>
      </ActionButton>
    </Container>
  );
}
