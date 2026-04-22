import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

type Props = {
  navigation: { navigate: (tela: string) => void };
};

export default function MealsScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Refeições</Text>

      {/* Card de Calorias */}
      <View style={styles.caloriesCard}>
        <Text style={styles.caloriesNumber}>0</Text>
        <Text style={styles.caloriesLabel}>kcal</Text>
        <Text style={styles.caloriesMeta}>Meta: 2000 kcal</Text>
      </View>

      {/* Lista de Refeições */}
      <ScrollView style={styles.mealsContainer}>
        {/* Café da Manhã */}
        <View style={styles.mealCard}>
          <View style={styles.mealHeader}>
            <Text style={styles.mealIcon}>☀️</Text>
            <View style={styles.mealInfo}>
              <Text style={styles.mealTitle}>Café da Manhã</Text>
              <Text style={styles.mealSubtitle}>Nenhum alimento adicionado</Text>
            </View>
            <Text style={styles.mealCalories}>0 kcal</Text>
          </View>
        </View>

        {/* Almoço */}
        <View style={styles.mealCard}>
          <View style={styles.mealHeader}>
            <Text style={styles.mealIcon}>☀️</Text>
            <View style={styles.mealInfo}>
              <Text style={styles.mealTitle}>Almoço</Text>
              <Text style={styles.mealSubtitle}>Nenhum alimento adicionado</Text>
            </View>
            <Text style={styles.mealCalories}>0 kcal</Text>
          </View>
        </View>

        {/* Jantar */}
        <View style={styles.mealCard}>
          <View style={styles.mealHeader}>
            <Text style={styles.mealIcon}>🌙</Text>
            <View style={styles.mealInfo}>
              <Text style={styles.mealTitle}>Jantar</Text>
              <Text style={styles.mealSubtitle}>Nenhum alimento adicionado</Text>
            </View>
            <Text style={styles.mealCalories}>0 kcal</Text>
          </View>
        </View>
      </ScrollView>

      {/* Botão de Adicionar */}
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => navigation.navigate('AddFood')}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E8',
    paddingTop: 50,
  },
  
  // Header
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  headerIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  
  // Card de Calorias
  caloriesCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  caloriesNumber: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#FF9800',
    lineHeight: 80,
  },
  caloriesLabel: {
    fontSize: 24,
    color: '#FF9800',
    fontWeight: '600',
    marginTop: -10,
  },
  caloriesMeta: {
    fontSize: 16,
    color: '#999',
    marginTop: 10,
  },
  
  // Lista de Refeições
  mealsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  mealCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    marginBottom: 15,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mealIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  mealInfo: {
    flex: 1,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  mealSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  mealCalories: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  
  // Botão de Adicionar
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  addButtonText: {
    fontSize: 30,
    color: '#ffffff',
    fontWeight: 'bold',
    lineHeight: 30,
  },
});