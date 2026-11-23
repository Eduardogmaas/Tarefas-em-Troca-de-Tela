import { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TextInput } from '../../../components/TextInput';
import { Button } from '../../../components/Button';
import { TemplateChip } from '../components/TemplateChip';
import { useActivityTemplates, ActivityTemplate } from '../hooks/useActivityTemplates';
import { useCreateActivity } from '../hooks/useActivities';

const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Content = styled.View`
  padding: ${({ theme }) => theme.spacing.md}px;
`;

const Title = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.subtitle}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme }) => theme.colors.textPrimary};
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const Label = styled.Text`
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
`;

const ChipRow = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm}px;
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const StepRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const StepInputBox = styled.View`
  flex: 1;
`;

type Recurrence = 'ONCE' | 'DAILY' | 'WEEKLY';

export function ActivityFormScreen({ route, navigation }: any) {
  const { childId } = route.params;
  const { data: templates } = useActivityTemplates();
  const { mutateAsync, isPending } = useCreateActivity();

  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [rewardMinutes, setRewardMinutes] = useState('');
  const [recurrence, setRecurrence] = useState<Recurrence>('DAILY');
  const [steps, setSteps] = useState<string[]>([]);
  const [icon, setIcon] = useState<string | null>(null);

  function handleSelectTemplate(template: ActivityTemplate) {
    setSelectedTemplateId(template.id);
    setTitle(template.title);
    setRewardMinutes(String(template.suggestedRewardMinutes));
    setRecurrence(template.suggestedRecurrence);
    setIcon(template.icon);
  }

    function addStep() {
    if (steps.length < 10) setSteps((prev) => [...prev, '']);
  }

  function updateStep(index: number, value: string) {
    setSteps((prev) => prev.map((s, i) => (i === index ? value : s)));
  }

  function removeStep(index: number) {
    setSteps((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit() {
    await mutateAsync({
      childId,
      title,
      rewardMinutes: Number(rewardMinutes),
      recurrence,
      steps: steps.map((s) => s.trim()).filter(Boolean),
      icon: icon ?? 'star-outline',
    });
    navigation.goBack();
  }

  return (
    <Container>
      <ScrollView>
        <Content>
          <Title>Nova atividade</Title>

          <Label>Templates comuns</Label>
          <ChipRow>
            {templates?.map((template) => (
              <TemplateChip
                key={template.id}
                label={template.title}
                icon={template.icon as any}
                selected={selectedTemplateId === template.id}
                onPress={() => handleSelectTemplate(template)}
              />
            ))}
            <TemplateChip
              label="Nova"
              icon={'add-outline' as any}
              selected={selectedTemplateId === null && title !== ''}
              onPress={() => {
                setSelectedTemplateId(null);
                setTitle('');
                setRewardMinutes('');
                setIcon(null);
              }}
            />
          </ChipRow>

          <TextInput label="Título" value={title} onChangeText={setTitle} />
          <TextInput
            label="Recompensa (minutos)"
            value={rewardMinutes}
            onChangeText={setRewardMinutes}
            keyboardType="numeric"
          />
          <Label>Passos (opcional, no máximo 10)</Label>
          {steps.map((step, index) => (
            <StepRow key={index}>
              <StepInputBox>
                <TextInput
                  value={step}
                  onChangeText={(value) => updateStep(index, value)}
                  placeholder={`Passo ${index + 1}`}
                  maxLength={100}
                />
              </StepInputBox>
              <TouchableOpacity onPress={() => removeStep(index)}>
                <Ionicons name="close-circle-outline" size={26} color="#9AA1AC" />
              </TouchableOpacity>
            </StepRow>
          ))}
          <Button variant="secondary" onPress={addStep} disabled={steps.length >= 10}>
            + Adicionar passo
          </Button>
          <Label> </Label>
          <Button onPress={handleSubmit} loading={isPending}>
            Salvar atividade
          </Button>
        </Content>
      </ScrollView>
    </Container>
  );
}
