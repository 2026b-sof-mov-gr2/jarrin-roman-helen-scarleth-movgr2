import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from './types';

export const navegacionRef = createNavigationContainerRef<RootStackParamList>();

let pendiente = false;

/* Abre "Intents nativos" en la pestaña Entrantes */
export function irAEntrantes() {
  if (navegacionRef.isReady()) {
    navegacionRef.navigate('Intents', { pestana: 'entrantes' });
  } else {
    pendiente = true; // la navegación aún no está lista (arranque en frío)
  }
}

/* Se llama cuando la navegación termina de cargar */
export function alEstarListo() {
  if (pendiente) {
    pendiente = false;
    irAEntrantes();
  }
}
