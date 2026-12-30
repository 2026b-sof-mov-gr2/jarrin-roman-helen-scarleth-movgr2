import React, { useEffect, useState } from 'react';
import {
  AppState,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function registrar(evento: string) {
  console.log(`[JS] ${evento}`);
}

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
  const { width, height } = useWindowDimensions();
  const orientacion = width > height ? 'horizontal' : 'vertical';
  const [count, setCount] = useState(0);

  // Montaje y desmontaje: lo mas parecido a onCreate y onDestroy.
  useEffect(() => {
    registrar('componente montado');
    return () => registrar('componente desmontado');
  }, []);

  // Primer y segundo plano: lo mas parecido a onResume y onPause.
  useEffect(() => {
    const suscripcion = AppState.addEventListener('change', estado => {
      registrar(`AppState: ${estado}`);
    });
    return () => suscripcion.remove();
  }, []);

  // Se ejecuta al inicio y cada vez que cambia la orientacion.
  useEffect(() => {
    registrar(`orientacion: ${orientacion}`);
  }, [orientacion]);

  // Se ejecuta al inicio y cada vez que cambia el contador.
  useEffect(() => {
    registrar(`count = ${count}`);
  }, [count]);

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
