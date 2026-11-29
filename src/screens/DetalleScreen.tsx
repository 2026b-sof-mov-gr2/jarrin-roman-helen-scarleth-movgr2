import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StatusBar,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Etiqueta from '../components/Etiqueta';
import BotonGradiente from '../components/BotonGradiente';
import { colores } from '../constants/colores';
import { RootStackParamList } from '../navigation/types';
import { useAvisos } from '../context/AvisosContext';

export default function DetalleScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Detalle'>>();
  const insets = useSafeAreaInsets();
  const { obtener } = useAvisos();
  const aviso = obtener(route.params.id);
  if (!aviso) {
    return null;
  }
  const esEncontrado = aviso.estado === 'Encontrado';

  const filas = [
    {
      icono: 'map-marker-outline',
      color: colores.primario,
      etiqueta: esEncontrado ? 'Encontrado en' : 'Perdido en',
      valor: aviso.lugar,
    },
    {
      icono: 'calendar-blank-outline',
      color: colores.fucsia,
      etiqueta: 'Fecha',
      valor: aviso.fecha,
    },
    ...(aviso.ubicacion
      ? [
          {
            icono:
              aviso.ubicacion === 'En la oficina'
                ? 'office-building-outline'
                : 'account-outline',
            color: colores.aviso,
            etiqueta: 'Dónde está ahora',
            valor:
              aviso.ubicacion === 'En la oficina'
                ? 'En la oficina'
                : `Lo tiene ${aviso.publicadoPor}`,
          },
        ]
      : []),
    {
      icono: 'account-circle-outline',
      color: colores.encontrado,
      etiqueta: 'Publicado por',
      valor: aviso.publicadoPor,
    },
  ];

  return (
    <View style={styles.pantalla}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 110 }}
      >
        <View
          style={[
            styles.hero,
            {
              backgroundColor: aviso.colorIcono + '26',
              paddingTop: insets.top,
            },
          ]}
        >
          <Icon name={aviso.icono} size={120} color={aviso.colorIcono} />
        </View>

        <View style={styles.cuerpo}>
          <View style={styles.cabecera}>
            <Text style={styles.titulo}>{aviso.objeto}</Text>
            <Etiqueta estado={aviso.estado} />
          </View>
          <Text style={styles.categoria}>{aviso.categoria}</Text>

          <View style={styles.tarjeta}>
            {filas.map((f, i) => (
              <View
                key={f.etiqueta}
                style={[styles.fila, i > 0 && styles.separador]}
              >
                <View
                  style={[styles.circulo, { backgroundColor: f.color + '22' }]}
                >
                  <Icon name={f.icono} size={20} color={f.color} />
                </View>
                <View>
                  <Text style={styles.etiquetaFila}>{f.etiqueta}</Text>
                  <Text style={styles.valor}>{f.valor}</Text>
                </View>
              </View>
            ))}
          </View>

          {esEncontrado ? (
            <View style={styles.nota}>
              <Icon
                name="shield-lock-outline"
                size={20}
                color={colores.primario}
              />
              <Text style={styles.textoNota}>
                Para reclamarlo tendrás que responder una pregunta de
                verificación.
              </Text>
            </View>
          ) : (
            <View style={styles.senas}>
              <Text style={styles.etiquetaFila}>Señas particulares</Text>
              <Text style={styles.valor}>{aviso.senas}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <Pressable
        onPress={() => navigation.goBack()}
        style={[styles.regreso, { top: insets.top + 10 }]}
        hitSlop={8}
      >
        <Icon name="arrow-left" size={24} color={colores.texto} />
      </Pressable>

      <View style={[styles.pie, { paddingBottom: insets.bottom + 16 }]}>
        <BotonGradiente
          texto={esEncontrado ? 'Es mío' : 'Lo encontré'}
          icono={
            esEncontrado
              ? 'hand-back-right-outline'
              : 'map-marker-check-outline'
          }
          onPress={() =>
            esEncontrado
              ? navigation.navigate('Verificar', { id: aviso.id })
              : navigation.navigate('Reportar', { id: aviso.id })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  hero: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  regreso: {
    position: 'absolute',
    left: 16,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colores.blanco,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  cuerpo: { padding: 20, gap: 12 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    color: colores.texto,
    flexShrink: 1,
  },
  categoria: { color: colores.textoSuave, marginTop: -6 },
  tarjeta: {
    backgroundColor: colores.blanco,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 12,
  },
  separador: { borderTopWidth: 1, borderTopColor: colores.fondo },
  circulo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  etiquetaFila: { fontSize: 12, color: colores.textoSuave },
  valor: { fontSize: 15, fontWeight: '600', color: colores.texto },
  nota: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colores.violetaClaro,
  },
  textoNota: { flex: 1, fontSize: 13, color: colores.primario },
  senas: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#FFF6DB',
    borderWidth: 1.5,
    borderColor: colores.aviso,
    gap: 2,
  },
  pie: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: colores.fondo,
  },
});
