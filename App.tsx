import React, { useState } from 'react';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <Contador />
    </SafeAreaProvider>
  );
}

function Contador() {
  const insets = useSafeAreaInsets();
  const [count, setCount] = useState(0);

  const incrementar = () => {
    setCount(valorAnterior => valorAnterior + 1);
  };

  return (
    <View
      style={[
        styles.pantalla,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <Text style={styles.titulo}>Contador</Text>
      <Text style={styles.numero}>{count}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={incrementar}
        style={({ pressed }) => [
          styles.boton,
          pressed && styles.botonPresionado,
        ]}
      >
        <Text style={styles.textoBoton}>+1</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3EFDF',
  },
  titulo: {
    fontSize: 22,
    color: '#003366',
  },
  numero: {
    fontSize: 96,
    fontWeight: 'bold',
    color: '#004F86',
  },
  boton: {
    marginTop: 16,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 12,
    backgroundColor: '#004F86',
  },
  botonPresionado: {
    opacity: 0.7,
  },
  textoBoton: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default App;
