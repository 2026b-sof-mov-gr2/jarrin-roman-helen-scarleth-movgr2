import { open } from '@op-engineering/op-sqlite';
import { Aviso, avisosIniciales } from '../constants/datos';
import { RepositorioAvisos } from './repositorio';

const db = open({ name: 'objetos_perdidos.sqlite' });

const COLUMNAS =
  'id, objeto, categoria, lugar, fecha, estado, ubicacion, publicado_por, es_mio, ' +
  'icono, color_icono, pregunta, respuesta, senas, notificacion, creado_en';
const MARCADORES = Array(16).fill('?').join(', ');

/* Aviso (objeto de la app) → fila de la tabla */
const aFila = (a: Aviso, creadoEn: number) => [
  a.id,
  a.objeto,
  a.categoria,
  a.lugar,
  a.fecha,
  a.estado,
  a.ubicacion ?? null,
  a.publicadoPor,
  a.esMio ? 1 : 0,
  a.icono,
  a.colorIcono,
  a.pregunta ?? null,
  a.respuesta ?? null,
  a.senas ?? null,
  a.notificacion ?? null,
  creadoEn,
];

/* Fila de la tabla → Aviso */
const deFila = (f: Record<string, any>): Aviso => ({
  id: String(f.id),
  objeto: f.objeto,
  categoria: f.categoria,
  lugar: f.lugar,
  fecha: f.fecha,
  estado: f.estado,
  ubicacion: f.ubicacion ?? undefined,
  publicadoPor: f.publicado_por,
  esMio: Number(f.es_mio) === 1,
  icono: f.icono,
  colorIcono: f.color_icono,
  pregunta: f.pregunta ?? undefined,
  respuesta: f.respuesta ?? undefined,
  senas: f.senas ?? undefined,
  notificacion: f.notificacion ?? undefined,
});

let listo = false;

async function inicializar() {
  if (listo) {
    return;
  }

  await db.execute(`
    CREATE TABLE IF NOT EXISTS avisos (
      id             TEXT PRIMARY KEY NOT NULL,
      objeto         TEXT NOT NULL,
      categoria      TEXT NOT NULL,
      lugar          TEXT NOT NULL,
      fecha          TEXT NOT NULL,
      estado         TEXT NOT NULL CHECK (estado IN ('Perdido', 'Encontrado')),
      ubicacion      TEXT,
      publicado_por  TEXT NOT NULL,
      es_mio         INTEGER NOT NULL,
      icono          TEXT NOT NULL,
      color_icono    TEXT NOT NULL,
      pregunta       TEXT,
      respuesta      TEXT,
      senas          TEXT,
      notificacion   TEXT,
      creado_en      INTEGER NOT NULL
    )
  `);
  await db.execute(
    'CREATE TABLE IF NOT EXISTS meta (clave TEXT PRIMARY KEY NOT NULL, valor TEXT NOT NULL)',
  );

  /* Datos de ejemplo solo la primera vez */
  const { rows } = await db.execute('SELECT valor FROM meta WHERE clave = ?', [
    'semilla',
  ]);
  if (!rows || rows.length === 0) {
    const base = Date.now();
    for (let i = 0; i < avisosIniciales.length; i++) {
      await db.execute(
        `INSERT INTO avisos (${COLUMNAS}) VALUES (${MARCADORES})`,
        aFila(avisosIniciales[i], base - i),
      );
    }
    await db.execute('INSERT INTO meta (clave, valor) VALUES (?, ?)', [
      'semilla',
      '1',
    ]);
  }

  listo = true;
}

async function listar() {
  const { rows } = await db.execute(
    `SELECT ${COLUMNAS} FROM avisos ORDER BY creado_en DESC`,
  );
  return (rows ?? []).map(f => deFila(f as Record<string, any>));
}

async function insertar(a: Aviso) {
  await db.execute(
    `INSERT INTO avisos (${COLUMNAS}) VALUES (${MARCADORES})`,
    aFila(a, Date.now()),
  );
}

async function actualizar(a: Aviso) {
  await db.execute(
    `UPDATE avisos SET
       objeto = ?, categoria = ?, lugar = ?, fecha = ?, estado = ?, ubicacion = ?,
       icono = ?, color_icono = ?, pregunta = ?, respuesta = ?, senas = ?, notificacion = ?
     WHERE id = ?`,
    [
      a.objeto,
      a.categoria,
      a.lugar,
      a.fecha,
      a.estado,
      a.ubicacion ?? null,
      a.icono,
      a.colorIcono,
      a.pregunta ?? null,
      a.respuesta ?? null,
      a.senas ?? null,
      a.notificacion ?? null,
      a.id,
    ],
  );
}

async function eliminar(id: string) {
  await db.execute('DELETE FROM avisos WHERE id = ?', [id]);
}

export const repositorioSQL: RepositorioAvisos = {
  nombre: 'SQLite',
  inicializar,
  listar,
  insertar,
  actualizar,
  eliminar,
};
