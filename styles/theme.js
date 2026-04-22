import { StyleSheet } from 'react-native';

// 🎨 CORES DO TEMA
export const colors = {
  // Cores principais
  primary: '#4CAF50',      // Verde principal
  secondary: '#FF9800',    // Laranja (botões)
  accent: '#2E7D32',       // Verde escuro (títulos)
  
  // Cores de fundo
  background: '#f0f0f0',   // Fundo principal
  cardBackground: '#ffffff', // Fundo dos cards
  inputBackground: '#fafafa', // Fundo dos inputs
  
  // Cores de texto
  textPrimary: '#333333',   // Texto principal
  textSecondary: '#666666', // Texto secundário
  textPlaceholder: '#999999', // Placeholder
  
  // Cores de borda
  border: '#e0e0e0',       // Borda padrão
  borderLight: '#f0f0f0',  // Borda clara
  
  // Estados
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3'
};

// 📏 DIMENSÕES E ESPAÇAMENTOS
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 50
};

// 📝 TIPOGRAFIA
export const typography = {
  // Tamanhos de fonte
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 42
  },
  
  // Pesos de fonte
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700'
  }
};

// 🧩 COMPONENTES COMUNS
export const commonStyles = StyleSheet.create({
  // Containers
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md
  },
  
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8
  },
  
  // Inputs
  input: {
    height: 56,
    backgroundColor: colors.inputBackground,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.lg,
    fontSize: typography.fontSize.md,
    color: colors.textPrimary
  },
  
  // Botões
  buttonPrimary: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.xl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl
  },
  
  buttonSecondary: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.xl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl
  },
  
  buttonText: {
    color: '#ffffff',
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center'
  },
  
  // Textos
  title: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    textAlign: 'center'
  },
  
  subtitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.medium,
    color: colors.textSecondary,
    textAlign: 'center'
  },
  
  text: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary
  },
  
  textCenter: {
    textAlign: 'center'
  },
  
  // Flexbox helpers
  flexCenter: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  
  flexRow: {
    flexDirection: 'row'
  },
  
  flexBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
});

// 🍎 ESTILOS ESPECÍFICOS PARA FRUTAS
export const fruitStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl
  },
  
  fruitIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.sm
  },
  
  fruitEmoji: {
    fontSize: 40
  },
  
  orange: {
    backgroundColor: '#FFF3E0'
  },
  
  lemon: {
    backgroundColor: '#FFFDE7'
  },
  
  apple: {
    backgroundColor: '#FFEBEE'
  }
});