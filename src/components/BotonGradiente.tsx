import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colores, degradado } from '../constants/colores';

interface Props {
  texto: string;
  icono?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export default function BotonGradiente({
  texto,
  icono,
  onPress,
  style,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.envoltura,
        style,
        pressed && styles.presionado,
      ]}
    >
      <LinearGradient
        colors={degradado}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.boton}
      >
        {icono && <Icon name={icono} size={20} color={colores.blanco} />}
        <Text style={styles.texto}>{texto}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  envoltura: { borderRadius: 16, overflow: 'hidden' },
  presionado: { opacity: 0.85 },
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  texto: { color: colores.blanco, fontSize: 16, fontWeight: '700' },
});
