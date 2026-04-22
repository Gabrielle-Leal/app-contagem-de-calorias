import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type TabBarProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export default function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <View style={styles.tabBar}>
      <TouchableOpacity style={styles.tabItem} onPress={() => onTabChange('home')}>
        <Text style={styles.tabEmoji}>🏠</Text>
        <Text style={styles.tabLabel}>Home</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.tabItem} onPress={() => onTabChange('list')}>
        <Text style={styles.tabEmoji}>📋</Text>
        <Text style={styles.tabLabel}>Lista</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.tabItem} onPress={() => onTabChange('camera')}>
        <Text style={styles.tabEmoji}>📸</Text>
        <Text style={styles.tabLabel}>Câmera</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.tabItem} onPress={() => onTabChange('meals')}>
        <Text style={styles.tabEmoji}>🍽️</Text>
        <Text style={styles.tabLabel}>Refeições</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.tabItem} onPress={() => onTabChange('profile')}>
        <Text style={styles.tabEmoji}>👤</Text>
        <Text style={styles.tabLabel}>Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabEmoji: {
    fontSize: 20,
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 10,
    color: '#666',
  },
});
