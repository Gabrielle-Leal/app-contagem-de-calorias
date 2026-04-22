import { StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from './theme';

// 🔐 ESTILOS PARA TELAS DE AUTENTICAÇÃO
export const authStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.md
  },
  
  card: {
    backgroundColor: colors.cardBackground,
    padding: spacing.xxl,
    borderRadius: borderRadius.xl,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    width: '100%',
    maxWidth: 380,
    alignItems: 'center'
  },
  
  title: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: 0,
    textAlign: 'center'
  },
  
  subtitle: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.xxl,
    textAlign: 'center'
  },
  
  input: {
    width: '100%',
    height: 56,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: borderRadius.xl,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.inputBackground,
    fontSize: typography.fontSize.md,
    color: colors.textSecondary
  },
  
  button: {
    width: '100%',
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.xl,
    paddingVertical: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.md
  },
  
  buttonText: {
    color: '#ffffff',
    fontWeight: typography.fontWeight.bold,
    fontSize: typography.fontSize.lg,
    textAlign: 'center'
  },
  
  linkText: {
    color: colors.primary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    marginTop: spacing.sm
  }
});

// 🏠 ESTILOS PARA TELA HOME
export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md
  },
  
  header: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    alignItems: 'center'
  },
  
  welcomeText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.accent,
    marginBottom: spacing.sm
  },
  
  caloriesText: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary
  },
  
  foodCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginVertical: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  
  foodName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary
  },
  
  foodCalories: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary
  }
});

// 🍎 ESTILOS PARA ADICIONAR COMIDA
export const addFoodStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md
  },
  
  form: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.lg
  },
  
  label: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
    marginBottom: spacing.sm
  },
  
  input: {
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: typography.fontSize.md,
    backgroundColor: colors.inputBackground,
    marginBottom: spacing.md
  },
  
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    marginTop: spacing.md
  },
  
  addButtonText: {
    color: '#ffffff',
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center'
  }
});