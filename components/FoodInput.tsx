import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

type FoodInputProps = {
  food: string;
  setFood: (value: string) => void;
  calories: string;
  setCalories: (value: string) => void;
};

export default function FoodInput({ food, setFood, calories, setCalories }: FoodInputProps) {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Nome do alimento"
        value={food}
        onChangeText={setFood}
      />
      <TextInput
        style={styles.input}
        placeholder="Calorias"
        value={calories}
        onChangeText={setCalories}
        keyboardType="numeric"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    alignItems: 'center',
  },
  input: {
    width: 200,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginVertical: 10,
    paddingHorizontal: 8,
  },
});