import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { validateLogin } from '../database/database';

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar dados do usuário ao iniciar o app
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem('currentUser');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Erro ao carregar dados do usuário:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUser = async (userData: User) => {
    try {
      await AsyncStorage.setItem('currentUser', JSON.stringify(userData));
      setUser(userData);
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
    }
  };

  const saveUserToDatabase = async (userData: User, password: string) => {
    try {
      // Buscar usuários existentes
      const existingUsers = await AsyncStorage.getItem('users');
      const users = existingUsers ? JSON.parse(existingUsers) : [];
      
      // Adicionar novo usuário com senha
      const userWithPassword = { ...userData, password };
      users.push(userWithPassword);
      
      // Salvar de volta
      await AsyncStorage.setItem('users', JSON.stringify(users));
    } catch (error) {
      console.error('Erro ao salvar no banco de usuários:', error);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const result = await validateLogin(email, password);
      if (result.success && result.user) {
        // Converta o id para string aqui:
        const user: User = {
          ...result.user,
          id: String(result.user.id),
        };
        setUser(user);
        await AsyncStorage.setItem('currentUser', JSON.stringify(user));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Erro no login:', error);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      // Verificar se usuário já existe
      const savedUsers = await AsyncStorage.getItem('users');
      const users = savedUsers ? JSON.parse(savedUsers) : [];
      
      const existingUser = users.find((u: any) => u.email === email);
      if (existingUser) {
        return false; // Usuário já existe
      }

      // Criar novo usuário
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
      };

      // Salvar no banco de usuários
      await saveUserToDatabase(newUser, password);
      
      // Fazer login automático
      await saveUser(newUser);
      
      return true;
    } catch (error) {
      console.error('Erro no registro:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('currentUser');
      setUser(null);
    } catch (error) {
      console.error('Erro no logout:', error);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn: !!user,
      isLoading,
      login,
      register,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};