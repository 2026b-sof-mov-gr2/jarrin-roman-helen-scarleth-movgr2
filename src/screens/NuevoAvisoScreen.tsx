import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Encabezado from '../components/Encabezado';
import FormularioAviso from '../components/FormularioAviso';
import { colores } from '../constants/colores';
import { DatosAviso } from '../constants/datos';
import { useAvisos } from '../context/AvisosContext';

export default function NuevoAvisoScreen() {
  const navigation = useNavigation();
  const { crear } = useAvisos();
  const [mensaje, setMensaje] = useState('');

  const publicar = (datos: DatosAviso) => {
    crear(datos);
    setMensaje('¡Aviso publicado!');
    setTimeout(() => navigation.goBack(), 1300);
  };

  return (
    <View style={styles.pantalla}>
      <Encabezado titulo="Nuevo aviso" conRegreso />
      <FormularioAviso
        textoBoton="Publicar"
        iconoBoton="send"
        onGuardar={publicar}
      />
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
  snackbar: { backgroundColor: colores.texto, borderRadius: 14 },
});
