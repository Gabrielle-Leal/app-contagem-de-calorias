import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import AddFoodScreen from "./screens/AddFoodScreen";
import RegisterScreen from './screens/RegisterScreen';
import { FoodProvider } from './context/FoodContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { initDatabase } from './database/database'; // NOVA LINHA
import { SafeAreaProvider } from 'react-native-safe-area-context';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState('Login');
  const [routeParams, setRouteParams] = useState({});
  const { isLoggedIn, isLoading } = useAuth();
  const [dbReady, setDbReady] = useState(false); // NOVO ESTADO

  // Inicializar banco ao carregar app
  useEffect(() => {
    const setupDatabase = async () => {
      try {
        await initDatabase();
        setDbReady(true);
        console.log('✅ Banco pronto para uso!');
      } catch (error) {
        console.error('❌ Erro ao configurar banco:', error);
      }
    };

    setupDatabase();
  }, []);

  // Função para navegar entre telas
  const navegarPara = (tela: string, params = {}) => {
    console.log(`🧭 Navegando para: ${tela}`, params);
    setCurrentScreen(tela);
    setRouteParams(params);
  };

  // Objeto de navegação simplificado
  const navigation = {
    navigate: navegarPara
  };

  // Objeto route simplificado
  const route = {
    params: routeParams
  };

  // Tela de loading (banco + auth)
  if (isLoading || !dbReady) {
  return (
    <View style={styles.loadingContainer}>
      <Text style={styles.loadingText}>
        {isLoading ? 'Carregando autenticação...' : 'Iniciando aplicação...'}
      </Text>
    </View>
  );
}

  // Se não estiver logado, mostrar apenas Login/Register
  if (!isLoggedIn && currentScreen !== 'Register') {
    return <LoginScreen navigation={navigation} />;
  }

  // Renderiza a tela atual
  const renderScreen = () => {
    switch (currentScreen) {
      case 'Login':
        return <LoginScreen navigation={navigation} />;
      case 'Register':
        return <RegisterScreen navigation={navigation} />;
      case 'Home':
        return <HomeScreen navigation={navigation} route={route} />;
      case 'AddFood':
        return <AddFoodScreen navigation={navigation} />;
      default:
        return <HomeScreen navigation={navigation} route={route} />;
    }
  };

  return renderScreen();
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <FoodProvider>
          <AppContent />
        </FoodProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
});
