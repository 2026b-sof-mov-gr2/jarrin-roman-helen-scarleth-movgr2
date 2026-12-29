import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { colores } from '../constants/colores';
import TabsNavigator from './TabsNavigator';
import DetalleScreen from '../screens/DetalleScreen';
import VerificarScreen from '../screens/VerificarScreen';
import RetiroScreen from '../screens/RetiroScreen';
import NuevoAvisoScreen from '../screens/NuevoAvisoScreen';
import EditarAvisoScreen from '../screens/EditarAvisoScreen';
import ReportarScreen from '../screens/ReportarScreen';
import ApiScreen from '../screens/ApiScreen';
import SecretosScreen from '../screens/SecretosScreen';
import IntentsScreen from '../screens/IntentsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colores.fondo },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Tabs" component={TabsNavigator} />
      <Stack.Screen name="Detalle" component={DetalleScreen} />
      <Stack.Screen name="Verificar" component={VerificarScreen} />
      <Stack.Screen name="Retiro" component={RetiroScreen} />
      <Stack.Screen name="NuevoAviso" component={NuevoAvisoScreen} />
      <Stack.Screen name="EditarAviso" component={EditarAvisoScreen} />
      <Stack.Screen name="Reportar" component={ReportarScreen} />
      <Stack.Screen name="Api" component={ApiScreen} />
      <Stack.Screen name="Secretos" component={SecretosScreen} />
      <Stack.Screen name="Intents" component={IntentsScreen} />
    </Stack.Navigator>
  );
}
