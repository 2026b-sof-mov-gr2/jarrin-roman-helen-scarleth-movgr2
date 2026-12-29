import { Aviso } from '../constants/datos';

export type OrigenDatos = 'sql' | 'nosql';

/* Las dos bases cumplen el mismo "contrato": el resto de la app no sabe cuál usa */
export interface RepositorioAvisos {
  nombre: string;
  inicializar(): Promise<void>;
  listar(): Promise<Aviso[]>;
  insertar(aviso: Aviso): Promise<void>;
  actualizar(aviso: Aviso): Promise<void>;
  eliminar(id: string): Promise<void>;
}
