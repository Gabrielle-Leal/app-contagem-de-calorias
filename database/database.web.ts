export const initDatabase = async () => {
  console.log('⚠️ Rodando na web - SQLite desabilitado');
  return null;
};

export const db = null;

export const validateLogin = async (email: string, password: string) => {
  const mockUsers = [
    { id: 1, name: 'João Silva', email: 'joao@email.com', password: '123456' },
    { id: 2, name: 'Maria Santos', email: 'maria@email.com', password: '654321' },
    { id: 3, name: 'Pedro Costa', email: 'pedro@email.com', password: 'senha123' },
  ];
  
  const user = mockUsers.find(u => u.email === email && u.password === password);
  
  if (user) {
    console.log('✅ Login bem-sucedido (web):', user);
    return { success: true, user };
  } else {
    console.log('❌ Credenciais inválidas (web)');
    return { success: false, user: null };
  }
};

export const addUser = async (name: string, email: string, password: string) => {
  console.log('✅ Usuário criado (web mock)');
  return { success: true, userId: Date.now() };
};

export const getUserFoods = async (userId: number) => {
  console.log('📊 Web: retornando dados mockados');
  return [];
};

export const addFood = async (userId: number, name: string, calories: number, date: string) => {
  console.log('✅ Alimento adicionado (web mock)');
  return { success: true, foodId: Date.now() };
};