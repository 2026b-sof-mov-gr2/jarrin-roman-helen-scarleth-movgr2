import React, { ReactNode } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colores, degradado } from '../constants/colores';

interface Props {
  titulo: string;
  subtitulo?: string;
  conRegreso?: boolean;
  derecha?: ReactNode;
  children?: ReactNode;
}

export default function Encabezado({
  titulo,
  subtitulo,
  conRegreso,
  derecha,
  children,
}: Props) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={degradado}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.contenedor, { paddingTop: insets.top + 14 }]}
    >
      <View style={styles.fila}>
        {conRegreso && (
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={12}
            style={styles.regreso}
          >
            <Icon name="arrow-left" size={24} color={colores.blanco} />
          </Pressable>
        )}
        <View style={styles.textos}>
          {subtitulo && <Text style={styles.subtitulo}>{subtitulo}</Text>}
          <Text style={styles.titulo}>{titulo}</Text>
        </View>
        {derecha}
      </View>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  fila: { flexDirection: 'row', alignItems: 'center' },
  regreso: { marginRight: 12 },
  textos: { flex: 1 },
  subtitulo: { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginBottom: 2 },
  titulo: { color: colores.blanco, fontSize: 24, fontWeight: '700' },
});
