import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { TabsParamList } from './types';
import { colores } from '../constants/colores';
import InicioScreen from '../screens/InicioScreen';
import MisAvisosScreen from '../screens/MisAvisosScreen';
import PerfilScreen from '../screens/PerfilScreen';

const Tab = createBottomTabNavigator<TabsParamList>();

const iconos: Record<keyof TabsParamList, string> = {
  Inicio: 'home-variant-outline',
  MisAvisos: 'format-list-bulleted',
  Perfil: 'account-outline',
};

export default function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colores.primario,
        tabBarInactiveTintColor: colores.textoSuave,
        tabBarStyle: {
          backgroundColor: colores.blanco,
          borderTopWidth: 0,
          elevation: 12,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => (
          <Icon name={iconos[route.name]} color={color} size={size} />
        ),
      })}
    >
      <Tab.Screen name="Inicio" component={InicioScreen} />
      <Tab.Screen
        name="MisAvisos"
        component={MisAvisosScreen}
        options={{ title: 'Mis avisos' }}
      />
      <Tab.Screen name="Perfil" component={PerfilScreen} />
    </Tab.Navigator>
  );
}
