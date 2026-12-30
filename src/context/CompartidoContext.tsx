import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import {
  DatoNativo,
  escucharCompartidos,
  obtenerPendiente,
} from '../servicios/compartido';
import { irAEntrantes } from '../navigation/navegacion';

export interface DatoCompartido {
  tipo: 'texto' | 'imagen';
  texto?: string;
  uri?: string;
  mime?: string;
  hora: string;
  origen: 'App cerrada (onCreate)' | 'App abierta (onNewIntent)';
}

interface CompartidoContextType {
  recibido: DatoCompartido | null;
  limpiar: () => void;
}

const CompartidoContext = createContext<CompartidoContextType | null>(null);

export function CompartidoProvider({ children }: { children: ReactNode }) {
  const [recibido, setRecibido] = useState<DatoCompartido | null>(null);

  const procesar = useCallback((dato: DatoNativo) => {
    /* Un solo dato a la vez: texto O imagen (validación de datos) */
    setRecibido({
      tipo: dato.tipo,
      texto: dato.texto,
      uri: dato.uri,
      mime: dato.mime,
      hora: new Date().toLocaleTimeString(),
      origen:
        dato.origen === 'onCreate'
          ? 'App cerrada (onCreate)'
          : 'App abierta (onNewIntent)',
    });
    irAEntrantes();
  }, []);

  useEffect(() => {
    /* Caso 1: la app estaba CERRADA */
    obtenerPendiente()
      .then(dato => dato && procesar(dato))
      .catch(() => {});

    /* Caso 2: la app YA ESTABA ABIERTA */
    return escucharCompartidos(procesar);
  }, [procesar]);

  return (
    <CompartidoContext.Provider
      value={{ recibido, limpiar: () => setRecibido(null) }}
    >
      {children}
    </CompartidoContext.Provider>
  );
}

export function useCompartido() {
  const contexto = useContext(CompartidoContext);
  if (!contexto) {
    throw new Error('useCompartido debe usarse dentro de CompartidoProvider');
  }
  return contexto;
}
