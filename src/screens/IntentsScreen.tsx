import React, { ReactNode, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Linking,
  Keyboard,
  Image,
  StyleSheet,
} from 'react-native';
import {
  Button,
  HelperText,
  SegmentedButtons,
  Snackbar,
  TextInput,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useRoute } from '@react-navigation/native';
import Encabezado from '../components/Encabezado';
import { Campo } from '../components/FormularioAviso';
import { colores } from '../constants/colores';
import { RootStackParamList } from '../navigation/types';

import { launchCamera } from 'react-native-image-picker';
import { useCompartido } from '../context/CompartidoContext';

type Pestana = 'salientes' | 'entrantes';

const COLOR_SALIENTE = '#0F766E';
const COLOR_ENTRANTE = '#D9480F';

function Panel({
  numero,
  titulo,
  mecanismo,
  icono,
  color,
  children,
}: {
  numero: string;
  titulo: string;
  mecanismo: string;
  icono: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.panel}>
      <View style={styles.cabeceraPanel}>
        <View style={[styles.iconoPanel, { backgroundColor: color + '1A' }]}>
          <Icon name={icono} size={22} color={color} />
        </View>
        <View style={styles.textosPanel}>
          <Text style={styles.tituloPanel}>
            {numero} · {titulo}
          </Text>
          <Text style={[styles.mecanismo, { color }]}>{mecanismo}</Text>
        </View>
      </View>
      {children}
    </View>
  );
}

