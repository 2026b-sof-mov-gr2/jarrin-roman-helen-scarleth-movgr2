import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  Aviso,
  DatosAviso,
  avisosIniciales,
  estiloPorCategoria,
} from '../constants/datos';

interface AvisosContextType {
  avisos: Aviso[];
  crear: (datos: DatosAviso) => void;
  obtener: (id: string) => Aviso | undefined;
  actualizar: (id: string, cambios: Partial<Aviso>) => void;
  eliminar: (id: string) => void;
}

const AvisosContext = createContext<AvisosContextType | null>(null);

export function AvisosProvider({ children }: { children: ReactNode }) {
  const [avisos, setAvisos] = useState<Aviso[]>(avisosIniciales);

  // CREATE
  const crear = (datos: DatosAviso) => {
    const estilo = estiloPorCategoria(datos.categoria);
    const nuevo: Aviso = {
      ...datos,
      id: Date.now().toString(),
      publicadoPor: 'Tú',
      esMio: true,
      icono: estilo.icono,
      colorIcono: estilo.color,
    };
    setAvisos(prev => [nuevo, ...prev]);
  };

  // READ (uno)
  const obtener = (id: string) => avisos.find(a => a.id === id);

  // UPDATE
  const actualizar = (id: string, cambios: Partial<Aviso>) => {
    setAvisos(prev =>
      prev.map(a => {
        if (a.id !== id) {
          return a;
        }
        const actualizado = { ...a, ...cambios };
        if (cambios.categoria && cambios.categoria !== a.categoria) {
          const estilo = estiloPorCategoria(cambios.categoria);
          actualizado.icono = estilo.icono;
          actualizado.colorIcono = estilo.color;
        }
        return actualizado;
      }),
    );
  };

  // DELETE
  const eliminar = (id: string) => {
    setAvisos(prev => prev.filter(a => a.id !== id));
  };

  return (
    <AvisosContext.Provider
      value={{ avisos, crear, obtener, actualizar, eliminar }}
    >
      {children}
    </AvisosContext.Provider>
  );
}

export function useAvisos() {
  const contexto = useContext(AvisosContext);
  if (!contexto) {
    throw new Error('useAvisos debe usarse dentro de AvisosProvider');
  }
  return contexto;
}
