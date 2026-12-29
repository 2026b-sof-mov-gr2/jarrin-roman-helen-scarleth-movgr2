import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { Aviso, DatosAviso, estiloPorCategoria } from '../constants/datos';
import { OrigenDatos, RepositorioAvisos } from '../almacenamiento/repositorio';
import { repositorioSQL } from '../almacenamiento/sqlite';
import { repositorioNoSQL } from '../almacenamiento/nosql';
import { guardarSecreto, recuperarSecreto } from '../almacenamiento/secretos';

const repositorios: Record<OrigenDatos, RepositorioAvisos> = {
  sql: repositorioSQL,
  nosql: repositorioNoSQL,
};

const LLAVE_ORIGEN = 'origen_datos';

interface AvisosContextType {
  avisos: Aviso[];
  origen: OrigenDatos;
  cargando: boolean;
  cambiarOrigen: (origen: OrigenDatos) => void;
  crear: (datos: DatosAviso) => Promise<void>;
  obtener: (id: string) => Aviso | undefined;
  actualizar: (id: string, cambios: Partial<Aviso>) => Promise<void>;
  eliminar: (id: string) => Promise<void>;
}

const AvisosContext = createContext<AvisosContextType | null>(null);

export function AvisosProvider({ children }: { children: ReactNode }) {
  const [origen, setOrigen] = useState<OrigenDatos | null>(null);
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const [cargando, setCargando] = useState(true);

  const activo: OrigenDatos = origen ?? 'sql';
  const repositorio = repositorios[activo];

  /* 1. Al abrir la app: leer la posición del switch guardada en SharedPreferences */
  useEffect(() => {
    recuperarSecreto('sharedPreferences', LLAVE_ORIGEN)
      .then(valor => setOrigen(valor === 'nosql' ? 'nosql' : 'sql'))
      .catch(() => setOrigen('sql'));
  }, []);

  /* 2. READ: leer la lista completa del almacenamiento indicado */
  const recargar = useCallback(async (o: OrigenDatos) => {
    setCargando(true);
    try {
      await repositorios[o].inicializar();
      setAvisos(await repositorios[o].listar());
    } catch (e) {
      console.warn(`Error leyendo avisos de ${repositorios[o].nombre}`, e);
      setAvisos([]);
    } finally {
      setCargando(false);
    }
  }, []);

  /* 3. Cada vez que cambia el switch, la lista se recarga desde la otra base */
  useEffect(() => {
    if (origen) {
      recargar(origen);
    }
  }, [origen, recargar]);

  const cambiarOrigen = (nuevo: OrigenDatos) => {
    setAvisos([]);
    setOrigen(nuevo);
    guardarSecreto('sharedPreferences', LLAVE_ORIGEN, nuevo).catch(() => {});
  };

  /* CREATE */
  const crear = async (datos: DatosAviso) => {
    const estilo = estiloPorCategoria(datos.categoria);
    const nuevo: Aviso = {
      ...datos,
      id: Date.now().toString(),
      publicadoPor: 'Tú',
      esMio: true,
      icono: estilo.icono,
      colorIcono: estilo.color,
    };
    await repositorio.insertar(nuevo);
    await recargar(activo);
  };

  /* READ (uno) */
  const obtener = (id: string) => avisos.find(a => a.id === id);

  /* UPDATE */
  const actualizar = async (id: string, cambios: Partial<Aviso>) => {
    const actual = avisos.find(a => a.id === id);
    if (!actual) {
      return;
    }
    const actualizado: Aviso = { ...actual, ...cambios };
    if (cambios.categoria && cambios.categoria !== actual.categoria) {
      const estilo = estiloPorCategoria(cambios.categoria);
      actualizado.icono = estilo.icono;
      actualizado.colorIcono = estilo.color;
    }
    await repositorio.actualizar(actualizado);
    await recargar(activo);
  };

  /* DELETE */
  const eliminar = async (id: string) => {
    await repositorio.eliminar(id);
    await recargar(activo);
  };

  return (
    <AvisosContext.Provider
      value={{
        avisos,
        origen: activo,
        cargando,
        cambiarOrigen,
        crear,
        obtener,
        actualizar,
        eliminar,
      }}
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