export default function IntentsScreen() {
  const insets = useSafeAreaInsets();
  const route = useRoute<RouteProp<RootStackParamList, 'Intents'>>();

  const [pestana, setPestana] = useState<Pestana>(
    route.params?.pestana ?? 'salientes',
  );
  const [telefono, setTelefono] = useState('');
  const [errorTelefono, setErrorTelefono] = useState('');
  const [foto, setFoto] = useState<{
    base64: string;
    tipo: string;
    ancho: number;
    alto: number;
    pesoKb: number;
  } | null>(null);
  const [esperandoCamara, setEsperandoCamara] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const { recibido, limpiar } = useCompartido();

  /* Si llega un dato con la pantalla ya abierta, cambia a la pestaña Entrantes */
  useEffect(() => {
    if (route.params?.pestana) {
      setPestana(route.params.pestana);
    }
  }, [route.params]);

  /* ---------- Panel 1: Llamador misterioso (ACTION_DIAL) ---------- */
  const iniciarDial = async () => {
    Keyboard.dismiss();
    if (telefono.length < 7) {
      setErrorTelefono('Ingresa un número de al menos 7 dígitos');
      return;
    }
    try {
      await Linking.openURL(`tel:${telefono}`);
    } catch {
      setMensaje('No hay una app de teléfono para abrir el marcador');
    }
  };

  /* ---------- Panel 2: Foto express (ACTION_IMAGE_CAPTURE + Activity Result) ---------- */
  const tomarFoto = async () => {
    setEsperandoCamara(true);
    try {
      // La app se pausa aquí hasta que la cámara nativa devuelva el resultado
      const resultado = await launchCamera({
        mediaType: 'photo',
        maxWidth: 480,
        maxHeight: 480,
        quality: 0.7,
        includeBase64: true,
        saveToPhotos: false,
      });

      if (resultado.didCancel) {
        setMensaje('Captura cancelada: la cámara devolvió RESULT_CANCELED');
        return;
      }
      if (resultado.errorCode) {
        setMensaje(
          resultado.errorCode === 'camera_unavailable'
            ? 'Este dispositivo no tiene cámara disponible'
            : resultado.errorCode === 'permission'
            ? 'Falta el permiso de cámara'
            : `Error de la cámara: ${
                resultado.errorMessage ?? resultado.errorCode
              }`,
        );
        return;
      }

      const imagen = resultado.assets?.[0];
      if (!imagen?.base64) {
        setMensaje('La cámara no devolvió una imagen');
        return;
      }

      setFoto({
        base64: imagen.base64,
        tipo: imagen.type ?? 'image/jpeg',
        ancho: imagen.width ?? 0,
        alto: imagen.height ?? 0,
        pesoKb: Math.round((imagen.fileSize ?? 0) / 1024),
      });
      setMensaje('Foto recibida: RESULT_OK');
    } catch {
      setMensaje('No se pudo abrir la cámara');
    } finally {
      setEsperandoCamara(false);
    }
  };

  return (
    <View style={styles.pantalla}>
      <Encabezado
        titulo="Intents nativos"
        subtitulo="Comunicación entre apps"
        conRegreso
      >
        <SegmentedButtons
          value={pestana}
          onValueChange={v => setPestana(v as Pestana)}
          style={styles.pestanas}
          buttons={[
            {
              value: 'salientes',
              label: 'Salientes',
              icon: 'send-outline',
              checkedColor: COLOR_SALIENTE,
              uncheckedColor: colores.blanco,
              style:
                pestana === 'salientes'
                  ? styles.pestanaActiva
                  : styles.pestanaInactiva,
            },
            {
              value: 'entrantes',
              label: 'Entrantes',
              icon: 'inbox-arrow-down-outline',
              checkedColor: COLOR_ENTRANTE,
              uncheckedColor: colores.blanco,
              style:
                pestana === 'entrantes'
                  ? styles.pestanaActiva
                  : styles.pestanaInactiva,
            },
          ]}
        />
      </Encabezado>

      <ScrollView
        contentContainerStyle={[
          styles.contenido,
          { paddingBottom: insets.bottom + 30 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {pestana === 'salientes' ? (
          <>
            {/* Panel 1 */}
            <Panel
              numero="1"
              titulo="Llamador misterioso"
              mecanismo="Intent.ACTION_DIAL · tel:"
              icono="phone-outgoing-outline"
              color={COLOR_SALIENTE}
            >
              <Campo
                label="Teléfono"
                value={telefono}
                onChangeText={t => {
                  setTelefono(t.replace(/[^0-9]/g, ''));
                  setErrorTelefono('');
                }}
                keyboardType="phone-pad"
                maxLength={15}
                error={errorTelefono !== ''}
                left={<TextInput.Icon icon="phone-outline" />}
              />
              {errorTelefono !== '' && (
                <HelperText type="error" style={styles.error}>
                  {errorTelefono}
                </HelperText>
              )}
              <Button
                mode="contained"
                icon="phone-dial-outline"
                onPress={iniciarDial}
                buttonColor={COLOR_SALIENTE}
                style={styles.boton}
                contentStyle={styles.contenidoBoton}
              >
                Iniciar dial
              </Button>
              <Text style={styles.ayuda}>
                Abre el marcador nativo con el número ya digitado. La llamada
                solo se hace si presionas el botón verde del teléfono.
              </Text>
            </Panel>

            {/* Panel 2 */}
            <Panel
              numero="2"
              titulo="Foto express"
              mecanismo="MediaStore.ACTION_IMAGE_CAPTURE"
              icono="camera-outline"
              color={COLOR_ENTRANTE}
            >
              <View style={styles.filaFoto}>
                <View
                  style={[styles.miniatura, foto && styles.miniaturaConFoto]}
                >
                  {foto ? (
                    <Image
                      source={{
                        uri: `data:${foto.tipo};base64,${foto.base64}`,
                      }}
                      style={styles.imagenMiniatura}
                    />
                  ) : (
                    <>
                      <Icon
                        name="image-outline"
                        size={34}
                        color={colores.textoSuave}
                      />
                      <Text style={styles.textoMiniatura}>Miniatura</Text>
                    </>
                  )}
                </View>
                <View style={styles.accionesFoto}>
                  <Button
                    mode="contained"
                    icon="camera"
                    onPress={tomarFoto}
                    loading={esperandoCamara}
                    disabled={esperandoCamara}
                    buttonColor={COLOR_ENTRANTE}
                    style={styles.boton}
                    contentStyle={styles.contenidoBoton}
                  >
                    {foto ? 'Otra foto' : 'Tomar foto'}
                  </Button>
                  {foto ? (
                    <View style={styles.datosFoto}>
                      <Text style={styles.datoFoto}>
                        ✓ Activity Result: RESULT_OK
                      </Text>
                      <Text style={styles.datoFoto}>
                        {foto.ancho} × {foto.alto} px · {foto.pesoKb} KB
                      </Text>
                      <Text style={styles.datoFoto}>
                        {foto.base64.length.toLocaleString()} caracteres base64
                      </Text>
                    </View>
                  ) : (
                    <Text style={styles.ayuda}>
                      {esperandoCamara
                        ? 'App en pausa, esperando el resultado de la cámara…'
                        : 'La app se pausa, abre la cámara y espera el resultado (Activity Result).'}
                    </Text>
                  )}
                </View>
              </View>
            </Panel>
          </>
        ) : (
          <View style={styles.panel}>
            {/* Estado */}
            <View
              style={[
                styles.estado,
                recibido && {
                  backgroundColor:
                    (recibido.tipo === 'texto'
                      ? COLOR_SALIENTE
                      : COLOR_ENTRANTE) + '14',
                },
              ]}
            >
              <View
                style={[
                  styles.punto,
                  {
                    backgroundColor: recibido
                      ? colores.encontrado
                      : colores.aviso,
                  },
                ]}
              />
              <View style={styles.textosEstado}>
                <Text style={styles.textoEstado}>
                  {!recibido
                    ? 'Estado: Esperando datos externos…'
                    : recibido.tipo === 'texto'
                    ? 'Estado: Texto recibido de otra app'
                    : 'Estado: Imagen recibida de otra app'}
                </Text>
                {recibido && (
                  <Text style={styles.detalleEstado}>
                    {recibido.origen} · {recibido.hora}
                  </Text>
                )}
              </View>
            </View>

            {/* Caso Texto */}
            <Text style={styles.etiqueta}>Texto recibido · text/plain</Text>
            <View style={styles.cajaTexto}>
              {recibido?.tipo === 'texto' ? (
                <Text style={styles.textoRecibido} selectable>
                  {recibido.texto}
                </Text>
              ) : recibido?.tipo === 'imagen' ? (
                <View style={styles.binario}>
                  <Icon
                    name="file-image-outline"
                    size={20}
                    color={COLOR_ENTRANTE}
                  />
                  <Text style={styles.textoBinario}>
                    El dato actual es un archivo binario ({recibido.mime})
                  </Text>
                </View>
              ) : (
                <Text style={styles.placeholder}>
                  [ Aquí aparecerá el texto compartido ]
                </Text>
              )}
            </View>

            {/* Caso Imagen */}
            <Text style={styles.etiqueta}>Imagen recibida · image/*</Text>
            <View
              style={[
                styles.contenedorImagen,
                recibido?.tipo === 'imagen' && styles.contenedorConImagen,
              ]}
            >
              {recibido?.tipo === 'imagen' ? (
                <Image
                  source={{ uri: recibido.uri }}
                  style={styles.imagenRecibida}
                  resizeMode="cover"
                />
              ) : (
                <>
                  <Icon
                    name="image-multiple-outline"
                    size={40}
                    color={colores.textoSuave}
                  />
                  <Text style={styles.textoMiniatura}>
                    {recibido?.tipo === 'texto'
                      ? 'Sin imagen: el dato actual es texto'
                      : 'Contenedor dinámico para imagen recibida'}
                  </Text>
                </>
              )}
            </View>
            {recibido?.tipo === 'imagen' && (
              <Text style={styles.uri} selectable>
                {recibido.uri}
              </Text>
            )}

            {recibido ? (
              <Button
                mode="outlined"
                icon="broom"
                onPress={limpiar}
                textColor={COLOR_ENTRANTE}
                style={[styles.boton, { borderColor: COLOR_ENTRANTE }]}
              >
                Limpiar y esperar otro dato
              </Button>
            ) : (
              <View style={styles.instrucciones}>
                <Icon
                  name="share-variant-outline"
                  size={18}
                  color={COLOR_ENTRANTE}
                />
                <Text style={styles.textoInstrucciones}>
                  Comparte un enlace desde Chrome o una foto desde la Galería y
                  elige Objetos Perdidos.
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <Snackbar
        visible={mensaje !== ''}
        onDismiss={() => setMensaje('')}
        duration={2500}
        style={styles.snackbar}
      >
        {mensaje}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  pestanas: { marginTop: 16 },
  pestanaActiva: {
    backgroundColor: colores.blanco,
    borderColor: colores.blanco,
  },
  pestanaInactiva: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: 'rgba(255,255,255,0.5)',
  },
  contenido: { padding: 20, gap: 16 },
  panel: {
    backgroundColor: colores.blanco,
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  cabeceraPanel: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconoPanel: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textosPanel: { flex: 1 },
  tituloPanel: { fontSize: 16, fontWeight: '700', color: colores.texto },
  mecanismo: { fontSize: 12, fontFamily: 'monospace', marginTop: 2 },
  error: { marginTop: -10 },
  boton: { borderRadius: 14 },
  contenidoBoton: { paddingVertical: 6 },
  ayuda: { fontSize: 12, color: colores.textoSuave },
  filaFoto: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  miniatura: {
    width: 120,
    height: 120,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colores.borde,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  imagenMiniatura: { width: '100%', height: '100%' },
  textoMiniatura: {
    fontSize: 12,
    color: colores.textoSuave,
    marginTop: 4,
    textAlign: 'center',
  },
  accionesFoto: { flex: 1, gap: 8 },
  estado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colores.fondo,
    padding: 12,
    borderRadius: 14,
  },
  punto: { width: 10, height: 10, borderRadius: 5 },
  textoEstado: { fontSize: 14, fontWeight: '600', color: colores.texto },
  etiqueta: {
    fontSize: 12,
    fontWeight: '700',
    color: colores.textoSuave,
    marginBottom: -6,
  },
  cajaTexto: {
    minHeight: 70,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colores.borde,
    padding: 12,
    justifyContent: 'center',
  },
  placeholder: { fontFamily: 'monospace', fontSize: 13, color: COLOR_SALIENTE },
  contenedorImagen: {
    height: 200,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colores.borde,
    backgroundColor: colores.fondo,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  instrucciones: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 14,
    backgroundColor: COLOR_ENTRANTE + '12',
  },
  textoInstrucciones: { flex: 1, fontSize: 12, color: colores.texto },
  snackbar: { backgroundColor: colores.texto, borderRadius: 14 },
  miniaturaConFoto: { borderStyle: 'solid', borderColor: COLOR_ENTRANTE },
  datosFoto: { gap: 2 },
  datoFoto: {
    fontSize: 11,
    color: colores.textoSuave,
    fontFamily: 'monospace',
  },
  textosEstado: { flex: 1 },
  detalleEstado: {
    fontSize: 11,
    color: colores.textoSuave,
    fontFamily: 'monospace',
    marginTop: 2,
  },
  textoRecibido: { fontSize: 14, color: colores.texto, lineHeight: 20 },
  binario: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  textoBinario: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: COLOR_ENTRANTE,
  },
  contenedorConImagen: { borderStyle: 'solid', borderColor: COLOR_ENTRANTE },
  imagenRecibida: { width: '100%', height: '100%' },
  uri: { fontSize: 11, color: colores.textoSuave, fontFamily: 'monospace' },
});
