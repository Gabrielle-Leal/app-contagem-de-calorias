import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Feather as Icon } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { validateLogin } from '../database/database';

type Props = {
  navigation: {
    navigate: (tela: string, params?: any) => void
  }
};

// Componente para os ícones das frutas
const FruitIcon = ({ emoji, style }: { emoji: string; style?: any }) => (
  <View style={[styles.fruitIcon, style]}>
    <Text style={styles.fruitEmoji}>{emoji}</Text>
  </View>
);

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // NOVO ESTADO
  const { login } = useAuth(); // Adicione esta linha

  const handleLogin = async () => {
    setIsLoading(true);

    // Validação simples
    if (!email.trim() || !password.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      setIsLoading(false);
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Erro', 'Por favor, digite um email válido');
      setIsLoading(false);
      return;
    }

    // Use apenas o login do contexto!
    const success = await login(email, password);

    if (success) {
      // O contexto já seta o usuário e o AppContent já vai mostrar a Home!
      navigation.navigate('Home'); // params opcionais, pois AppContent já pega do contexto
    } else {
      Alert.alert('Erro', 'Email ou senha incorretos');
    }

    setIsLoading(false);
  };

  const handleCreateAccount = () => {
    console.log("📝 Criar conta clicado!");
    navigation.navigate('Register');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={40}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingVertical: 60 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          {/* Ícones das frutas */}
          <View style={styles.fruitsContainer}>
            <FruitIcon emoji="🍊" style={styles.orangeIcon} />
            <FruitIcon emoji="🍋" style={styles.lemonIcon} />
            <FruitIcon emoji="🍎" style={styles.appleIcon} />
          </View>

          {/* Título */}
          <Text style={styles.title}>Meu App</Text>
          <Text style={styles.subtitle}>Saudável</Text>

          {/* Campos de entrada */}
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#999"
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Senha"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor="#999"
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Icon
                name={showPassword ? 'eye' : 'eye-off'}
                size={22}
                color="#666"
              />
            </TouchableOpacity>
          </View>

          {/* Botão de entrar */}
          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Text>
          </TouchableOpacity>

          {/* Link para criar conta */}
          <TouchableOpacity
            style={styles.registerLink}
            onPress={handleCreateAccount}
          >
            <Text style={styles.registerLinkText}>
              Não tem uma conta? <Text style={styles.registerLinkHighlight}>Cadastre-se</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 40,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
  },
  fruitsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
  },
  fruitIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  fruitEmoji: {
    fontSize: 40,
  },
  orangeIcon: {
    backgroundColor: '#FFF3E0',
  },
  lemonIcon: {
    backgroundColor: '#FFFDE7',
  },
  appleIcon: {
    backgroundColor: '#FFEBEE',
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 0,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 40,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 56,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    borderRadius: 28,
    marginBottom: 20,
    paddingHorizontal: 24,
    backgroundColor: '#fafafa',
    fontSize: 16,
    color: '#666',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
    backgroundColor: '#fafafa',
    borderColor: '#e0e0e0',
    borderWidth: 1,
    borderRadius: 28,
    paddingHorizontal: 8,
  },
  passwordInput: {
    flex: 1,
    height: 56,
    fontSize: 16,
    color: '#666',
    paddingHorizontal: 16,
    backgroundColor: 'transparent',
    borderRadius: 28,
  },
  eyeButton: {
    padding: 10,
  },
  eyeIcon: {
    fontSize: 22,
  },
  button: {
    width: '100%',
    backgroundColor: '#FF9800',
    borderRadius: 28,
    paddingVertical: 16,
    marginTop: 20,
    marginBottom: 20,
  },
  buttonDisabled: {
    backgroundColor: '#FFB74D',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  registerLink: {
    marginTop: 20,
  },
  registerLinkText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  registerLinkHighlight: {
    color: '#2E7D32',
    fontWeight: 'bold',
  },
});