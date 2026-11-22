import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Etiqueta from './Etiqueta';
import { colores } from '../constants/colores';
import { Aviso } from '../constants/datos';

export default function ResumenAviso({ aviso }: { aviso: Aviso }) {
  return (
    <View style={styles.tarjeta}>
      <View style={[styles.foto, { backgroundColor: aviso.colorIcono + '22' }]}>
        <Icon name={aviso.icono} size={30} color={aviso.colorIcono} />
      </View>
      <View style={styles.info}>
        <Text style={styles.objeto}>{aviso.objeto}</Text>
        <View style={styles.dato}>
          <Icon
            name="map-marker-outline"
            size={14}
            color={colores.textoSuave}
          />
          <Text style={styles.lugar}>{aviso.lugar}</Text>
        </View>
      </View>
      <Etiqueta estado={aviso.estado} />
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 18,
    backgroundColor: colores.blanco,
    elevation: 2,
  },
  foto: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1, gap: 2 },
  objeto: { fontSize: 15, fontWeight: '700', color: colores.texto },
  dato: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  lugar: { fontSize: 13, color: colores.textoSuave },
});
