import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ActivityIndicator, Switch } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAvisos } from '../context/AvisosContext';
import { colores } from '../constants/colores';

export const COLOR_SQL = '#0F766E';
export const COLOR_NOSQL = '#D9480F';

export default function InterruptorOrigen() {
  const { origen, cambiarOrigen, cargando } = useAvisos();
  const esNoSql = origen === 'nosql';
  const color = esNoSql ? COLOR_NOSQL : COLOR_SQL;

  return (
    <View style={styles.fila}>
      <View style={styles.indicador}>
        <Icon
          name={esNoSql ? 'code-json' : 'table-large'}
          size={16}
          color={color}
        />
        <Text style={[styles.textoIndicador, { color }]}>
          {esNoSql ? 'NoSQL · MMKV' : 'SQL · SQLite'}
        </Text>
        {cargando && <ActivityIndicator size={12} color={color} />}
      </View>

      <View style={styles.interruptor}>
        <Text style={[styles.lado, !esNoSql && styles.ladoActivo]}>SQL</Text>
        <Switch
          value={esNoSql}
          onValueChange={v => cambiarOrigen(v ? 'nosql' : 'sql')}
          color={COLOR_NOSQL}
          disabled={cargando}
        />
        <Text style={[styles.lado, esNoSql && styles.ladoActivo]}>NoSQL</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  indicador: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colores.blanco,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  textoIndicador: { fontSize: 12, fontWeight: '800' },
  interruptor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  lado: { color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: '700' },
  ladoActivo: { color: colores.blanco },
});
