import { useState } from 'react';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from '../../../components/TextInput';
import { Button } from '../../../components/Button';
import { useCreateChild } from '../hooks/useChildren';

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

export function AddChildScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { mutateAsync, isPending } = useCreateChild();

  async function handleSubmit() {
    await mutateAsync({ name, email, password });
    navigation.goBack();
  }

  return (
    <Container>
      <Title>Adicionar filho</Title>

      <TextInput label="Nome" placeholder="Nome da criança" value={name} onChangeText={setName} />
      <TextInput
        label="E-mail (login do filho)"
        placeholder="email@exemplo.com"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput label="Senha" placeholder="••••••••" secureTextEntry value={password} onChangeText={setPassword} />

      <Button onPress={handleSubmit} loading={isPending}>
        Salvar
      </Button>
    </Container>
  );
}
