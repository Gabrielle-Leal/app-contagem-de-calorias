import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';

type Props = {
  navigation: { navigate: (tela: string) => void };
};

export default function CameraScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Câmera</Text>
      
      <Text style={styles.subtitle}>Aponte a câmera para o alimento</Text>
      
      {/* Área da câmera simulada */}
      <View style={styles.cameraViewport}>
        {/* Background da imagem da salada */}
        <View style={styles.saladBackground}>
          {/* Simulação da imagem da salada */}
          <View style={styles.saladImage}>
            <Text style={styles.saladEmoji}>🥗</Text>
            <Text style={styles.handsEmoji}>🤲</Text>
          </View>
          
          {/* Quadrado de foco pontilhado */}
          <View style={styles.focusFrame}>
            {/* Ícone da câmera no topo */}
            <View style={styles.cameraIconContainer}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>
            
            {/* Texto "Enquadre alimento" no centro */}
            <View style={styles.centerTextContainer}>
              <Text style={styles.centerText}>Enquadre alimento</Text>
            </View>
          </View>
          
          {/* Círculo de captura verde */}
          <View style={styles.captureCircleContainer}>
            <TouchableOpacity style={styles.captureCircle} onPress={handleOpenCamera}>
              <View style={styles.innerCircle} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Botão Abrir Câmera */}
      <TouchableOpacity 
        style={styles.openCameraButton}
        onPress={handleOpenCamera}
      >
        <Text style={styles.openCameraButtonText}>📸 Abrir Câmera</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  leafIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#4CAF50',
    marginBottom: 30,
    textAlign: 'center',
  },
  
  // Viewport da câmera
  cameraViewport: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  
  // Background da salada
  saladBackground: {
    flex: 1,
    backgroundColor: '#E8F5E8',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saladImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saladEmoji: {
    fontSize: 120,
    position: 'absolute',
    top: '30%',
  },
  handsEmoji: {
    fontSize: 80,
    position: 'absolute',
    bottom: '20%',
    opacity: 0.8,
  },
  
  // Quadrado de foco pontilhado
  focusFrame: {
    position: 'absolute',
    width: 250,
    height: 200,
    borderWidth: 3,
    borderColor: '#ffffff',
    borderStyle: 'dashed',
    borderRadius: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  
  // Ícone da câmera no topo do frame
  cameraIconContainer: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  cameraIcon: {
    fontSize: 20,
    color: '#ffffff',
  },
  
  // Texto central
  centerTextContainer: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  centerText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  
  // Círculo de captura verde
  captureCircleContainer: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
  },
  captureCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  innerCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ffffff',
    opacity: 0.3,
  },
  
  // Botão Abrir Câmera
  openCameraButton: {
    backgroundColor: '#FFB74D',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  openCameraButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});