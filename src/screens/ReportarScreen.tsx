import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Checkbox, HelperText, Snackbar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Encabezado from '../components/Encabezado';
import ResumenAviso from '../components/ResumenAviso';
import BotonGradiente from '../components/BotonGradiente';
import { Campo, SelectorUbicacion } from '../components/FormularioAviso';
import { colores } from '../constants/colores';
import { RootStackParamList } from '../navigation/types';
import { Ubicacion } from '../constants/datos';
import { useAvisos } from '../context/AvisosContext';

export default function ReportarScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Reportar'>>();
  const insets = useSafeAreaInsets();
  const { obtener } = useAvisos();
  const aviso = obtener(route.params.id);

  const [coincide, setCoincide] = useState(false);
  const [ubicacion, setUbicacion] = useState<Ubicacion>('En la oficina');
  const [nota, setNota] = useState('');
  const [error, setError] = useState(false);
  const [mensaje, setMensaje] = useState('');

  if (!aviso) {
    return null;
  }

  const enviar = () => {
    if (!coincide) {
      setError(true);
      return;
    }
    setMensaje(`¡Reporte enviado! ${aviso.publicadoPor} recibirá tu aviso`);
    setTimeout(() => navigation.popToTop(), 1800);
  };

  return (
    <View style={styles.pantalla}>
      <Encabezado titulo="Reportar hallazgo" conRegreso />

      <ScrollView
        contentContainerStyle={[
          styles.contenido,
          { paddingBottom: insets.bottom + 30 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <ResumenAviso aviso={aviso} />

        <View style={styles.senas}>
          <Icon name="magnify" size={26} color="#B07A00" />
          <View style={styles.textosSenas}>
            <Text style={styles.tituloSenas}>Señas del dueño</Text>
            <Text style={styles.textoSenas}>{aviso.senas}</Text>
          </View>
        </View>

        <View>
          <Checkbox.Item
            label="Coincide con las señas"
            status={coincide ? 'checked' : 'unchecked'}
            onPress={() => {
              setCoincide(!coincide);
              setError(false);
            }}
            color={colores.primario}
            position="leading"
            labelStyle={styles.textoCheck}
            style={styles.check}
          />
          {error && (
            <HelperText type="error">
              Confirma que el objeto coincide con las señas
            </HelperText>
          )}
        </View>

        <Pressable style={styles.subirFoto}>
          <Icon name="camera-plus-outline" size={32} color={colores.primario} />
          <Text style={styles.textoSubir}>Foto del objeto</Text>
        </Pressable>

        <SelectorUbicacion
          valor={ubicacion}
          onCambiar={setUbicacion}
          textoPropio="La tengo yo"
        />

        <Campo
          label="Mensaje para el dueño (opcional)"
          value={nota}
          onChangeText={setNota}
          multiline
          numberOfLines={3}
        />

        <BotonGradiente texto="Enviar reporte" icono="send" onPress={enviar} />
      </ScrollView>

      <Snackbar
        visible={mensaje !== ''}
        onDismiss={() => setMensaje('')}
        duration={1800}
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
  senas: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    backgroundColor: '#FFF6DB',
    borderWidth: 1.5,
    borderColor: colores.aviso,
  },
  textosSenas: { flex: 1, gap: 2 },
  tituloSenas: { fontSize: 13, fontWeight: '700', color: '#B07A00' },
  textoSenas: { fontSize: 15, color: colores.texto },
  check: {
    backgroundColor: colores.blanco,
    borderRadius: 16,
    paddingVertical: 4,
  },
  textoCheck: { textAlign: 'left', color: colores.texto, fontWeight: '600' },
  subirFoto: {
    height: 120,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colores.primario,
    backgroundColor: colores.violetaClaro,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  textoSubir: { color: colores.primario, fontWeight: '600' },
  snackbar: { backgroundColor: colores.texto, borderRadius: 14 },
});
