import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  navigation: { navigate: (tela: string) => void };
};

export default function ListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista</Text>
      
      <Text style={styles.subtitle}>
        Mantenha o controle da sua alimentação.
      </Text>
      
      {/* Botão Escanear - Laranja */}
      <TouchableOpacity 
        style={styles.scanButton}
        onPress={() => console.log('Abrir câmera')}
      >
        <Text style={styles.scanButtonText}>📸 Escanear Novo Alimento</Text>
      </TouchableOpacity>

      {/* Botão Adicionar Manualmente - Verde */}
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => navigation.navigate('addFood')}
      >
        <Text style={styles.addButtonText}>+ Adicionar Manualmente</Text>
      </TouchableOpacity>

      {/* Estado vazio com ilustração do abacate */}
      <View style={styles.emptyState}>
        {/* Vegetais flutuantes ao redor */}
        <View style={styles.floatingVeggies}>
          <Text style={[styles.floatingVeggie, styles.veggie1]}>🥕</Text>
          <Text style={[styles.floatingVeggie, styles.veggie2]}>�</Text>
          <Text style={[styles.floatingVeggie, styles.veggie3]}>🥬</Text>
          <Text style={[styles.floatingVeggie, styles.veggie4]}>🥒</Text>
          <Text style={[styles.floatingVeggie, styles.veggie5]}>🌶️</Text>
          <Text style={[styles.floatingVeggie, styles.veggie6]}>🧄</Text>
          <Text style={[styles.floatingVeggie, styles.veggie7]}>🥦</Text>
          <Text style={[styles.floatingVeggie, styles.veggie8]}>🍌</Text>
        </View>

        {/* Abacate principal */}
        <View style={styles.avocadoContainer}>
          <Text style={styles.avocadoEmoji}>🥑</Text>
          {/* Bowl de salada dentro do abacate */}
          <View style={styles.saladBowl}>
            <Text style={styles.saladEmoji}>🥗</Text>
          </View>
        </View>
        
        <Text style={styles.emptyTitle}>Sua lista está vazia!</Text>
        <Text style={styles.emptySubtext}>
          Adicione alimentos escaneado códigos-barra ou{'\n'}
          manusanele para corphenar.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 40,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  leafIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#4CAF50',
    marginBottom: 40,
    textAlign: 'center',
    lineHeight: 22,
  },
  
  // Botões
  scanButton: {
    backgroundColor: '#FFB74D',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  scanButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 60,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  
  // Estado vazio
  emptyState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    position: 'relative',
  },
  
  // Vegetais flutuantes
  floatingVeggies: {
    position: 'absolute',
    width: 300,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingVeggie: {
    position: 'absolute',
    fontSize: 20,
  },
  // Posições dos vegetais ao redor do abacate
  veggie1: { // Cenoura - esquerda superior
    top: 20,
    left: 20,
    transform: [{ rotate: '-15deg' }],
  },
  veggie2: { // Tomate - direita superior
    top: 30,
    right: 30,
  },
  veggie3: { // Alface - esquerda
    left: 10,
    top: 80,
  },
  veggie4: { // Pepino - direita
    right: 15,
    top: 90,
  },
  veggie5: { // Pimenta - esquerda inferior
    left: 25,
    bottom: 40,
  },
  veggie6: { // Alho - direita inferior
    right: 40,
    bottom: 50,
  },
  veggie7: { // Brócolis - centro superior
    top: 10,
    left: 130,
  },
  veggie8: { // Banana - centro inferior
    bottom: 20,
    left: 140,
  },
  
  // Abacate principal
  avocadoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avocadoEmoji: {
    fontSize: 120,
    marginBottom: 20,
  },
  saladBowl: {
    position: 'absolute',
    top: 35,
    right: 10,
  },
  saladEmoji: {
    fontSize: 40,
  },
  
  // Textos finais
  emptyTitle: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
});