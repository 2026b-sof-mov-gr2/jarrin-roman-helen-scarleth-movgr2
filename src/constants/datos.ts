export type Estado = 'Perdido' | 'Encontrado';
export type Ubicacion = 'Lo tengo yo' | 'En la oficina';

export interface Aviso {
  id: string;
  objeto: string;
  categoria: string;
  lugar: string;
  fecha: string;
  estado: Estado;
  ubicacion?: Ubicacion;
  publicadoPor: string;
  esMio: boolean;
  icono: string;
  colorIcono: string;
  pregunta?: string;
  respuesta?: string;
  senas?: string;
  notificacion?: string;
}

/* Lo que el formulario entrega al guardar */
export type DatosAviso = Pick<
  Aviso,
  | 'estado'
  | 'objeto'
  | 'categoria'
  | 'lugar'
  | 'fecha'
  | 'ubicacion'
  | 'pregunta'
  | 'respuesta'
  | 'senas'
>;

/* Ícono y color de cada categoría */
const estilos: Record<string, { icono: string; color: string }> = {
  Electrónicos: { icono: 'cellphone', color: '#5C7CFA' },
  Documentos: { icono: 'card-account-details', color: '#F59F00' },
  Accesorios: { icono: 'bag-personal', color: '#3B5BDB' },
  Ropa: { icono: 'tshirt-crew', color: '#E64980' },
  Otros: { icono: 'package-variant', color: '#868E96' },
};

export const categorias = Object.keys(estilos);
export const estiloPorCategoria = (categoria: string) =>
  estilos[categoria] ?? estilos.Otros;

export const fechaHoy = () => {
  const d = new Date();
  const dia = String(d.getDate()).padStart(2, '0');
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  return `${dia}/${mes}/${d.getFullYear()}`;
};

export const avisosIniciales: Aviso[] = [
  {
    id: '1',
    objeto: 'Mochila universitaria',
    categoria: 'Accesorios',
    lugar: 'Biblioteca Central',
    fecha: '04/11/2026',
    estado: 'Perdido',
    publicadoPor: 'Tú',
    esMio: true,
    icono: 'bag-personal',
    colorIcono: '#3B5BDB',
    senas: 'Llavero de pulpo, cuaderno de Cálculo',
    notificacion: '¡Lo encontraron!',
  },
  {
    id: '2',
    objeto: 'Celular Samsung',
    categoria: 'Electrónicos',
    lugar: 'Cafetería',
    fecha: '05/11/2026',
    estado: 'Encontrado',
    ubicacion: 'En la oficina',
    publicadoPor: 'Andrea',
    esMio: false,
    icono: 'cellphone',
    colorIcono: '#2B2B3C',
    pregunta: '¿Qué fondo de pantalla tiene?',
    respuesta: 'Una playa',
  },
  {
    id: '3',
    objeto: 'Carnet estudiantil',
    categoria: 'Documentos',
    lugar: 'Aula 101',
    fecha: '03/11/2026',
    estado: 'Encontrado',
    ubicacion: 'Lo tengo yo',
    publicadoPor: 'Sofía',
    esMio: false,
    icono: 'card-account-details',
    colorIcono: '#F59F00',
    pregunta: '¿De qué color es la funda?',
    respuesta: 'Azul',
  },
  {
    id: '4',
    objeto: 'Audífonos blancos',
    categoria: 'Electrónicos',
    lugar: 'Gimnasio',
    fecha: '06/11/2026',
    estado: 'Encontrado',
    ubicacion: 'Lo tengo yo',
    publicadoPor: 'Tú',
    esMio: true,
    icono: 'headphones',
    colorIcono: '#868E96',
    pregunta: '¿Qué tiene grabado el estuche?',
    respuesta: 'Un rayo',
    notificacion: '1 solicitud',
  },
  {
    id: '5',
    objeto: 'Calculadora Casio',
    categoria: 'Electrónicos',
    lugar: 'Laboratorio 3',
    fecha: '07/11/2026',
    estado: 'Perdido',
    publicadoPor: 'Valentina',
    esMio: false,
    icono: 'calculator-variant',
    colorIcono: '#D6336C',
    senas: 'Nombre "Vale" escrito con marcador en la tapa',
  },
];
