import { createMMKV } from 'react-native-mmkv';
import { Aviso, avisosIniciales } from '../constants/datos';
import { RepositorioAvisos } from './repositorio';

const almacen = createMMKV({ id: 'objetos-perdidos-nosql' });

const PREFIJO = 'aviso:';
const LLAVE_SEMILLA = 'meta:semilla';

/* Cada aviso es un documento JSON con su propia llave: "aviso:5" → { ... } */
interface Documento extends Aviso {
  creadoEn: number;
}

const leer = (id: string): Documento | null => {
  const json = almacen.getString(PREFIJO + id);
  return json ? (JSON.parse(json) as Documento) : null;
};

const escribir = (doc: Documento) =>
  almacen.set(PREFIJO + doc.id, JSON.stringify(doc));

async function inicializar() {
  if (almacen.getBoolean(LLAVE_SEMILLA)) {
    return;
  }
  const base = Date.now();
  avisosIniciales.forEach((a, i) => escribir({ ...a, creadoEn: base - i }));
  almacen.set(LLAVE_SEMILLA, true);
}

async function listar() {
  return almacen
    .getAllKeys()
    .filter(llave => llave.startsWith(PREFIJO))
    .map(llave => JSON.parse(almacen.getString(llave) ?? '{}') as Documento)
    .sort((a, b) => b.creadoEn - a.creadoEn);
}

async function insertar(a: Aviso) {
  escribir({ ...a, creadoEn: Date.now() });
}

async function actualizar(a: Aviso) {
  const anterior = leer(a.id);
  escribir({ ...a, creadoEn: anterior?.creadoEn ?? Date.now() });
}

async function eliminar(id: string) {
  almacen.remove(PREFIJO + id);
}

export const repositorioNoSQL: RepositorioAvisos = {
  nombre: 'MMKV',
  inicializar,
  listar,
  insertar,
  actualizar,
  eliminar,
};
