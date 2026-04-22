// import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';
let db: any = null;
// let db: SQLite.SQLiteDatabase | null = null;

// Inicializar banco de dados
export const initDatabase = async () => {
  // Na web, pular SQLite
  if (Platform.OS === 'web') {
    console.log('⚠️ Rodando na web - SQLite desabilitado');
    return;
  }

  try {
     const SQLite = require('expo-sqlite');
    
    // Abre o banco de dados de forma assíncrona
    db = await SQLite.openDatabaseAsync('meuapp.db');

    // Criar tabelas
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS foods (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        name TEXT NOT NULL,
        calories INTEGER NOT NULL,
        date TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
      );
    `);

    // Inserir dados de teste
    await db.execAsync(`
      INSERT OR IGNORE INTO users (id, name, email, password) VALUES 
       (1, 'João Silva', 'joao@email.com', '123456'),
       (2, 'Maria Santos', 'maria@email.com', '654321'),
       (3, 'Pedro Costa', 'pedro@email.com', 'senha123');
    `);

    console.log('✅ Banco de dados inicializado!');
  } catch (error) {
    console.error('Erro ao criar banco:', error);
  }
};

// Validar login
export const validateLogin = async (email: string, password: string) => {
  // Na web, usar dados mockados
  if (Platform.OS === 'web') {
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
  }
try {
    const SQLite = require('expo-sqlite');
    if (!db) db = await SQLite.openDatabaseAsync('meuapp.db');

    const user = await db.getFirstAsync(
      'SELECT id, name, email FROM users WHERE email = ? AND password = ?',
      [email, password]
    );

    if (user) {
      console.log('✅ Login bem-sucedido:', user);
      return { success: true, user };
    } else {
      console.log('❌ Credenciais inválidas');
      return { success: false, user: null };
    }
  } catch (error) {
    console.error('Erro no login:', error);
    return { success: false, error };
  }
  // try {
  //   if (!db) db = await SQLite.openDatabaseAsync('meuapp.db');

  //   const user = await db.getFirstAsync<{ id: number; name: string; email: string }>(
  //     'SELECT id, name, email FROM users WHERE email = ? AND password = ?',
  //     [email, password]
  //   );

  //   if (user) {
  //     console.log('✅ Login bem-sucedido:', user);
  //     return { success: true, user };
  //   } else {
  //     console.log('❌ Credenciais inválidas');
  //     return { success: false, user: null };
  //   }
  // } catch (error) {
  //   console.error('Erro no login:', error);
  //   return { success: false, error };
  // }
};
// Adicionar novo usuário
export const addUser = async (name: string, email: string, password: string) => {
  // Na web, simular sucesso
  if (Platform.OS === 'web') {
    console.log('✅ Usuário criado (web mock)');
    return { success: true, userId: Date.now() };
  }

  try {
    const SQLite = require('expo-sqlite');
    if (!db) db = await SQLite.openDatabaseAsync('meuapp.db');

    const result = await db.runAsync(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password]
    );

    console.log('✅ Usuário criado com ID:', result.lastInsertRowId);
    return { success: true, userId: result.lastInsertRowId };
  } catch (error: any) {
    if (error.message?.includes('UNIQUE constraint failed')) {
      console.log('❌ Email já existe');
      return { success: false, message: 'Email já está em uso' };
    } else {
      console.error('Erro ao criar usuário:', error);
      return { success: false, error };
    }
  }
};

// Buscar alimentos do usuário
export const getUserFoods = async (userId: number) => {
  // Na web, retornar array vazio
  if (Platform.OS === 'web') {
    console.log('📊 Web: retornando dados mockados');
    return [];
  }

  try {
    const SQLite = require('expo-sqlite');
    if (!db) db = await SQLite.openDatabaseAsync('meuapp.db');

    const foods = await db.getAllAsync(
      'SELECT * FROM foods WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    console.log(`📊 Encontrados ${foods.length} alimentos para usuário ${userId}`);
    return foods;
  } catch (error) {
    console.error('Erro ao buscar alimentos:', error);
    return [];
  }
};

// Adicionar alimento
export const addFood = async (userId: number, name: string, calories: number, date: string) => {
  // Na web, simular sucesso
  if (Platform.OS === 'web') {
    console.log('✅ Alimento adicionado (web mock)');
    return { success: true, foodId: Date.now() };
  }

  try {
    const SQLite = require('expo-sqlite');
    if (!db) db = await SQLite.openDatabaseAsync('meuapp.db');

    const result = await db.runAsync(
      'INSERT INTO foods (user_id, name, calories, date) VALUES (?, ?, ?, ?)',
      [userId, name, calories, date]
    );

    console.log('✅ Alimento adicionado com ID:', result.lastInsertRowId);
    return { success: true, foodId: result.lastInsertRowId };
  } catch (error) {
    console.error('Erro ao adicionar alimento:', error);
    return { success: false, error };
  }
};
// Adicionar novo usuário
// export const addUser = async (name: string, email: string, password: string) => {
//   // Na web, simular sucesso
//   if (Platform.OS === 'web') {
//     console.log('✅ Usuário criado (web mock)');
//     return { success: true, userId: Date.now() };
//   }

//   try {
//     if (!db) db = await SQLite.openDatabaseAsync('meuapp.db');

//     const result = await db.runAsync(
//       'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
//       [name, email, password]
//     );

//     console.log('✅ Usuário criado com ID:', result.lastInsertRowId);
//     return { success: true, userId: result.lastInsertRowId };
//   } catch (error: any) {
//     if (error.message?.includes('UNIQUE constraint failed')) {
//       console.log('❌ Email já existe');
//       return { success: false, message: 'Email já está em uso' };
//     } else {
//       console.error('Erro ao criar usuário:', error);
//       return { success: false, error };
//     }
//   }
// };

// // Buscar alimentos do usuário
// export const getUserFoods = async (userId: number) => {
//   // Na web, retornar array vazio
//   if (Platform.OS === 'web') {
//     console.log('📊 Web: retornando dados mockados');
//     return [];
//   }

//   try {
//     if (!db) db = await SQLite.openDatabaseAsync('meuapp.db');

//     const foods = await db.getAllAsync<any>(
//       'SELECT * FROM foods WHERE user_id = ? ORDER BY created_at DESC',
//       [userId]
//     );

//     console.log(`📊 Encontrados ${foods.length} alimentos para usuário ${userId}`);
//     return foods;
//   } catch (error) {
//     console.error('Erro ao buscar alimentos:', error);
//     return [];
//   }
// };

// // Adicionar alimento
// export const addFood = async (userId: number, name: string, calories: number, date: string) => {
//   // Na web, simular sucesso
//   if (Platform.OS === 'web') {
//     console.log('✅ Alimento adicionado (web mock)');
//     return { success: true, foodId: Date.now() };
//   }

//   try {
//     if (!db) db = await SQLite.openDatabaseAsync('meuapp.db');

//     const result = await db.runAsync(
//       'INSERT INTO foods (user_id, name, calories, date) VALUES (?, ?, ?, ?)',
//       [userId, name, calories, date]
//     );

//     console.log('✅ Alimento adicionado com ID:', result.lastInsertRowId);
//     return { success: true, foodId: result.lastInsertRowId };
//   } catch (error) {
//     console.error('Erro ao adicionar alimento:', error);
//     return { success: false, error };
//   }
// };