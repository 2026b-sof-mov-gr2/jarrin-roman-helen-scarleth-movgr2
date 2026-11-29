import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import AppNavigator from './src/navigation/AppNavigator';
import { colores } from './src/constants/colores';
import { AvisosProvider } from './src/context/AvisosContext';

const tema = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colores.primario,
    secondary: colores.fucsia,
    background: colores.fondo,
    surface: colores.blanco,
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={tema}>
        <AvisosProvider>
          <NavigationContainer>
            <StatusBar barStyle="light-content" />
            <AppNavigator />
          </NavigationContainer>
        </AvisosProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
