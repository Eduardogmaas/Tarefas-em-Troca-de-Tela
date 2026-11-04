import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChildrenListScreen } from '../features/children/screens/ChildrenListScreen';
import { AddChildScreen } from '../features/children/screens/AddChildScreen';
import { ActivitiesListScreen } from '../features/activities/screens/ActivitiesListScreen';
import { ActivityFormScreen } from '../features/activities/screens/ActivityFormScreen';
import { ApprovalQueueScreen } from '../features/completions/screens/ApprovalQueueScreen';
import { ScreenTimeBalanceScreen } from '../features/rewards/screens/ScreenTimeBalanceScreen';
import { LogoutButton } from '../components/LogoutButton';
import { ParentStackParamList } from './types';

const Stack = createNativeStackNavigator<ParentStackParamList>();

export function ParentNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerRight: () => <LogoutButton /> }}>
      <Stack.Screen name="ChildrenList" component={ChildrenListScreen} options={{ title: 'Seus filhos' }} />
      <Stack.Screen name="AddChild" component={AddChildScreen} options={{ title: 'Adicionar filho' }} />
      <Stack.Screen name="ActivitiesList" component={ActivitiesListScreen} options={{ title: 'Atividades' }} />
      <Stack.Screen name="ActivityForm" component={ActivityFormScreen} options={{ title: 'Nova atividade' }} />
      <Stack.Screen name="ApprovalQueue" component={ApprovalQueueScreen} options={{ title: 'Aprovações' }} />
      <Stack.Screen name="ScreenTimeBalance" component={ScreenTimeBalanceScreen} options={{ title: 'Saldo' }} />
    </Stack.Navigator>
  );
}
