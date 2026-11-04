import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChildActivitiesScreen } from '../features/activities/screens/ChildActivitiesScreen';
import { ChildStackParamList } from './types';

const Stack = createNativeStackNavigator<ChildStackParamList>();

export function ChildNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ChildActivities" component={ChildActivitiesScreen} />
    </Stack.Navigator>
  );
}
