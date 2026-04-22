import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';

type Props = {
  navigation: { navigate: (tela: string, params?: any) => void };
};

export default function AddFoodScreen({ navigation }: Props) {
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');

  const handleAddFood = () => {
    if (!foodName.trim() || !calories.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    // Navegar de volta para Home com os dados do alimento
    navigation.navigate('Home', {
      food: foodName,
      calories: calories
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Adicionar Alimento</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Form */}
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nome do Alimento</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Maçã, Banana, Arroz..."
            value={foodName}
            onChangeText={setFoodName}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Calorias (kcal)</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 150"
            value={calories}
            onChangeText={setCalories}
            keyboardType="numeric"
            placeholderTextColor="#999"
          />
        </View>

        {/* Sugestões rápidas */}
        <View style={styles.suggestionsSection}>
          <Text style={styles.suggestionsTitle}>Sugestões Rápidas</Text>
          
          <View style={styles.suggestionsGrid}>
            <TouchableOpacity 
              style={styles.suggestionItem}
              onPress={() => {
                setFoodName('Maçã');
                setCalories('52');
              }}
            >
              <Text style={styles.suggestionEmoji}>🍎</Text>
              <Text style={styles.suggestionText}>Maçã</Text>
              <Text style={styles.suggestionCalories}>52 kcal</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.suggestionItem}
              onPress={() => {
                setFoodName('Banana');
                setCalories('89');
              }}
            >
              <Text style={styles.suggestionEmoji}>🍌</Text>
              <Text style={styles.suggestionText}>Banana</Text>
              <Text style={styles.suggestionCalories}>89 kcal</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.suggestionItem}
              onPress={() => {
                setFoodName('Abacate');
                setCalories('160');
              }}
            >
              <Text style={styles.suggestionEmoji}>🥑</Text>
              <Text style={styles.suggestionText}>Abacate</Text>
              <Text style={styles.suggestionCalories}>160 kcal</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.suggestionItem}
              onPress={() => {
                setFoodName('Salada');
                setCalories('25');
              }}
            >
              <Text style={styles.suggestionEmoji}>🥗</Text>
              <Text style={styles.suggestionText}>Salada</Text>
              <Text style={styles.suggestionCalories}>25 kcal</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Botões de ação */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.cameraButton}
            onPress={() => navigation.navigate('Camera')}
          >
            <Text style={styles.cameraIcon}>📸</Text>
            <Text style={styles.cameraButtonText}>Escanear com Câmera</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.addButton}
            onPress={handleAddFood}
          >
            <Text style={styles.addButtonText}>Adicionar Alimento</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: '#333',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  placeholder: {
    width: 40,
  },
  
  // Form
  formContainer: {
    flex: 1,
    padding: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  
  // Sugestões
  suggestionsSection: {
    marginTop: 20,
    marginBottom: 30,
  },
  suggestionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  suggestionItem: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    width: '48%',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  suggestionEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  suggestionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  suggestionCalories: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  
  // Ações
  actionsContainer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
  cameraButton: {
    backgroundColor: '#FF9800',
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  cameraIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  cameraButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
