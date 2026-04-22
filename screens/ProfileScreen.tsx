import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useAuth } from '../context/AuthContext';

type Props = {
  navigation: { navigate: (tela: string) => void };
  route?: any;
};

export default function ProfileScreen({ navigation }: Props) {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigation.navigate('Login');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Avatar e Nome */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Image 
            source={require('../assets/default-avatar.png')}
            style={styles.avatarImage}
          />
        </View>
        <Text style={styles.userName}>João Silva</Text>
        <Text style={styles.userEmail}>{user?.email || 'joao@email.com'}</Text>
      </View>

      {/* Estatísticas */}
      <View style={styles.statsSection}>
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionIcon}>📊</Text>
          <Text style={styles.sectionTitle}>Minhas Estatísticas</Text>
        </View>
        
        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Meta Diária</Text>
            <Text style={styles.statValue}>2000 kcal</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Peso Atual</Text>
            <Text style={styles.statValue}>-- kg</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Altura</Text>
            <Text style={styles.statValue}>-- cm</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Meta</Text>
            <Text style={styles.statValueGreen}>Manter peso</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Dias no app</Text>
            <Text style={styles.statValueGreen}>1 dia</Text>
          </View>
        </View>
      </View>

      {/* Configurações */}
      <View style={styles.settingsSection}>
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionIcon}>⚙️</Text>
          <Text style={styles.sectionTitle}>Configurações</Text>
        </View>
        
        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingEmoji}>✏️</Text>
          <Text style={styles.settingText}>Editar Perfil</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingEmoji}>🎯</Text>
          <Text style={styles.settingText}>Configurar Metas</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingEmoji}>📈</Text>
          <Text style={styles.settingText}>Histórico Completo</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingEmoji}>🔔</Text>
          <Text style={styles.settingText}>Notificações</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingButton}>
          <Text style={styles.settingEmoji}>❓</Text>
          <Text style={styles.settingText}>Ajuda e Suporte</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Botão de Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>📱 Sair do App</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#ffffff',
    padding: 30,
    borderRadius: 20,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#D4E8D4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarEmoji: {
    fontSize: 60,
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  userName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 8,
  },
  userEmail: {
    fontSize: 15,
    color: '#888',
  },
  statsSection: {
    marginBottom: 20,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionIcon: {
    fontSize: 22,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
  statsCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 20,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
  },
  statValueGreen: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
  },
  settingsSection: {
    marginBottom: 20,
  },
  settingButton: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  settingEmoji: {
    fontSize: 24,
    marginRight: 15,
  },
  settingText: {
    flex: 1,
    fontSize: 17,
    color: '#2C2C2C',
    fontWeight: '500',
  },
  settingArrow: {
    fontSize: 28,
    color: '#CCC',
    fontWeight: '300',
  },
  logoutButton: {
    backgroundColor: '#FF6B35',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  logoutText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
