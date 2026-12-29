import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Avatar, List, Switch } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores, degradado } from '../constants/colores';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

const estadisticas = [
  { numero: '2', texto: 'Avisos activos', color: colores.primario },
  { numero: '3', texto: 'Objetos devueltos', color: colores.encontrado },
  { numero: '1', texto: 'Recuperados', color: colores.fucsia },
];

export default function PerfilScreen() {
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [notificaciones, setNotificaciones] = useState(true);

  return (
    <ScrollView
      style={styles.pantalla}
      contentContainerStyle={styles.contenido}
    >
      <LinearGradient
        colors={degradado}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.cabecera, { paddingTop: insets.top + 24 }]}
      >
        <Avatar.Text
          size={84}
          label="HJ"
          color={colores.primario}
          style={styles.avatar}
          labelStyle={styles.iniciales}
        />
        <Text style={styles.nombre}>Helen Jarrín</Text>
        <Text style={styles.carrera}>Estudiante · Campus principal</Text>
      </LinearGradient>

      <View style={styles.estadisticas}>
        {estadisticas.map(e => (
          <View key={e.texto} style={styles.caja}>
            <Text style={[styles.numero, { color: e.color }]}>{e.numero}</Text>
            <Text style={styles.etiqueta}>{e.texto}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.tituloGrupo}>Herramientas del taller</Text>
      <View style={styles.seccion}>
        <List.Item
          title="Prueba de API"
          description="GET y PUT a JSONPlaceholder"
          left={p => (
            <List.Icon
              {...p}
              icon="cloud-sync-outline"
              color={colores.primario}
            />
          )}
          right={p => <List.Icon {...p} icon="chevron-right" />}
          onPress={() => navigation.navigate('Api')}
        />

        <List.Item
          title="Secretos y configuración"
          description="SharedPreferences · DataStore · Encrypted"
          left={p => (
            <List.Icon
              {...p}
              icon="shield-key-outline"
              color={colores.fucsia}
            />
          )}
          right={p => <List.Icon {...p} icon="chevron-right" />}
          onPress={() => navigation.navigate('Secretos')}
        />

        <List.Item
          title="Intents nativos"
          description="Marcador · Cámara · Compartir"
          left={p => (
            <List.Icon
              {...p}
              icon="swap-horizontal-circle-outline"
              color="#D9480F"
            />
          )}
          right={p => <List.Icon {...p} icon="chevron-right" />}
          onPress={() => navigation.navigate('Intents')}
        />
      </View>

      <View style={styles.seccion}>
        <List.Item
          title="Notificaciones"
          description="Avísame si alguien encuentra mi objeto"
          left={p => (
            <List.Icon {...p} icon="bell-outline" color={colores.primario} />
          )}
          right={() => (
            <Switch
              value={notificaciones}
              onValueChange={setNotificaciones}
              color={colores.primario}
            />
          )}
        />
        <List.Item
          title="Oficina de objetos perdidos"
          description="Bloque B, primer piso · 8:00 a 17:00"
          left={p => (
            <List.Icon
              {...p}
              icon="office-building-outline"
              color={colores.aviso}
            />
          )}
        />
        <List.Item
          title="Ayuda"
          description="¿Cómo funciona la verificación?"
          left={p => (
            <List.Icon
              {...p}
              icon="help-circle-outline"
              color={colores.encontrado}
            />
          )}
          right={p => <List.Icon {...p} icon="chevron-right" />}
        />
        <List.Item
          title="Cerrar sesión"
          titleStyle={styles.salir}
          left={p => <List.Icon {...p} icon="logout" color={colores.perdido} />}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  contenido: { paddingBottom: 30 },
  cabecera: {
    alignItems: 'center',
    paddingBottom: 60,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  avatar: { backgroundColor: colores.blanco },
  iniciales: { fontWeight: '700' },
  nombre: {
    color: colores.blanco,
    fontSize: 22,
    fontWeight: '700',
    marginTop: 12,
  },
  carrera: { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 2 },
  estadisticas: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 20,
    marginTop: -36,
  },
  caja: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: colores.blanco,
    elevation: 4,
  },
  numero: { fontSize: 24, fontWeight: '800' },
  etiqueta: {
    fontSize: 11,
    color: colores.textoSuave,
    textAlign: 'center',
    marginTop: 2,
  },
  seccion: {
    margin: 20,
    borderRadius: 20,
    backgroundColor: colores.blanco,
    paddingVertical: 6,
  },
  salir: { color: colores.perdido },
  tituloGrupo: {
    marginHorizontal: 24,
    marginTop: 20,
    marginBottom: -8,
    fontSize: 13,
    fontWeight: '700',
    color: colores.textoSuave,
  },
});
