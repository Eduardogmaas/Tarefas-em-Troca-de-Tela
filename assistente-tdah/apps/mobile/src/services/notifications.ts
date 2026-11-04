import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// Push notifications só existem no celular. No navegador retorna null.
export async function registerForPushNotifications(): Promise<string | null> {
  if (Platform.OS === 'web') return null;

  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return null;

  const token = (await Notifications.getExpoPushTokenAsync()).data;
  return token;
}
