import styled from 'styled-components/native';

interface AvatarProps {
  name: string;
  size?: number;
  selected?: boolean;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');
}

const Circle = styled.View<{ size: number; selected?: boolean }>`
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  border-radius: ${({ size }) => size / 2}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme, selected }) => (selected ? theme.colors.primary : theme.colors.primaryLight)};
  border-width: ${({ selected }) => (selected ? 0 : 1)}px;
  border-color: ${({ theme }) => theme.colors.border};
`;

const Initials = styled.Text<{ selected?: boolean }>`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme, selected }) => (selected ? theme.colors.onPrimary : theme.colors.primary)};
`;

export function Avatar({ name, size = 40, selected }: AvatarProps) {
  return (
    <Circle size={size} selected={selected}>
      <Initials selected={selected}>{getInitials(name)}</Initials>
    </Circle>
  );
}
