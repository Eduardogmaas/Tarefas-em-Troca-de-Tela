import { useState } from 'react';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TextInput } from '../../../components/TextInput';
import { Button } from '../../../components/Button';
import { useLogin } from '../hooks/useLogin';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.lg}px;
`;

const Header = styled.View`
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.xl}px;
`;

const Title = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.title}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-top: ${({ theme }) => theme.spacing.sm}px;
`;

const HelperText = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
  margin-top: ${({ theme }) => theme.spacing.md}px;
`;

const Spacer = styled.View`
  height: ${({ theme }) => theme.spacing.sm}px;
`;

export function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { submit, isLoading, error } = useLogin();

  return (
    <Container>
      <Header>
        <Ionicons name="planet-outline" size={40} color="#2D6FD9" />
        <Title>Assistente TDAH</Title>
      </Header>

      <TextInput
        label="E-mail"
        placeholder="nome@email.com"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        label="Senha"
        placeholder="Sua senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        error={error ?? undefined}
      />

      <Button onPress={() => submit(email, password)} loading={isLoading}>
        Entrar
      </Button>
      <Spacer />
      <Button variant="secondary" onPress={() => navigation.navigate('Register')}>
        Criar conta de responsável
      </Button>

      <HelperText>
        O perfil (responsável ou filho) é identificado automaticamente pela conta.
      </HelperText>
    </Container>
  );
}
