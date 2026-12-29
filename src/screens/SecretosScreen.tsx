import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Keyboard,
  StyleSheet,
} from 'react-native';
import {
  Button,
  HelperText,
  RadioButton,
  Snackbar,
  TextInput,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Encabezado from '../components/Encabezado';
import { Campo } from '../components/FormularioAviso';
import { colores } from '../constants/colores';
import {
  Mecanismo,
  guardarSecreto,
  mecanismos,
  nombreMecanismo,
  recuperarSecreto,
} from '../almacenamiento/secretos';

type Resultado =
  | { tipo: 'encontrado'; llave: string; valor: string; mecanismo: Mecanismo }
  | { tipo: 'noEncontrado'; llave: string; mecanismo: Mecanismo };

export default function SecretosScreen() {
  const insets = useSafeAreaInsets();

  const [mecanismo, setMecanismo] = useState<Mecanismo>('sharedPreferences');
  const [llave, setLlave] = useState('');
  const [valor, setValor] = useState('');
  const [verValor, setVerValor] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [errorLlave, setErrorLlave] = useState(false);
  const [errorValor, setErrorValor] = useState(false);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [mensaje, setMensaje] = useState('');

  const actual = mecanismos.find(m => m.valor === mecanismo)!;

  /* ---------- Crear / Actualizar ---------- */
  const guardar = async () => {
    const sinLlave = !llave.trim();
    const sinValor = !valor;
    setErrorLlave(sinLlave);
    setErrorValor(sinValor);
    if (sinLlave || sinValor) {
      return;
    }

    Keyboard.dismiss();
    setOcupado(true);
    try {
      await guardarSecreto(mecanismo, llave.trim(), valor);
      setValor('');
      setResultado(null);
      setMensaje(`Guardado en ${nombreMecanismo(mecanismo)}`);
    } catch {
      setMensaje('No se pudo guardar el dato');
    } finally {
      setOcupado(false);
    }
  };

  /* ---------- Obtener ---------- */
  const recuperar = async () => {
    const sinLlave = !llave.trim();
    setErrorLlave(sinLlave);
    setErrorValor(false);
    if (sinLlave) {
      return;
    }

    Keyboard.dismiss();
    setOcupado(true);
    try {
      const encontrado = await recuperarSecreto(mecanismo, llave.trim());
      setResultado(
        encontrado !== null
          ? {
              tipo: 'encontrado',
              llave: llave.trim(),
              valor: encontrado,
              mecanismo,
            }
          : { tipo: 'noEncontrado', llave: llave.trim(), mecanismo },
      );
    } catch {
      setMensaje('No se pudo leer el dato');
    } finally {
      setOcupado(false);
    }
  };

  return (
    <View style={styles.pantalla}>
      <Encabezado
        titulo="Secretos y configuración"
        subtitulo="Almacenamiento nativo de Android"
        conRegreso
      />

      <ScrollView
        contentContainerStyle={[
          styles.contenido,
          { paddingBottom: insets.bottom + 30 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Selector de compartimento */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>1. Elige el compartimento</Text>
          <RadioButton.Group
            value={mecanismo}
            onValueChange={v => {
              setMecanismo(v as Mecanismo);
              setResultado(null);
            }}
          >
            {mecanismos.map(m => {
              const activo = m.valor === mecanismo;
              return (
                <Pressable
                  key={m.valor}
                  onPress={() => {
                    setMecanismo(m.valor);
                    setResultado(null);
                  }}
                  disabled={ocupado}
                  style={[
                    styles.opcion,
                    activo && {
                      borderColor: m.color,
                      backgroundColor: m.color + '12',
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.iconoOpcion,
                      { backgroundColor: m.color + '22' },
                    ]}
                  >
                    <Icon name={m.icono} size={22} color={m.color} />
                  </View>
                  <View style={styles.textosOpcion}>
                    <View style={styles.filaNombre}>
                      <Text style={styles.nombreOpcion}>{m.nombre}</Text>
                      {m.cifrado && (
                        <View
                          style={[styles.badge, { backgroundColor: m.color }]}
                        >
                          <Text style={styles.textoBadge}>CIFRADO</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.descripcionOpcion}>
                      {m.descripcion}
                    </Text>
                  </View>
                  <RadioButton.Android
                    value={m.valor}
                    color={m.color}
                    disabled={ocupado}
                  />
                </Pressable>
              );
            })}
          </RadioButton.Group>
          <View style={styles.nota}>
            <Icon
              name="information-outline"
              size={16}
              color={colores.textoSuave}
            />
            <Text style={styles.textoNota}>
              Android Keystore System no se implementa en este taller.
            </Text>
          </View>
        </View>

        {/* Llave y valor */}
        <View style={styles.seccion}>
          <Text style={styles.tituloSeccion}>2. Llave y valor</Text>

          <Campo
            label="Llave (Key)"
            value={llave}
            onChangeText={t => {
              setLlave(t);
              setErrorLlave(false);
            }}
            autoCapitalize="none"
            autoCorrect={false}
            disabled={ocupado}
            error={errorLlave}
            left={<TextInput.Icon icon="key-variant" />}
          />
          {errorLlave && (
            <HelperText type="error" style={styles.error}>
              Escribe la llave
            </HelperText>
          )}

          <Campo
            label="Valor (Value) · solo para Guardar"
            value={valor}
            onChangeText={t => {
              setValor(t);
              setErrorValor(false);
            }}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={!verValor}
            disabled={ocupado}
            error={errorValor}
            left={<TextInput.Icon icon="form-textbox-password" />}
            right={
              <TextInput.Icon
                icon={verValor ? 'eye-outline' : 'eye-off-outline'}
                onPress={() => setVerValor(!verValor)}
              />
            }
          />
          {errorValor && (
            <HelperText type="error" style={styles.error}>
              Escribe el valor que quieres guardar
            </HelperText>
          )}

          <View style={styles.botones}>
            <Button
              mode="contained"
              icon="content-save-outline"
              onPress={guardar}
              disabled={ocupado}
              buttonColor={actual.color}
              style={styles.boton}
              contentStyle={styles.contenidoBoton}
            >
              Guardar
            </Button>
            <Button
              mode="outlined"
              icon="key-chain-variant"
              onPress={recuperar}
              disabled={ocupado}
              textColor={actual.color}
              style={[styles.boton, { borderColor: actual.color }]}
              contentStyle={styles.contenidoBoton}
            >
              Recuperar
            </Button>
          </View>
        </View>

        {/* Resultado */}
        {resultado?.tipo === 'encontrado' && (
          <View style={[styles.resultado, styles.resultadoOk]}>
            <Icon
              name="lock-open-variant-outline"
              size={28}
              color={colores.encontrado}
            />
            <View style={styles.textosResultado}>
              <Text
                style={[styles.tituloResultado, { color: colores.encontrado }]}
              >
                Valor recuperado
              </Text>
              <Text style={styles.detalleResultado}>
                {nombreMecanismo(resultado.mecanismo)} · «{resultado.llave}»
              </Text>
              <Text style={styles.valorResultado} selectable>
                {resultado.valor}
              </Text>
            </View>
          </View>
        )}

        {resultado?.tipo === 'noEncontrado' && (
          <View style={[styles.resultado, styles.resultadoError]}>
            <Icon name="lock-question" size={28} color={colores.perdido} />
            <View style={styles.textosResultado}>
              <Text
                style={[styles.tituloResultado, { color: colores.perdido }]}
              >
                Secreto no encontrado
              </Text>
              <Text style={styles.detalleResultado}>
                No hay ningún valor con la llave «{resultado.llave}» en{' '}
                {nombreMecanismo(resultado.mecanismo)}.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      <Snackbar
        visible={mensaje !== ''}
        onDismiss={() => setMensaje('')}
        duration={2200}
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
  seccion: {
    backgroundColor: colores.blanco,
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  tituloSeccion: { fontSize: 16, fontWeight: '700', color: colores.texto },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colores.borde,
  },
  iconoOpcion: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textosOpcion: { flex: 1, gap: 2 },
  filaNombre: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  nombreOpcion: { fontSize: 14, fontWeight: '700', color: colores.texto },
  badge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  textoBadge: {
    color: colores.blanco,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  descripcionOpcion: { fontSize: 12, color: colores.textoSuave },
  nota: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  textoNota: { fontSize: 12, color: colores.textoSuave, flex: 1 },
  error: { marginTop: -10 },
  botones: { flexDirection: 'row', gap: 10 },
  boton: { flex: 1, borderRadius: 14 },
  contenidoBoton: { paddingVertical: 6 },
  resultado: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1.5,
  },
  resultadoOk: {
    backgroundColor: colores.encontrado + '12',
    borderColor: colores.encontrado,
  },
  resultadoError: {
    backgroundColor: colores.perdido + '12',
    borderColor: colores.perdido,
  },
  textosResultado: { flex: 1, gap: 4 },
  tituloResultado: { fontSize: 16, fontWeight: '700' },
  detalleResultado: { fontSize: 13, color: colores.textoSuave },
  valorResultado: {
    fontSize: 18,
    fontWeight: '700',
    color: colores.texto,
    fontFamily: 'monospace',
  },
  snackbar: { backgroundColor: colores.texto, borderRadius: 14 },
});
