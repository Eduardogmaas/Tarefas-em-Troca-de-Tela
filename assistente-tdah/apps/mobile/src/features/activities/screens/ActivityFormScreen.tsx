import { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TextInput } from '../../../components/TextInput';
import { Button } from '../../../components/Button';
import { TemplateChip } from '../components/TemplateChip';
import { useActivityTemplates, ActivityTemplate } from '../hooks/useActivityTemplates';
import { Activity, useCreateActivity, useUpdateActivity } from '../hooks/useActivities';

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

const ChoiceRow = styled.View`
  flex-direction: row;
  gap: ${({ theme }) => theme.spacing.sm}px;
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const Choice = styled.TouchableOpacity<{ selected: boolean }>`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.sm}px;
  border-radius: ${({ theme }) => theme.radius.md}px;
  border-width: 1px;
  border-color: ${({ theme, selected }) => selected ? theme.colors.primary : theme.colors.border};
  background-color: ${({ theme, selected }) => selected ? theme.colors.primaryLight : theme.colors.surface};
  align-items: center;
`;

const ChoiceText = styled.Text<{ selected: boolean }>`
  color: ${({ theme, selected }) => selected ? theme.colors.primary : theme.colors.textSecondary};
  font-weight: ${({ theme, selected }) => selected ? theme.typography.weights.bold : theme.typography.weights.medium};
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
`;

const FormError = styled.Text`
  color: ${({ theme }) => theme.colors.danger};
  font-size: ${({ theme }) => theme.typography.sizes.caption}px;
  margin-bottom: ${({ theme }) => theme.spacing.sm}px;
`;

type Recurrence = 'ONCE' | 'DAILY' | 'WEEKLY';

export function ActivityFormScreen({ route, navigation }: any) {
  const { childId, activity } = route.params as { childId: string; activity?: Activity };
  const { data: templates } = useActivityTemplates();
  const { mutateAsync: createActivity, isPending: isCreating } = useCreateActivity();
  const { mutateAsync: updateActivity, isPending: isUpdating } = useUpdateActivity();
  const isEditing = !!activity;
  const isPending = isCreating || isUpdating;

  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [title, setTitle] = useState(activity?.title ?? '');
  const [rewardMinutes, setRewardMinutes] = useState(activity ? String(activity.rewardMinutes) : '');
  const [recurrence, setRecurrence] = useState<Recurrence>(activity?.recurrence ?? 'DAILY');
  const [steps, setSteps] = useState<string[]>(activity?.steps.map((step) => step.title) ?? []);
  const [icon, setIcon] = useState<string | null>(activity?.icon ?? null);
  const [error, setError] = useState('');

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
    const minutes = Number(rewardMinutes);
    const cleanSteps = steps.map((step) => step.trim()).filter(Boolean);
    if (!title.trim()) {
      setError('Informe um título para a atividade.');
      return;
    }
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 240) {
      setError('Informe uma recompensa entre 1 e 240 minutos.');
      return;
    }
    if (steps.some((step) => !step.trim())) {
      setError('Preencha ou remova os passos que estão vazios.');
      return;
    }
    setError('');
    const data = { title: title.trim(), rewardMinutes: minutes, recurrence, steps: cleanSteps, icon: icon ?? 'star-outline' };
    try {
      if (activity) await updateActivity({ id: activity.id, data });
      else await createActivity({ childId, ...data });
      navigation.goBack();
    } catch {
      setError('Não foi possível salvar. Verifique sua conexão e tente novamente.');
    }
  }

  return (
    <Container>
      <ScrollView>
        <Content>
          <Title>{isEditing ? 'Editar atividade' : 'Nova atividade'}</Title>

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
          <Label>Frequência</Label>
          <ChoiceRow>
            {([
              ['ONCE', 'Uma vez'],
              ['DAILY', 'Todo dia'],
              ['WEEKLY', 'Toda semana'],
            ] as const).map(([value, label]) => (
              <Choice key={value} selected={recurrence === value} onPress={() => setRecurrence(value)}>
                <ChoiceText selected={recurrence === value}>{label}</ChoiceText>
              </Choice>
            ))}
          </ChoiceRow>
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
          {error ? <FormError accessibilityRole='alert'>{error}</FormError> : null}
          <Button onPress={handleSubmit} loading={isPending}>
            {isEditing ? 'Salvar alterações' : 'Salvar atividade'}
          </Button>
        </Content>
      </ScrollView>
    </Container>
  );
}
