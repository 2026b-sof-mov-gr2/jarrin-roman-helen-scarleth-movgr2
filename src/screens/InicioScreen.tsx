import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Chip, FAB, IconButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Encabezado from '../components/Encabezado';
import AvisoCard from '../components/AvisoCard';
import { colores } from '../constants/colores';
import { RootStackParamList } from '../navigation/types';
import { Estado } from '../constants/datos';
import { useAvisos } from '../context/AvisosContext';

import InterruptorOrigen from '../components/InterruptorOrigen';

type Filtro = 'Todos' | Estado;
const filtros: Filtro[] = ['Todos', 'Perdido', 'Encontrado'];

export default function InicioScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [filtro, setFiltro] = useState<Filtro>('Todos');
  const { avisos } = useAvisos();

  const lista =
    filtro === 'Todos' ? avisos : avisos.filter(a => a.estado === filtro);

  return (
    <View style={styles.pantalla}>
      <Encabezado
        titulo="Objetos Perdidos"
        subtitulo="Hola 👋"
        derecha={
          <IconButton
            icon="magnify"
            iconColor={colores.blanco}
            size={26}
            onPress={() => {}}
          />
        }
      >
        <InterruptorOrigen />
        <View style={styles.chips}>
          {filtros.map(f => {
            const activo = filtro === f;
            return (
              <Chip
                key={f}
                selected={activo}
                showSelectedCheck={false}
                onPress={() => setFiltro(f)}
                style={[styles.chip, activo && styles.chipActivo]}
                textStyle={[styles.textoChip, activo && styles.textoChipActivo]}
              >
                {f === 'Todos' ? 'Todos' : f + 's'}
              </Chip>
            );
          })}
        </View>
      </Encabezado>

      <FlatList
        data={lista}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay avisos en esta base de datos</Text>
        }
        renderItem={({ item }) => (
          <AvisoCard
            aviso={item}
            onPress={() =>
              item.esMio
                ? navigation.navigate('EditarAviso', { id: item.id })
                : navigation.navigate('Detalle', { id: item.id })
            }
          />
        )}
      />

      <FAB
        icon="plus"
        color={colores.blanco}
        style={styles.fab}
        onPress={() => navigation.navigate('NuevoAviso')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  chips: { flexDirection: 'row', gap: 8, marginTop: 16 },
  chip: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  chipActivo: { backgroundColor: colores.blanco, borderColor: colores.blanco },
  textoChip: { color: colores.blanco, fontWeight: '600' },
  textoChipActivo: { color: colores.primario },
  lista: { padding: 16, gap: 14, paddingBottom: 100 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: colores.primario,
    borderRadius: 18,
  },
  vacio: { textAlign: 'center', color: colores.textoSuave, marginTop: 60 },
});
