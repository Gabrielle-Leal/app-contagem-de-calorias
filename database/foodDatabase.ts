export const foodDatabase = [
  // Frutas
  { name: 'Maçã', calories: 52, category: 'Frutas', portion: '100g' },
  { name: 'Banana', calories: 89, category: 'Frutas', portion: '100g' },
  { name: 'Laranja', calories: 47, category: 'Frutas', portion: '100g' },
  { name: 'Uva', calories: 69, category: 'Frutas', portion: '100g' },
  { name: 'Morango', calories: 32, category: 'Frutas', portion: '100g' },
  
  // Carboidratos
  { name: 'Arroz branco', calories: 130, category: 'Carboidratos', portion: '100g' },
  { name: 'Pão francês', calories: 300, category: 'Carboidratos', portion: '100g' },
  { name: 'Macarrão', calories: 220, category: 'Carboidratos', portion: '100g' },
  { name: 'Batata', calories: 77, category: 'Carboidratos', portion: '100g' },
  { name: 'Aveia', calories: 389, category: 'Carboidratos', portion: '100g' },
  
  // Proteínas
  { name: 'Frango grelhado', calories: 165, category: 'Proteínas', portion: '100g' },
  { name: 'Carne bovina', calories: 250, category: 'Proteínas', portion: '100g' },
  { name: 'Peixe', calories: 206, category: 'Proteínas', portion: '100g' },
  { name: 'Ovo', calories: 155, category: 'Proteínas', portion: '100g' },
  { name: 'Feijão', calories: 127, category: 'Proteínas', portion: '100g' },
  
  // Vegetais
  { name: 'Brócolis', calories: 34, category: 'Vegetais', portion: '100g' },
  { name: 'Cenoura', calories: 41, category: 'Vegetais', portion: '100g' },
  { name: 'Tomate', calories: 18, category: 'Vegetais', portion: '100g' },
  { name: 'Alface', calories: 15, category: 'Vegetais', portion: '100g' },
  { name: 'Cebola', calories: 40, category: 'Vegetais', portion: '100g' },
  
  // Laticínios
  { name: 'Leite integral', calories: 61, category: 'Laticínios', portion: '100ml' },
  { name: 'Iogurte natural', calories: 61, category: 'Laticínios', portion: '100g' },
  { name: 'Queijo mussarela', calories: 280, category: 'Laticínios', portion: '100g' },
  
  // Lanches
  { name: 'Chocolate', calories: 546, category: 'Doces', portion: '100g' },
  { name: 'Biscoito', calories: 435, category: 'Doces', portion: '100g' },
  { name: 'Refrigerante', calories: 42, category: 'Bebidas', portion: '100ml' },
];

// Função para buscar alimentos
export const searchFoods = (query: string) => {
  return foodDatabase.filter(food => 
    food.name.toLowerCase().includes(query.toLowerCase())
  );
};

// Função para buscar por categoria
export const getFoodsByCategory = (category: string) => {
  return foodDatabase.filter(food => food.category === category);
};

// Função para obter todas as categorias
export const getCategories = () => {
  return [...new Set(foodDatabase.map(food => food.category))];
};