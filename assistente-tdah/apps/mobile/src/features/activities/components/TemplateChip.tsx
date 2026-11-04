import styled from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';

interface TemplateChipProps {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  selected?: boolean;
  onPress: () => void;
}

const Chip = styled.TouchableOpacity<{ selected?: boolean }>`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background-color: ${({ theme, selected }) => (selected ? theme.colors.primaryLight : theme.colors.surface)};
  border-width: 1px;
  border-color: ${({ theme, selected }) => (selected ? theme.colors.primary : theme.colors.border)};
  padding: ${({ theme }) => theme.spacing.xs}px ${({ theme }) => theme.spacing.sm}px;
  border-radius: ${({ theme }) => theme.radius.pill}px;
`;

const Label = styled.Text<{ selected?: boolean }>`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme, selected }) => (selected ? theme.colors.primary : theme.colors.textSecondary)};
`;

export function TemplateChip({ label, icon, selected, onPress }: TemplateChipProps) {
  return (
    <Chip selected={selected} onPress={onPress} activeOpacity={0.7}>
      <Ionicons name={icon} size={14} color={selected ? '#2D6FD9' : '#5C636F'} />
      <Label selected={selected}>{label}</Label>
    </Chip>
  );
}
