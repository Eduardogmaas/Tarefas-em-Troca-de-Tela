import { Card, CardLabel } from '../../../components/Card';
import styled from 'styled-components/native';

interface BalanceCardProps {
  minutes: number;
}

const Value = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.display}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
  text-align: center;
`;

export function BalanceCard({ minutes }: BalanceCardProps) {
  return (
    <Card highlighted>
      <CardLabel highlighted style={{ textAlign: 'center' }}>
        Seu saldo de tela
      </CardLabel>
      <Value>{minutes} min</Value>
    </Card>
  );
}
