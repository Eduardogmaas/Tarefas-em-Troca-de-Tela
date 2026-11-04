import { useState } from 'react';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from '../../../components/TextInput';
import { Button } from '../../../components/Button';
import { useAuth } from '../../../contexts/AuthContext';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.lg}px;
`;

const Title = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.title}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: ${({ theme }) => theme.spacing.xs}px;
`;

const Subtitle = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.lg}px;
`;

const Spacer = styled.View`
  height: ${({ theme }) => theme.spacing.sm}px;
`;

export function RegisterScreen({ navigation }: any) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit() {
    if (!name.trim() || !email.trim() || password.length < 6) {
      setError('Preencha nome, e-mail e uma senha de pelo menos 6 caracteres');
      return;
    }

    setError(null);
    setIsLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
    } catch (err: any) {
      setError(
        err?.response?.status === 409 ? 'Este e-mail já está cadastrado' : 'Não foi possível criar a conta'
      );
      setIsLoading(false);
    }
  }

  return (
    <Container>
      <Title>Criar conta de responsável</Title>
      <Subtitle>Depois de criar a conta, você cadastra os filhos dentro do app.</Subtitle>

      <TextInput label="Seu nome" value={name} onChangeText={setName} />
      <TextInput
        label="E-mail"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        label="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        error={error ?? undefined}
      />

      <Button onPress={handleSubmit} loading={isLoading}>
        Criar conta
      </Button>
      <Spacer />
      <Button variant="secondary" onPress={() => navigation.goBack()}>
        Voltar ao login
      </Button>
    </Container>
  );
}
