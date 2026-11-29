import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { HelperText, Snackbar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Encabezado from '../components/Encabezado';
import ResumenAviso from '../components/ResumenAviso';
import BotonGradiente from '../components/BotonGradiente';
import { Campo } from '../components/FormularioAviso';
import { colores } from '../constants/colores';
import { useAvisos } from '../context/AvisosContext';
import { RootStackParamList } from '../navigation/types';

export default function VerificarScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Verificar'>>();
  const insets = useSafeAreaInsets();
  const { obtener } = useAvisos();
  const aviso = obtener(route.params.id);

  const [respuesta, setRespuesta] = useState('');
  const [error, setError] = useState(false);
  const [mensaje, setMensaje] = useState('');
  if (!aviso) {
    return null;
  }

  const enviar = () => {
    if (!respuesta.trim()) {
      setError(true);
      return;
    }
    setMensaje('¡Respuesta enviada!');
    setTimeout(() => navigation.replace('Retiro', { id: aviso.id }), 1500);
  };

  return (
    <View style={styles.pantalla}>
      <Encabezado titulo="Verificar dueño" conRegreso />

      <ScrollView
        contentContainerStyle={[
          styles.contenido,
          { paddingBottom: insets.bottom + 30 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <ResumenAviso aviso={aviso} />

        <View style={styles.escudo}>
          <Icon name="shield-check" size={52} color={colores.primario} />
        </View>
        <Text style={styles.titulo}>Demuestra que es tuyo</Text>
        <Text style={styles.subtitulo}>
          Responde la pregunta que dejó {aviso.publicadoPor}.
        </Text>

        <View style={styles.pregunta}>
          <Icon name="lock-outline" size={24} color={colores.primario} />
          <Text style={styles.textoPregunta}>{aviso.pregunta}</Text>
        </View>

        <View>
          <Campo
            label="Tu respuesta"
            value={respuesta}
            onChangeText={t => {
              setRespuesta(t);
              setError(false);
            }}
            multiline
            numberOfLines={3}
            error={error}
          />
          {error ? (
            <HelperText type="error">Escribe tu respuesta primero</HelperText>
          ) : (
            <View style={styles.ayuda}>
              <Icon
                name="information-outline"
                size={16}
                color={colores.textoSuave}
              />
              <Text style={styles.textoAyuda}>
                Quien lo encontró revisará tu respuesta
              </Text>
            </View>
          )}
        </View>

        <BotonGradiente
          texto="Enviar respuesta"
          icono="send"
          onPress={enviar}
        />
      </ScrollView>

      <Snackbar
        visible={mensaje !== ''}
        onDismiss={() => setMensaje('')}
        duration={1500}
        style={styles.snackbar}
      >
        {mensaje}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  contenido: { padding: 20, gap: 16 },
  escudo: {
    alignSelf: 'center',
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colores.violetaClaro,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  titulo: {
    fontSize: 20,
    fontWeight: '700',
    color: colores.texto,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: colores.textoSuave,
    textAlign: 'center',
    marginTop: -10,
  },
  pregunta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    backgroundColor: colores.violetaClaro,
    borderWidth: 1.5,
    borderColor: colores.primario + '55',
  },
  textoPregunta: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: colores.texto,
  },
  ayuda: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    marginLeft: 4,
  },
  textoAyuda: { fontSize: 12, color: colores.textoSuave },
  snackbar: { backgroundColor: colores.texto, borderRadius: 14 },
});
