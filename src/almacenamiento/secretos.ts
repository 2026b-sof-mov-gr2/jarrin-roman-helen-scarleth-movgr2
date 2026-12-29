import Prefs from 'react-native-turbo-preferences';
import DefaultPreference from 'react-native-default-preference';
import EncryptedStorage from 'react-native-encrypted-storage';

export type Mecanismo = 'sharedPreferences' | 'dataStore' | 'encrypted';

export const mecanismos: {
  valor: Mecanismo;
  nombre: string;
  descripcion: string;
  icono: string;
  color: string;
  cifrado: boolean;
}[] = [
  {
    valor: 'sharedPreferences',
    nombre: 'SharedPreferences',
    descripcion: 'Clave-valor simple · preferencias de la interfaz',
    icono: 'tune-variant',
    color: '#1D9E75',
    cifrado: false,
  },
  {
    valor: 'dataStore',
    nombre: 'DataStore',
    descripcion: 'Clave-valor asíncrono · flags y configuración',
    icono: 'database-cog-outline',
    color: '#3B5BDB',
    cifrado: false,
  },
  {
    valor: 'encrypted',
    nombre: 'EncryptedSharedPreferences',
    descripcion: 'Clave-valor cifrado · tokens y llaves de API',
    icono: 'shield-lock-outline',
    color: '#D9480F',
    cifrado: true,
  },
];

export const nombreMecanismo = (m: Mecanismo) =>
  mecanismos.find(x => x.valor === m)?.nombre ?? m;

/* Crear / actualizar */
export async function guardarSecreto(
  mecanismo: Mecanismo,
  llave: string,
  valor: string,
) {
  switch (mecanismo) {
    case 'sharedPreferences':
      await Prefs.set(llave, valor);
      break;
    case 'dataStore':
      await DefaultPreference.set(llave, valor);
      break;
    case 'encrypted':
      await EncryptedStorage.setItem(llave, valor);
      break;
  }
}

/* Obtener: devuelve null si la llave no existe en ese compartimento */
export async function recuperarSecreto(
  mecanismo: Mecanismo,
  llave: string,
): Promise<string | null> {
  let valor: string | null | undefined;
  switch (mecanismo) {
    case 'sharedPreferences':
      valor = await Prefs.get(llave);
      break;
    case 'dataStore':
      valor = await DefaultPreference.get(llave);
      break;
    case 'encrypted':
      valor = await EncryptedStorage.getItem(llave);
      break;
  }
  return valor ?? null;
}
