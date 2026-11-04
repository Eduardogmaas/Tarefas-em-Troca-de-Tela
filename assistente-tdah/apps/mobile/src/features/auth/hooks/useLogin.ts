import { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';

export function useLogin() {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(email: string, password: string) {
    setError(null);
    setIsLoading(true);
    try {
      await login(email, password);
    } catch {
      setError('E-mail ou senha inválidos');
    } finally {
      setIsLoading(false);
    }
  }

  return { submit, isLoading, error };
}
