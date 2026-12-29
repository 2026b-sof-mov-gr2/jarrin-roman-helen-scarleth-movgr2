import React, { ReactNode, useState } from 'react';
import { View, Text, ScrollView, Keyboard, StyleSheet } from 'react-native';
import {
  ActivityIndicator,
  Button,
  Chip,
  HelperText,
  Snackbar,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Encabezado from '../components/Encabezado';
import { Campo } from '../components/FormularioAviso';
import { colores } from '../constants/colores';
import { Post, actualizarPost, obtenerPost } from '../servicios/api';

type Metodo = 'GET' | 'PUT';

interface Registro {
  metodo: Metodo;
  status: number;
  datos: unknown;
  hora: string;
}

function Seccion({
  numero,
  titulo,
  children,
}: {
  numero: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.seccion}>
      <View style={styles.cabeceraSeccion}>
        <View style={styles.numero}>
          <Text style={styles.textoNumero}>{numero}</Text>
        </View>
        <Text style={styles.tituloSeccion}>{titulo}</Text>
      </View>
      {children}
    </View>
  );
}

export default function ApiScreen() {
  const insets = useSafeAreaInsets();

  const [idTexto, setIdTexto] = useState('');
  const [post, setPost] = useState<Post | null>(null);
  const [titulo, setTitulo] = useState('');
  const [cuerpo, setCuerpo] = useState('');
  const [cargando, setCargando] = useState<Metodo | null>(null);
  const [error, setError] = useState('');
  const [registro, setRegistro] = useState<Registro | null>(null);
  const [confirmado, setConfirmado] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const enCurso = cargando !== null;
  const hayCambios =
    post !== null && (titulo !== post.title || cuerpo !== post.body);

  const registrar = (metodo: Metodo, status: number, datos: unknown) =>
    setRegistro({
      metodo,
      status,
      datos,
      hora: new Date().toLocaleTimeString(),
    });

  /* ---------- GET ---------- */
  const obtener = async () => {
    Keyboard.dismiss();
    const id = Number(idTexto);
    if (!idTexto || !Number.isInteger(id) || id < 1) {
      setError('Ingresa un ID válido (un número entero mayor que 0).');
      return;
    }

    setError('');
    setCargando('GET');
    try {
      const r = await obtenerPost(id);
      registrar('GET', r.status, r.datos ?? {});
      if (r.ok && r.datos) {
        setPost(r.datos);
        setTitulo(r.datos.title);
        setCuerpo(r.datos.body);
        setConfirmado(false);
      } else {
        setPost(null);
        setError(
          r.status === 404
            ? `No existe un post con el ID ${id} (404 Not Found).`
            : `El servidor respondió con el código ${r.status}.`,
        );
      }
    } catch {
      setError(
        'No se pudo conectar. Revisa la conexión a Internet del emulador.',
      );
    } finally {
      setCargando(null);
    }
  };

  /* ---------- PUT ---------- */
  const actualizar = async () => {
    if (!post) {
      return;
    }
    if (!titulo.trim() || !cuerpo.trim()) {
      setError('El título y el contenido no pueden quedar vacíos.');
      return;
    }

    Keyboard.dismiss();
    setError('');
    setCargando('PUT');
    try {
      const r = await actualizarPost({
        ...post,
        title: titulo.trim(),
        body: cuerpo.trim(),
      });
      registrar('PUT', r.status, r.datos ?? {});
      if (r.ok && r.datos) {
        setPost(r.datos);
        setTitulo(r.datos.title);
        setCuerpo(r.datos.body);
        setConfirmado(true);
        setMensaje(`${r.status} OK: el servidor confirmó la actualización`);
      } else {
        setError(`El servidor respondió con el código ${r.status}.`);
      }
    } catch {
      setError(
        'No se pudo conectar. Revisa la conexión a Internet del emulador.',
      );
    } finally {
      setCargando(null);
    }
  };

  const estadoFormulario =
    confirmado && !hayCambios
      ? {
          texto: 'Confirmado por el servidor',
          color: colores.encontrado,
          icono: 'check-circle',
        }
      : hayCambios
      ? { texto: 'Cambios sin enviar', color: '#B07A00', icono: 'pencil' }
      : {
          texto: 'Datos del servidor',
          color: colores.primario,
          icono: 'cloud-download-outline',
        };

  const exito =
    registro !== null && registro.status >= 200 && registro.status < 300;

  return (
    <View style={styles.pantalla}>
      <Encabezado
        titulo="Prueba de API"
        subtitulo="JSONPlaceholder · /posts/{id}"
        conRegreso
      />

      <ScrollView
        contentContainerStyle={[
          styles.contenido,
          { paddingBottom: insets.bottom + 30 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* 1. Consulta */}
        <Seccion numero="1" titulo="Consultar un post (GET)">
          <View style={styles.filaConsulta}>
            <View style={styles.campoId}>
              <Campo
                label="ID del post"
                value={idTexto}
                onChangeText={t => {
                  setIdTexto(t.replace(/[^0-9]/g, ''));
                  setError('');
                }}
                keyboardType="number-pad"
                maxLength={4}
                disabled={enCurso}
                left={<TextInputIcono icono="pound" />}
              />
            </View>
            <Button
              mode="contained"
              icon="download"
              onPress={obtener}
              loading={cargando === 'GET'}
              disabled={enCurso}
              style={styles.botonObtener}
              contentStyle={styles.contenidoBoton}
            >
              Obtener
            </Button>
          </View>
          <Text style={styles.ayuda}>
            JSONPlaceholder tiene posts del 1 al 100.
          </Text>
        </Seccion>

        {error !== '' && (
          <HelperText type="error" visible style={styles.error}>
            {error}
          </HelperText>
        )}

        {/* Indicador de petición en curso */}
        {enCurso && (
          <View style={styles.cargando}>
            <ActivityIndicator color={colores.primario} />
            <Text style={styles.textoCargando}>
              Enviando petición {cargando}…
            </Text>
          </View>
        )}

        {/* 2. Edición */}
        {post && (
          <Seccion numero="2" titulo={`Editar post #${post.id} (PUT)`}>
            <View
              style={[
                styles.estado,
                { backgroundColor: estadoFormulario.color + '1A' },
              ]}
            >
              <Icon
                name={estadoFormulario.icono}
                size={16}
                color={estadoFormulario.color}
              />
              <Text
                style={[styles.textoEstado, { color: estadoFormulario.color }]}
              >
                {estadoFormulario.texto}
              </Text>
            </View>

            <Campo
              label="Título (title)"
              value={titulo}
              onChangeText={t => {
                setTitulo(t);
                setError('');
              }}
              multiline
              disabled={enCurso}
            />
            <Campo
              label="Contenido (body)"
              value={cuerpo}
              onChangeText={t => {
                setCuerpo(t);
                setError('');
              }}
              multiline
              numberOfLines={5}
              disabled={enCurso}
            />

            <Button
              mode="contained"
              icon="cloud-upload-outline"
              onPress={actualizar}
              loading={cargando === 'PUT'}
              disabled={enCurso || !hayCambios}
              buttonColor={colores.primario}
              contentStyle={styles.contenidoBoton}
              style={styles.botonActualizar}
            >
              Actualizar
            </Button>
            {!hayCambios && !enCurso && (
              <Text style={styles.ayuda}>
                Modifica el título o el contenido para habilitar Actualizar.
              </Text>
            )}
          </Seccion>
        )}

        {/* 3. Respuesta */}
        {registro && (
          <Seccion numero="3" titulo="Respuesta del servidor">
            <View style={styles.filaChips}>
              <Chip
                compact
                style={{
                  backgroundColor:
                    registro.metodo === 'GET'
                      ? colores.encontrado + '22'
                      : colores.primario + '22',
                }}
                textStyle={{
                  color:
                    registro.metodo === 'GET'
                      ? colores.encontrado
                      : colores.primario,
                  fontWeight: '700',
                }}
              >
                {registro.metodo}
              </Chip>
              <Chip
                compact
                icon={exito ? 'check' : 'alert-circle-outline'}
                style={{
                  backgroundColor:
                    (exito ? colores.encontrado : colores.perdido) + '22',
                }}
                textStyle={{
                  color: exito ? colores.encontrado : colores.perdido,
                  fontWeight: '700',
                }}
              >
                {registro.status} {exito ? 'OK' : 'Error'}
              </Chip>
              <Text style={styles.hora}>{registro.hora}</Text>
            </View>
            <View style={styles.json}>
              <Text style={styles.textoJson}>
                {JSON.stringify(registro.datos, null, 2)}
              </Text>
            </View>
            {registro.metodo === 'PUT' && exito && (
              <Text style={styles.ayuda}>
                JSONPlaceholder es una API de pruebas: responde 200 OK con el
                JSON modificado, pero no guarda el cambio de forma permanente.
              </Text>
            )}
          </Seccion>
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

/* Ícono para el campo de ID */
function TextInputIcono({ icono }: { icono: string }) {
  const { TextInput } = require('react-native-paper');
  return <TextInput.Icon icon={icono} />;
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  contenido: { padding: 20, gap: 16 },
  seccion: {
    backgroundColor: colores.blanco,
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  cabeceraSeccion: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  numero: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colores.primario,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoNumero: { color: colores.blanco, fontWeight: '700' },
  tituloSeccion: { fontSize: 16, fontWeight: '700', color: colores.texto },
  filaConsulta: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  campoId: { flex: 1 },
  botonObtener: { borderRadius: 14 },
  botonActualizar: { borderRadius: 14 },
  contenidoBoton: { paddingVertical: 6 },
  ayuda: { fontSize: 12, color: colores.textoSuave },
  error: { marginTop: -8 },
  cargando: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colores.violetaClaro,
  },
  textoCargando: { color: colores.primario, fontWeight: '600' },
  estado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  textoEstado: { fontSize: 12, fontWeight: '700' },
  filaChips: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hora: { marginLeft: 'auto', fontSize: 12, color: colores.textoSuave },
  json: { backgroundColor: '#1E1B2E', borderRadius: 14, padding: 14 },
  textoJson: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#C9F7E4',
    lineHeight: 18,
  },
  snackbar: { backgroundColor: colores.texto, borderRadius: 14 },
});
