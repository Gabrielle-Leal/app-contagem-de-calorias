import React, { createContext, useContext, useState, ReactNode } from 'react';

type Food = {
  id: string;
  name: string;
  calories: number;
  date: string;
};

type FoodContextType = {
  foods: Food[];
  addFood: (name: string, calories: number) => void;
  removeFood: (id: string) => void;
  getTotalCalories: () => number;
  getTodayCalories: () => number;
};

const FoodContext = createContext<FoodContextType | undefined>(undefined);

export const FoodProvider = ({ children }: { children: ReactNode }) => {
  const [foods, setFoods] = useState<Food[]>([]);

  const addFood = (name: string, calories: number) => {
    const newFood: Food = {
      id: Date.now().toString(),
      name,
      calories,
      date: new Date().toISOString().split('T')[0],
    };
    setFoods(prev => [...prev, newFood]);
  };

  const removeFood = (id: string) => {
    setFoods(prev => prev.filter(food => food.id !== id));
  };

  const getTotalCalories = () => {
    return foods.reduce((total, food) => total + food.calories, 0);
  };

  const getTodayCalories = () => {
    const today = new Date().toISOString().split('T')[0];
    return foods
      .filter(food => food.date === today)
      .reduce((total, food) => total + food.calories, 0);
  };

  return (
    <FoodContext.Provider value={{
      foods,
      addFood,
      removeFood,
      getTotalCalories,
      getTodayCalories,
    }}>
      {children}
    </FoodContext.Provider>
  );
};

export const useFoodContext = () => {
  const context = useContext(FoodContext);
  if (!context) {
    throw new Error('useFoodContext deve ser usado dentro de FoodProvider');
  }
  return context;
};