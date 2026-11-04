export interface ActivityTemplate {
  id: string;
  title: string;
  suggestedRewardMinutes: number;
  suggestedRecurrence: 'ONCE' | 'DAILY' | 'WEEKLY';
  icon: string; // nome de ícone do Ionicons (@expo/vector-icons), usado pelo app mobile
}

export const activityTemplates: ActivityTemplate[] = [
  { id: 'brush-teeth',   title: 'Escovar os dentes',     suggestedRewardMinutes: 5,  suggestedRecurrence: 'DAILY',  icon: 'happy-outline' },
  { id: 'make-bed',      title: 'Arrumar a cama',        suggestedRewardMinutes: 10, suggestedRecurrence: 'DAILY',  icon: 'bed-outline' },
  { id: 'read-book',     title: 'Ler um livro',          suggestedRewardMinutes: 15, suggestedRecurrence: 'DAILY',  icon: 'book-outline' },
  { id: 'homework',      title: 'Fazer a lição de casa', suggestedRewardMinutes: 20, suggestedRecurrence: 'DAILY',  icon: 'pencil-outline' },
  { id: 'organize-room', title: 'Organizar o quarto',    suggestedRewardMinutes: 15, suggestedRecurrence: 'WEEKLY', icon: 'home-outline' },
  { id: 'wash-dishes',   title: 'Lavar a louça',         suggestedRewardMinutes: 10, suggestedRecurrence: 'DAILY',  icon: 'water-outline' },
];
