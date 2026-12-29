import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { FAB, Portal, Dialog, Button, Snackbar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Encabezado from '../components/Encabezado';
import AvisoCard from '../components/AvisoCard';
import { colores } from '../constants/colores';
import { RootStackParamList } from '../navigation/types';
import { Aviso } from '../constants/datos';
import { useAvisos } from '../context/AvisosContext';

import InterruptorOrigen from '../components/InterruptorOrigen';

type TipoDialogo = 'eliminar' | 'hallazgo' | 'solicitud' | null;

export default function MisAvisosScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { avisos, eliminar: eliminarAviso, actualizar } = useAvisos();
  const lista = avisos.filter(a => a.esMio);
  const [dialogo, setDialogo] = useState<TipoDialogo>(null);
  const [seleccionado, setSeleccionado] = useState<Aviso | null>(null);
  const [mensaje, setMensaje] = useState('');

  const abrir = (tipo: TipoDialogo, aviso: Aviso) => {
    setSeleccionado(aviso);
    setDialogo(tipo);
  };
  const cerrar = () => setDialogo(null);

  const eliminar = () => {
    if (seleccionado) {
      eliminarAviso(seleccionado.id);
    }
    cerrar();
    setMensaje('Aviso eliminado');
  };

  const responderSolicitud = (aprobada: boolean) => {
    if (seleccionado) {
      actualizar(seleccionado.id, { notificacion: undefined });
    }
    cerrar();
    setMensaje(
      aprobada
        ? 'Solicitud aprobada: le compartimos tu contacto'
        : 'Solicitud rechazada',
    );
  };

  const verCodigo = () => {
    cerrar();
    if (seleccionado) {
      navigation.navigate('Retiro', { id: seleccionado.id });
    }
  };

  return (
    <View style={styles.pantalla}>
      <Encabezado
        titulo="Mis avisos"
        subtitulo={`${lista.length} avisos activos`}
      >
        <InterruptorOrigen />
      </Encabezado>

      <FlatList
        data={lista}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Icon name="package-variant" size={56} color={colores.borde} />
            <Text style={styles.textoVacio}>No tienes avisos activos</Text>
          </View>
        }
        renderItem={({ item }) => (
          <AvisoCard
            aviso={item}
            mostrarNotificacion
            onPress={() => navigation.navigate('EditarAviso', { id: item.id })}
            onLongPress={() => abrir('eliminar', item)}
            onNotificacionPress={() =>
              abrir(
                item.notificacion?.includes('solicitud')
                  ? 'solicitud'
                  : 'hallazgo',
                item,
              )
            }
          />
        )}
      />

      <Text style={styles.ayuda}>
        Mantén presionado un aviso para eliminarlo
      </Text>

      <FAB
        icon="plus"
        color={colores.blanco}
        style={styles.fab}
        onPress={() => navigation.navigate('NuevoAviso')}
      />

      <Portal>
        {/* Diálogo: eliminar (mantener presionado) */}
        <Dialog
          visible={dialogo === 'eliminar'}
          onDismiss={cerrar}
          style={styles.dialogo}
        >
          <Dialog.Icon
            icon="trash-can-outline"
            color={colores.perdido}
            size={36}
          />
          <Dialog.Title style={styles.tituloDialogo}>
            ¿Eliminar aviso?
          </Dialog.Title>
          <Dialog.Content>
            <Text style={styles.textoDialogo}>
              Se eliminará «{seleccionado?.objeto}». Esta acción no se puede
              deshacer.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button textColor={colores.textoSuave} onPress={cerrar}>
              Cancelar
            </Button>
            <Button
              mode="contained"
              buttonColor={colores.perdido}
              onPress={eliminar}
            >
              Eliminar
            </Button>
          </Dialog.Actions>
        </Dialog>

        {/* Diálogo: alguien encontró mi objeto perdido */}
        <Dialog
          visible={dialogo === 'hallazgo'}
          onDismiss={cerrar}
          style={styles.dialogo}
        >
          <Dialog.Icon icon="star-circle" color={colores.aviso} size={40} />
          <Dialog.Title style={styles.tituloDialogo}>
            ¡Lo encontraron!
          </Dialog.Title>
          <Dialog.Content style={styles.contenidoHallazgo}>
            <View
              style={[
                styles.miniFoto,
                {
                  backgroundColor: (seleccionado?.colorIcono ?? '#000') + '22',
                },
              ]}
            >
              <Icon
                name={seleccionado?.icono ?? 'help'}
                size={30}
                color={seleccionado?.colorIcono}
              />
            </View>
            <Text style={[styles.textoDialogo, styles.textoHallazgo]}>
              Carlos encontró tu {seleccionado?.objeto} y la dejó en la oficina.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button textColor={colores.textoSuave} onPress={cerrar}>
              Cerrar
            </Button>
            <Button mode="contained" icon="qrcode" onPress={verCodigo}>
              Ver código de retiro
            </Button>
          </Dialog.Actions>
        </Dialog>

        {/* Diálogo: alguien dice que es el dueño de lo que encontré */}
        <Dialog
          visible={dialogo === 'solicitud'}
          onDismiss={cerrar}
          style={styles.dialogo}
        >
          <Dialog.Icon
            icon="shield-account-outline"
            color={colores.primario}
            size={36}
          />
          <Dialog.Title style={styles.tituloDialogo}>
            Solicitud de dueño
          </Dialog.Title>
          <Dialog.Content>
            <Text style={styles.etiquetaDialogo}>Tu pregunta</Text>
            <Text style={styles.textoDialogo}>{seleccionado?.pregunta}</Text>
            <View style={styles.cajaRespuesta}>
              <Text style={styles.etiquetaDialogo}>Respuesta de Mateo</Text>
              <Text style={styles.respuesta}>"Un rayo"</Text>
            </View>
          </Dialog.Content>
          <Dialog.Actions>
            <Button
              textColor={colores.perdido}
              onPress={() => responderSolicitud(false)}
            >
              Rechazar
            </Button>
            <Button
              mode="contained"
              buttonColor={colores.encontrado}
              onPress={() => responderSolicitud(true)}
            >
              Aprobar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <Snackbar
        visible={mensaje !== ''}
        onDismiss={() => setMensaje('')}
        duration={2500}
        style={styles.snackbar}
        action={{
          label: 'OK',
          textColor: colores.aviso,
          onPress: () => setMensaje(''),
        }}
      >
        {mensaje}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  lista: { padding: 16, gap: 14, paddingBottom: 120 },
  vacio: { alignItems: 'center', marginTop: 80, gap: 12 },
  textoVacio: { color: colores.textoSuave, fontSize: 15 },
  ayuda: {
    position: 'absolute',
    bottom: 34,
    left: 20,
    right: 100,
    fontSize: 12,
    color: colores.textoSuave,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: colores.primario,
    borderRadius: 18,
  },
  dialogo: { backgroundColor: colores.blanco, borderRadius: 24 },
  tituloDialogo: {
    textAlign: 'center',
    fontWeight: '700',
    color: colores.texto,
  },
  textoDialogo: { fontSize: 15, color: colores.texto, lineHeight: 21 },
  contenidoHallazgo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  textoHallazgo: { flex: 1 },
  miniFoto: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  etiquetaDialogo: { fontSize: 12, color: colores.textoSuave, marginBottom: 2 },
  cajaRespuesta: {
    marginTop: 14,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colores.violetaClaro,
  },
  respuesta: { fontSize: 18, fontWeight: '700', color: colores.primario },
  snackbar: {
    backgroundColor: colores.texto,
    borderRadius: 14,
    marginBottom: 90,
  },
});
