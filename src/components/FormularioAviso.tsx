import React, { useState, ReactNode } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import {
  TextInput,
  SegmentedButtons,
  Menu,
  HelperText,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BotonGradiente from './BotonGradiente';
import Etiqueta from './Etiqueta';
import { colores } from '../constants/colores';
import {
  Aviso,
  DatosAviso,
  Estado,
  Ubicacion,
  categorias,
  fechaHoy,
} from '../constants/datos';

/* Campo de texto con el estilo de la app */
export function Campo(props: React.ComponentProps<typeof TextInput>) {
  return (
    <TextInput
      mode="outlined"
      outlineColor={colores.borde}
      activeOutlineColor={colores.primario}
      outlineStyle={styles.borde}
      style={styles.input}
      {...props}
    />
  );
}

/* Selector "¿Dónde está ahora?" */
export function SelectorUbicacion({
  valor,
  onCambiar,
  textoPropio = 'Lo tengo yo',
}: {
  valor: Ubicacion;
  onCambiar: (u: Ubicacion) => void;
  textoPropio?: string;
}) {
  const opciones: { valor: Ubicacion; texto: string; icono: string }[] = [
    { valor: 'Lo tengo yo', texto: textoPropio, icono: 'account-outline' },
    {
      valor: 'En la oficina',
      texto: 'En la oficina',
      icono: 'office-building-outline',
    },
  ];

  return (
    <View>
      <Text style={styles.seccion}>¿Dónde está ahora?</Text>
      <View style={styles.opciones}>
        {opciones.map(o => {
          const activo = valor === o.valor;
          return (
            <Pressable
              key={o.valor}
              onPress={() => onCambiar(o.valor)}
              style={[styles.opcion, activo && styles.opcionActiva]}
            >
              <Icon
                name={o.icono}
                size={26}
                color={activo ? colores.primario : colores.textoSuave}
              />
              <Text
                style={[styles.textoOpcion, activo && styles.textoOpcionActiva]}
              >
                {o.texto}
              </Text>
              {activo && (
                <Icon
                  name="check-circle"
                  size={18}
                  color={colores.primario}
                  style={styles.check}
                />
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

type CampoValidado =
  | 'objeto'
  | 'categoria'
  | 'lugar'
  | 'pregunta'
  | 'respuesta'
  | 'senas';

interface Props {
  aviso?: Aviso;
  textoBoton: string;
  iconoBoton: string;
  onGuardar: (datos: DatosAviso) => void;
  children?: ReactNode;
}

export default function FormularioAviso({
  aviso,
  textoBoton,
  iconoBoton,
  onGuardar,
  children,
}: Props) {
  const insets = useSafeAreaInsets();

  const [tipo, setTipo] = useState<Estado>(aviso?.estado ?? 'Encontrado');
  const [objeto, setObjeto] = useState(aviso?.objeto ?? '');
  const [categoria, setCategoria] = useState(aviso?.categoria ?? '');
  const [lugar, setLugar] = useState(aviso?.lugar ?? '');
  const [fecha] = useState(aviso?.fecha ?? fechaHoy());
  const [ubicacion, setUbicacion] = useState<Ubicacion>(
    aviso?.ubicacion ?? 'Lo tengo yo',
  );
  const [pregunta, setPregunta] = useState(aviso?.pregunta ?? '');
  const [respuesta, setRespuesta] = useState(aviso?.respuesta ?? '');
  const [senas, setSenas] = useState(aviso?.senas ?? '');
  const [verRespuesta, setVerRespuesta] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [errores, setErrores] = useState<
    Partial<Record<CampoValidado, boolean>>
  >({});

  const limpiar = (campo: CampoValidado) =>
    setErrores(prev => ({ ...prev, [campo]: false }));

  const guardar = () => {
    const encontrado = tipo === 'Encontrado';
    const nuevosErrores = {
      objeto: !objeto.trim(),
      categoria: !categoria,
      lugar: !lugar.trim(),
      pregunta: encontrado && !pregunta.trim(),
      respuesta: encontrado && !respuesta.trim(),
      senas: !encontrado && !senas.trim(),
    };
    setErrores(nuevosErrores);
    if (Object.values(nuevosErrores).some(Boolean)) {
      return;
    }

    onGuardar({
      estado: tipo,
      objeto: objeto.trim(),
      categoria,
      lugar: lugar.trim(),
      fecha,
      ubicacion: encontrado ? ubicacion : undefined,
      pregunta: encontrado ? pregunta.trim() : undefined,
      respuesta: encontrado ? respuesta.trim() : undefined,
      senas: encontrado ? undefined : senas.trim(),
    });
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.contenido,
        { paddingBottom: insets.bottom + 40 },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      {aviso ? (
        <View
          style={[styles.foto, { backgroundColor: aviso.colorIcono + '22' }]}
        >
          <Icon name={aviso.icono} size={72} color={aviso.colorIcono} />
          <View style={styles.lapiz}>
            <Icon name="pencil" size={18} color={colores.blanco} />
          </View>
        </View>
      ) : (
        <Pressable style={styles.subirFoto}>
          <Icon name="camera-plus-outline" size={36} color={colores.primario} />
          <Text style={styles.textoSubir}>Agregar foto</Text>
        </Pressable>
      )}

      {aviso ? (
        <View style={styles.etiqueta}>
          <Etiqueta estado={tipo} />
        </View>
      ) : (
        <SegmentedButtons
          value={tipo}
          onValueChange={v => setTipo(v as Estado)}
          buttons={[
            {
              value: 'Perdido',
              label: 'Perdí',
              icon: 'magnify',
              checkedColor: colores.blanco,
              style:
                tipo === 'Perdido'
                  ? { backgroundColor: colores.perdido }
                  : undefined,
            },
            {
              value: 'Encontrado',
              label: 'Encontré',
              icon: 'hand-heart-outline',
              checkedColor: colores.blanco,
              style:
                tipo === 'Encontrado'
                  ? { backgroundColor: colores.encontrado }
                  : undefined,
            },
          ]}
        />
      )}

      <Campo
        label="Objeto *"
        value={objeto}
        onChangeText={t => {
          setObjeto(t);
          limpiar('objeto');
        }}
        error={errores.objeto}
        left={<TextInput.Icon icon="tag-outline" />}
      />
      {errores.objeto && (
        <HelperText type="error" style={styles.error}>
          Escribe qué objeto es
        </HelperText>
      )}

      <Menu
        visible={menuVisible}
        onDismiss={() => setMenuVisible(false)}
        anchorPosition="bottom"
        contentStyle={styles.menu}
        anchor={
          <Pressable onPress={() => setMenuVisible(true)}>
            <View pointerEvents="none">
              <Campo
                label="Categoría *"
                value={categoria}
                editable={false}
                error={errores.categoria}
                left={<TextInput.Icon icon="shape-outline" />}
                right={<TextInput.Icon icon="menu-down" />}
              />
            </View>
          </Pressable>
        }
      >
        {categorias.map(c => (
          <Menu.Item
            key={c}
            title={c}
            onPress={() => {
              setCategoria(c);
              limpiar('categoria');
              setMenuVisible(false);
            }}
          />
        ))}
      </Menu>
      {errores.categoria && (
        <HelperText type="error" style={styles.error}>
          Elige una categoría
        </HelperText>
      )}

      <Campo
        label="Lugar *"
        value={lugar}
        onChangeText={t => {
          setLugar(t);
          limpiar('lugar');
        }}
        error={errores.lugar}
        left={<TextInput.Icon icon="map-marker-outline" />}
      />
      {errores.lugar && (
        <HelperText type="error" style={styles.error}>
          Indica dónde fue
        </HelperText>
      )}

      <Campo
        label="Fecha"
        value={fecha}
        editable={false}
        left={<TextInput.Icon icon="calendar-blank-outline" />}
      />

      {tipo === 'Encontrado' ? (
        <>
          <SelectorUbicacion valor={ubicacion} onCambiar={setUbicacion} />

          <Campo
            label="Pregunta de verificación *"
            value={pregunta}
            onChangeText={t => {
              setPregunta(t);
              limpiar('pregunta');
            }}
            error={errores.pregunta}
            left={<TextInput.Icon icon="lock-outline" />}
          />
          {errores.pregunta && (
            <HelperText type="error" style={styles.error}>
              Escribe una pregunta para el dueño
            </HelperText>
          )}

          <Campo
            label="Respuesta (oculta) *"
            value={respuesta}
            onChangeText={t => {
              setRespuesta(t);
              limpiar('respuesta');
            }}
            error={errores.respuesta}
            secureTextEntry={!verRespuesta}
            left={<TextInput.Icon icon="key-outline" />}
            right={
              <TextInput.Icon
                icon={verRespuesta ? 'eye-outline' : 'eye-off-outline'}
                onPress={() => setVerRespuesta(!verRespuesta)}
              />
            }
          />
          {errores.respuesta ? (
            <HelperText type="error" style={styles.error}>
              Escribe la respuesta correcta
            </HelperText>
          ) : (
            <Text style={styles.ayuda}>
              Solo el dueño debería conocer esta respuesta
            </Text>
          )}
        </>
      ) : (
        <>
          <Campo
            label="Señas particulares *"
            value={senas}
            onChangeText={t => {
              setSenas(t);
              limpiar('senas');
            }}
            error={errores.senas}
            multiline
            numberOfLines={3}
            left={<TextInput.Icon icon="text-box-search-outline" />}
          />
          {errores.senas ? (
            <HelperText type="error" style={styles.error}>
              Describe algo que ayude a reconocerlo
            </HelperText>
          ) : (
            <Text style={styles.ayuda}>Detalles que ayuden a reconocerlo</Text>
          )}
        </>
      )}

      <BotonGradiente
        texto={textoBoton}
        icono={iconoBoton}
        onPress={guardar}
        style={styles.boton}
      />
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 20, gap: 14 },
  subirFoto: {
    height: 150,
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
  foto: {
    height: 170,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lapiz: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colores.primario,
    alignItems: 'center',
    justifyContent: 'center',
  },
  etiqueta: { alignItems: 'flex-start' },
  input: { backgroundColor: colores.blanco },
  borde: { borderRadius: 14 },
  menu: { backgroundColor: colores.blanco },
  seccion: {
    fontSize: 14,
    fontWeight: '700',
    color: colores.texto,
    marginBottom: 8,
  },
  opciones: { flexDirection: 'row', gap: 12 },
  opcion: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colores.borde,
    backgroundColor: colores.blanco,
  },
  opcionActiva: {
    borderColor: colores.primario,
    backgroundColor: colores.violetaClaro,
  },
  textoOpcion: { fontSize: 13, color: colores.textoSuave, fontWeight: '600' },
  textoOpcionActiva: { color: colores.primario },
  check: { position: 'absolute', top: 8, right: 8 },
  ayuda: {
    fontSize: 12,
    color: colores.textoSuave,
    marginTop: -8,
    marginLeft: 4,
  },
  error: { marginTop: -14 },
  boton: { marginTop: 8 },
});
