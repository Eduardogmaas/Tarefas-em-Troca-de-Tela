import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import { storage } from '../services/storage';
import { registerForPushNotifications } from '../services/notifications';

type Role = 'PARENT' | 'CHILD';

interface User {
  id: string;
  name: string;
  role: Role;
}

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_KEY = 'auth_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    restoreSession();
  }, []);

  async function restoreSession() {
    try {
      const token = await storage.getItem(TOKEN_KEY);
      if (!token) return;

      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      const { data } = await api.get<User>('/auth/me');
      setUser(data);
    } catch {
      await storage.removeItem(TOKEN_KEY);
      delete api.defaults.headers.common.Authorization;
    } finally {
      setIsLoading(false);
    }
  }

  async function login(email: string, password: string) {
    const { data } = await api.post<{ token: string; role: Role; userId: string; name: string }>(
      '/auth/login',
      { email, password }
    );

    await storage.setItem(TOKEN_KEY, data.token);
    api.defaults.headers.common.Authorization = `Bearer ${data.token}`;

    setUser({ id: data.userId, name: data.name, role: data.role });

    // Falha no push (ex: web, Expo Go sem projectId) não pode derrubar o login
    try {
      const pushToken = await registerForPushNotifications();
      if (pushToken) {
        await api.patch('/users/me/push-token', { expoPushToken: pushToken });
      }
    } catch {
      // ignorado de propósito
    }
  }

  async function register(name: string, email: string, password: string) {
    await api.post('/auth/register', { name, email, password });
    await login(email, password);
  }

  async function logout() {
    await storage.removeItem(TOKEN_KEY);
    delete api.defaults.headers.common.Authorization;
    queryClient.clear(); // evita mostrar dados em cache do usuário anterior
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}
