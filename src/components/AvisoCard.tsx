import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Etiqueta from './Etiqueta';
import { colores } from '../constants/colores';
import { Aviso } from '../constants/datos';

interface Props {
  aviso: Aviso;
  onPress?: () => void;
  onLongPress?: () => void;
  mostrarNotificacion?: boolean;
  onNotificacionPress?: () => void;
}

export default function AvisoCard({
  aviso,
  onPress,
  onLongPress,
  mostrarNotificacion,
  onNotificacionPress,
}: Props) {
  const textoUbicacion =
    aviso.ubicacion === 'En la oficina'
      ? 'En la oficina'
      : aviso.esMio
      ? 'Lo tengo yo'
      : 'Lo tiene quien lo encontró';

  return (
    <Card
      style={styles.tarjeta}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={400}
    >
      <View style={styles.fila}>
        <View
          style={[styles.foto, { backgroundColor: aviso.colorIcono + '22' }]}
        >
          <Icon name={aviso.icono} size={36} color={aviso.colorIcono} />
        </View>

        <View style={styles.info}>
          <View style={styles.cabecera}>
            <Text style={styles.objeto} numberOfLines={2}>
              {aviso.objeto}
            </Text>
            <Etiqueta estado={aviso.estado} />
          </View>

          <View style={styles.dato}>
            <Icon
              name="map-marker-outline"
              size={15}
              color={colores.textoSuave}
            />
            <Text style={styles.textoDato}>{aviso.lugar}</Text>
          </View>

          {aviso.ubicacion && (
            <View style={styles.dato}>
              <Icon
                name={
                  aviso.ubicacion === 'En la oficina'
                    ? 'office-building-outline'
                    : 'account-outline'
                }
                size={15}
                color={colores.textoSuave}
              />
              <Text style={styles.textoDato}>{textoUbicacion}</Text>
            </View>
          )}

          <Text style={styles.fecha}>{aviso.fecha}</Text>
        </View>
      </View>

      {mostrarNotificacion && aviso.notificacion && (
        <Pressable onPress={onNotificacionPress} style={styles.notificacion}>
          <Icon
            name={
              aviso.notificacion.includes('solicitud')
                ? 'bell-ring-outline'
                : 'star-outline'
            }
            size={16}
            color="#7A5A00"
          />
          <Text style={styles.textoNotificacion}>{aviso.notificacion}</Text>
          <Icon
            name="chevron-right"
            size={18}
            color="#7A5A00"
            style={styles.flecha}
          />
        </Pressable>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.blanco,
    borderRadius: 20,
    overflow: 'hidden',
  },
  fila: { flexDirection: 'row', padding: 14, gap: 14 },
  foto: {
    width: 76,
    height: 76,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1, gap: 4 },
  cabecera: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  objeto: { flex: 1, fontSize: 16, fontWeight: '700', color: colores.texto },
  dato: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  textoDato: { fontSize: 13, color: colores.textoSuave },
  fecha: { fontSize: 12, color: colores.textoSuave, opacity: 0.8 },
  notificacion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colores.aviso,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  textoNotificacion: { fontSize: 13, fontWeight: '700', color: '#7A5A00' },
  flecha: { marginLeft: 'auto' },
});
