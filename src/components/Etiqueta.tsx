import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colores } from '../constants/colores';
import { Estado } from '../constants/datos';

export default function Etiqueta({ estado }: { estado: Estado }) {
  const color = estado === 'Perdido' ? colores.perdido : colores.encontrado;
  return (
    <View style={[styles.pildora, { backgroundColor: color }]}>
      <Text style={styles.texto}>{estado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pildora: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  texto: { color: colores.blanco, fontSize: 11, fontWeight: '700' },
});
