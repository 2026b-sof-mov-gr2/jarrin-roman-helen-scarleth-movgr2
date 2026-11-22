import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button, Dialog, Portal, Snackbar } from 'react-native-paper';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import Encabezado from '../components/Encabezado';
import FormularioAviso from '../components/FormularioAviso';
import { colores } from '../constants/colores';
import { buscarAviso } from '../constants/datos';
import { RootStackParamList } from '../navigation/types';

export default function EditarAvisoScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'EditarAviso'>>();
  const aviso = buscarAviso(route.params.id);

  const [dialogo, setDialogo] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const esEncontrado = aviso.estado === 'Encontrado';
  const textoBoton = esEncontrado
    ? 'Marcar como devuelto'
    : 'Marcar como recuperado';

  const confirmar = () => {
    setDialogo(false);
    setMensaje(esEncontrado ? '¡Objeto devuelto!' : '¡Objeto recuperado!');
    setTimeout(() => navigation.goBack(), 1500);
  };

  return (
    <View style={styles.pantalla}>
      <Encabezado titulo="Editar aviso" conRegreso />

      <FormularioAviso
        aviso={aviso}
        textoBoton="Guardar cambios"
        iconoBoton="content-save-outline"
        onGuardar={() => setMensaje('Cambios guardados')}
      >
        <Button
          mode="outlined"
          icon="check-circle-outline"
          textColor={colores.perdido}
          style={styles.destructivo}
          contentStyle={styles.contenidoBoton}
          labelStyle={styles.textoBoton}
          onPress={() => setDialogo(true)}
        >
          {textoBoton}
        </Button>
      </FormularioAviso>

      <Portal>
        <Dialog
          visible={dialogo}
          onDismiss={() => setDialogo(false)}
          style={styles.dialogo}
        >
          <Dialog.Icon
            icon="check-decagram"
            color={colores.encontrado}
            size={40}
          />
          <Dialog.Title style={styles.titulo}>
            {esEncontrado ? '¿Ya lo devolviste?' : '¿Ya lo recuperaste?'}
          </Dialog.Title>
          <Dialog.Content>
            <Text style={styles.texto}>
              El aviso «{aviso.objeto}» se eliminará de la lista.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button
              textColor={colores.textoSuave}
              onPress={() => setDialogo(false)}
            >
              Cancelar
            </Button>
            <Button mode="contained" onPress={confirmar}>
              {esEncontrado ? 'Sí, devuelto' : 'Sí, recuperado'}
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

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
  destructivo: {
    borderColor: colores.perdido,
    borderWidth: 1.5,
    borderRadius: 16,
  },
  contenidoBoton: { paddingVertical: 8 },
  textoBoton: { fontSize: 16, fontWeight: '700' },
  dialogo: { backgroundColor: colores.blanco, borderRadius: 24 },
  titulo: { textAlign: 'center', fontWeight: '700', color: colores.texto },
  texto: { fontSize: 15, color: colores.texto, textAlign: 'center' },
  snackbar: { backgroundColor: colores.texto, borderRadius: 14 },
});
