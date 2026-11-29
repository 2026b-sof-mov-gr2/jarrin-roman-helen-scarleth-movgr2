import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Button, Snackbar } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import QRCode from 'react-native-qrcode-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BotonGradiente from '../components/BotonGradiente';
import { colores, degradado } from '../constants/colores';
import { useAvisos } from '../context/AvisosContext';
import { RootStackParamList } from '../navigation/types';

const confeti = [
  { top: 70, left: 30, color: colores.aviso, giro: '20deg' },
  { top: 120, left: 90, color: colores.encontrado, giro: '-30deg' },
  { top: 60, left: 160, color: colores.blanco, giro: '45deg' },
  { top: 140, left: 250, color: colores.perdido, giro: '10deg' },
  { top: 80, left: 300, color: colores.aviso, giro: '-15deg' },
  { top: 190, left: 40, color: colores.blanco, giro: '60deg' },
  { top: 210, left: 330, color: colores.encontrado, giro: '-45deg' },
  { top: 250, left: 120, color: colores.aviso, giro: '30deg' },
  { top: 240, left: 270, color: colores.blanco, giro: '-20deg' },
];

export default function RetiroScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Retiro'>>();
  const insets = useSafeAreaInsets();
  const { obtener } = useAvisos();
  const aviso = obtener(route.params.id);
  const [mensaje, setMensaje] = useState('');

  if (!aviso) {
    return null;
  }

  return (
    <View style={styles.pantalla}>
      <LinearGradient
        colors={degradado}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.cabecera, { paddingTop: insets.top + 14 }]}
      >
        {confeti.map((c, i) => (
          <View
            key={i}
            style={[
              styles.confeti,
              {
                top: c.top,
                left: c.left,
                backgroundColor: c.color,
                transform: [{ rotate: c.giro }],
              },
            ]}
          />
        ))}

        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={12}
          style={styles.regreso}
        >
          <Icon name="arrow-left" size={24} color={colores.blanco} />
          <Text style={styles.textoRegreso}>Retiro</Text>
        </Pressable>

        <View style={styles.check}>
          <Icon name="check-bold" size={52} color={colores.blanco} />
        </View>
        <Text style={styles.titulo}>¡Verificación aprobada!</Text>
        <Text style={styles.subtitulo}>
          Retira tu {aviso.objeto} en la oficina de objetos perdidos
        </Text>
      </LinearGradient>

      <View style={styles.boleto}>
        <Text style={styles.instruccion}>
          Muestra este código en la oficina
        </Text>
        <QRCode value="OBJ-4821" size={150} color={colores.primario} />

        <View style={styles.corte}>
          <View style={[styles.muesca, styles.muescaIzq]} />
          {Array.from({ length: 18 }).map((_, i) => (
            <View key={i} style={styles.guion} />
          ))}
          <View style={[styles.muesca, styles.muescaDer]} />
        </View>

        <Text style={styles.codigo}>OBJ-4821</Text>
        <Text style={styles.validez}>Válido hasta el 28/11/2026</Text>
      </View>

      <View style={[styles.acciones, { paddingBottom: insets.bottom + 12 }]}>
        <BotonGradiente
          texto="Ver ubicación de la oficina"
          icono="map-marker-radius-outline"
          onPress={() =>
            setMensaje('Oficina de objetos perdidos: Bloque B, primer piso')
          }
        />
        <Button
          textColor={colores.primario}
          onPress={() => navigation.popToTop()}
        >
          Volver al inicio
        </Button>
      </View>

      <Snackbar
        visible={mensaje !== ''}
        onDismiss={() => setMensaje('')}
        duration={3000}
        style={styles.snackbar}
      >
        {mensaje}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  cabecera: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 90,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
  },
  confeti: {
    position: 'absolute',
    width: 12,
    height: 6,
    borderRadius: 2,
    opacity: 0.9,
  },
  regreso: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  textoRegreso: { color: colores.blanco, fontSize: 20, fontWeight: '700' },
  check: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colores.encontrado,
    borderWidth: 6,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  titulo: {
    color: colores.blanco,
    fontSize: 24,
    fontWeight: '700',
    marginTop: 16,
  },
  subtitulo: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 6,
  },
  boleto: {
    marginTop: -70,
    marginHorizontal: 24,
    padding: 24,
    borderRadius: 24,
    backgroundColor: colores.blanco,
    alignItems: 'center',
    gap: 14,
    elevation: 8,
  },
  instruccion: { fontSize: 13, color: colores.textoSuave },
  corte: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    marginHorizontal: -24,
    paddingHorizontal: 18,
  },
  muesca: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colores.fondo,
    position: 'absolute',
  },
  muescaIzq: { left: -12 },
  muescaDer: { right: -12 },
  guion: { width: 8, height: 2, backgroundColor: colores.borde },
  codigo: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 4,
    color: colores.texto,
  },
  validez: { fontSize: 12, color: colores.textoSuave, marginTop: -8 },
  acciones: { marginTop: 'auto', paddingHorizontal: 24, gap: 4 },
  snackbar: { backgroundColor: colores.texto, borderRadius: 14 },
});
