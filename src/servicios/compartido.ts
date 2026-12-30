import { NativeEventEmitter, NativeModules } from 'react-native';

const { CompartidoModule } = NativeModules;
const emisor = new NativeEventEmitter(CompartidoModule);

export interface DatoNativo {
  tipo: 'texto' | 'imagen';
  texto?: string;
  uri?: string;
  mime: string;
  origen: 'onCreate' | 'onNewIntent';
}

/* App cerrada: el dato que llegó al arrancar (o null) */
export function obtenerPendiente(): Promise<DatoNativo | null> {
  return CompartidoModule
    ? CompartidoModule.obtenerPendiente()
    : Promise.resolve(null);
}

/* App abierta: escucha los datos nuevos. Devuelve la función para dejar de escuchar */
export function escucharCompartidos(alRecibir: (dato: DatoNativo) => void) {
  const suscripcion = emisor.addListener('datoCompartido', alRecibir);
  return () => suscripcion.remove();
}
