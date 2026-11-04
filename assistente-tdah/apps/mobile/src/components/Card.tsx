import styled from 'styled-components/native';

export const Card = styled.View<{ highlighted?: boolean }>`
  background-color: ${({ theme, highlighted }) => (highlighted ? theme.colors.rewardLight : theme.colors.surface)};
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const CardLabel = styled.Text<{ highlighted?: boolean }>`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme, highlighted }) => (highlighted ? theme.colors.rewardText : theme.colors.textSecondary)};
  margin-bottom: ${({ theme }) => theme.spacing.xs}px;
`;
