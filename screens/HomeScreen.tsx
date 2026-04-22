import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from "react-native";
import { useSafeAreaInsets, SafeAreaView } from "react-native-safe-area-context";
import TabBar from "../components/TabBar";
import ListScreen from "./ListScreen";
import CameraScreen from "./CameraScreen";
import MealsScreen from "./MealsScreen";
import ProfileScreen from "./ProfileScreen";
import { useAuth } from "../context/AuthContext";

type Props = {
  navigation: { navigate: (tela: string) => void };
  route: { params: any };
};

// Componente da tela principal (dashboard)
const MainDashboard = ({ navigation, food, calories }: { 
  navigation: any; 
  food?: string; 
  calories?: string; 
}) => {
  return (
    <View style={styles.content}>
      <Text style={styles.greeting}>Dashboard Simplificado</Text>
    </View>
  );
};

export default function HomeScreen({ navigation, route }: Props) {
  const [activeTab, setActiveTab] = useState("home");
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();
  
  // Simula estatísticas do usuário
  const todayCalories = 850;
  const goalCalories = 2000;
  const progressPercent = Math.round((todayCalories / goalCalories) * 100);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.contentContainer}>
              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.leafIcon}>🌱</Text>
                <Text style={styles.greeting}>Olá, {user?.email?.split('@')[0] || 'Usuário'}!</Text>
                <Text style={styles.motto}>Sua jornada saudável começa aqui</Text>
              </View>

              {/* Estatísticas do dia */}
              <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                  <Text style={styles.statIcon}>🔥</Text>
                  <Text style={styles.statNumber}>{todayCalories}</Text>
                  <Text style={styles.statLabel}>Calorias</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statIcon}>🍽️</Text>
                  <Text style={styles.statNumber}>5</Text>
                  <Text style={styles.statLabel}>Refeições</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statIcon}>💧</Text>
                  <Text style={styles.statNumber}>1.5L</Text>
                  <Text style={styles.statLabel}>Água</Text>
                </View>
              </View>

              {/* Barra de progresso */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <Text style={styles.progressText}>
                    {progressPercent}% da meta diária
                  </Text>
                  <Text style={styles.progressGoal}>{goalCalories} kcal</Text>
                </View>
              </View>

              {/* Botão principal de adicionar */}
              <TouchableOpacity 
                style={styles.mainAddButton}
                onPress={() => setActiveTab("adicionar")}
              >
                <Text style={styles.mainAddIcon}>➕</Text>
                <Text style={styles.mainAddText}>Registrar Alimento</Text>
              </TouchableOpacity>

              {/* Sugestões rápidas */}
              <View style={styles.suggestionsSection}>
                <Text style={styles.suggestionsTitle}>Sugestões para Você</Text>
                <View style={styles.suggestionsContainer}>
                  <TouchableOpacity style={styles.suggestionCard}>
                    <View style={styles.suggestionImage}>
                      <Text style={styles.suggestionEmoji}>🥗</Text>
                    </View>
                    <Text style={styles.suggestionName}>Salada</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.suggestionCard}>
                    <View style={styles.suggestionImage}>
                      <Text style={styles.suggestionEmoji}>🍎</Text>
                    </View>
                    <Text style={styles.suggestionName}>Frutas</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.suggestionCard}>
                    <View style={styles.suggestionImage}>
                      <Text style={styles.suggestionEmoji}>🥤</Text>
                    </View>
                    <Text style={styles.suggestionName}>Smoothie</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
        );
      case "lista":
        return <ListScreen navigation={navigation} route={route} />;
      case "camera":
        return <CameraScreen navigation={navigation} route={route} />;
      case "refeicoes":
        return <MealsScreen navigation={navigation} route={route} />;
      case "perfil":
        return <ProfileScreen navigation={navigation} route={route} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
      <View style={styles.container}>
        {renderContent()}
        
        {/* Tab Bar */}
        <View style={[styles.tabBar, { paddingBottom: insets.bottom }]}>
          <TouchableOpacity
            style={[styles.tabItem, activeTab === "home" && styles.activeTabItem]}
            onPress={() => setActiveTab("home")}
          >
            <Text style={styles.tabEmoji}>🏠</Text>
            <Text style={[styles.tabLabel, activeTab === "home" && styles.activeTabLabel]}>
              Início
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabItem, activeTab === "lista" && styles.activeTabItem]}
            onPress={() => setActiveTab("lista")}
          >
            <Text style={styles.tabEmoji}>📋</Text>
            <Text style={[styles.tabLabel, activeTab === "lista" && styles.activeTabLabel]}>
              Lista
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabItem, styles.centerTabItem]}
            onPress={() => setActiveTab("adicionar")}
          >
            <Text style={styles.centerTabEmoji}>➕</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabItem, activeTab === "refeicoes" && styles.activeTabItem]}
            onPress={() => setActiveTab("refeicoes")}
          >
            <Text style={styles.tabEmoji}>🍽️</Text>
            <Text style={[styles.tabLabel, activeTab === "refeicoes" && styles.activeTabLabel]}>
              Refeições
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabItem, activeTab === "perfil" && styles.activeTabItem]}
            onPress={() => setActiveTab("perfil")}
          >
            <Text style={styles.tabEmoji}>👤</Text>
            <Text style={[styles.tabLabel, activeTab === "perfil" && styles.activeTabLabel]}>
              Perfil
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  
  // Header section
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  leafIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 5,
  },
  motto: {
    fontSize: 16,
    color: "#4CAF50",
    fontWeight: "500",
  },
  
  // Cards de estatísticas
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  
  // Barra de progresso
  progressContainer: {
    marginBottom: 25,
  },
  progressBar: {
    backgroundColor: '#C8E6C9',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '500',
  },
  progressGoal: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  
  // Botão principal
  mainAddButton: {
    backgroundColor: '#FF9800',
    borderRadius: 25,
    paddingVertical: 18,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  mainAddIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  mainAddText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  
  // Seção de sugestões
  suggestionsSection: {
    marginBottom: 20,
  },
  suggestionsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  suggestionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  suggestionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  suggestionImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  suggestionEmoji: {
    fontSize: 40,
  },
  suggestionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
    textAlign: 'center',
  },
  
  // Food info (para quando adicionar alimentos)
  foodInfo: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#A5D6A7",
  },
  lastFood: {
    fontSize: 16,
    color: "#2E7D32",
    textAlign: "center",
  },
  
  // Textos principais (mantidos para compatibilidade)
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  welcome: {
    fontSize: 20,
    color: "#2E7D32",
    marginBottom: 10,
    fontWeight: "700",
    textAlign: "center",
  },
  calories: {
    fontSize: 18,
    color: "#388E3C",
    marginBottom: 20,
    textAlign: "center",
  },
  
  // Tab Bar
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  centerTabItem: {
    backgroundColor: '#4CAF50',
    borderRadius: 25,
    marginHorizontal: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  activeTabItem: {
    backgroundColor: '#E8F5E8',
    borderRadius: 15,
  },
  tabEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  centerTabEmoji: {
    fontSize: 28,
    color: '#ffffff',
  },
  tabLabel: {
    fontSize: 10,
    color: '#666',
    fontWeight: '500',
  },
  activeTabLabel: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  centerTabLabel: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  
  // Outros estilos mantidos para compatibilidade
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 5,
  },
  quickAddButton: {
    backgroundColor: "#FF9800",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 15,
  },
  quickAddText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  actionCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
  },
  addButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  cameraContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  cameraPlaceholder: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
    width: '100%',
  },
  cameraEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  cameraText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  cameraSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  cameraButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    alignItems: 'center',
  },
  cameraButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  mealsContainer: {
    marginTop: 20,
  },
  mealCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  mealTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  mealCalories: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  profileContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  profileEmoji: {
    fontSize: 40,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 25,
  },
  profileStats: {
    width: '100%',
    marginBottom: 30,
  },
  profileStatItem: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileStatLabel: {
    fontSize: 14,
    color: '#666',
  },
  profileStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  editProfileButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 15,
    marginBottom: 15,
  },
  editProfileText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  logoutButton: {
    backgroundColor: "#FF5722",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 15,
  },
  logoutButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    width: '80%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#4CAF50',
  },
  modalText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 25,
    textAlign: 'center',
  },
  modalButton: {
    backgroundColor: '#FF9800',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
