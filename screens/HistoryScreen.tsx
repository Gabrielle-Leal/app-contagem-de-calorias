import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useFoodContext } from '../context/FoodContext';

export default function HistoryScreen({ navigation }: any) {
  const { foods, removeFood } = useFoodContext();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico de Alimentos</Text>
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.foodItem}>
            <Text style={styles.foodName}>{item.name}</Text>
            <Text style={styles.foodCalories}>{item.calories} kcal</Text>
            <TouchableOpacity onPress={() => removeFood(item.id)}>
              <Text style={styles.removeButton}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  foodItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 15, 
    backgroundColor: '#f9f9f9', 
    marginBottom: 10, 
    borderRadius: 10 
  },
  foodName: { fontSize: 16, fontWeight: '500' },
  foodCalories: { fontSize: 16, color: '#4CAF50' },
  removeButton: { fontSize: 18 },
});