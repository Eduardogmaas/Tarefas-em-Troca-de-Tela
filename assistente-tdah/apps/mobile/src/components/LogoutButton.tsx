import styled from 'styled-components/native';
import { useAuth } from '../contexts/AuthContext';

const Touch = styled.TouchableOpacity`
  padding: ${({ theme }) => theme.spacing.sm}px ${({ theme }) => theme.spacing.md}px;
`;

const Label = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.primary};
`;

export function LogoutButton() {
  const { logout } = useAuth();

  return (
    <Touch onPress={logout} activeOpacity={0.7}>
      <Label>Sair</Label>
    </Touch>
  );
}
