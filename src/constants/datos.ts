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
  senas?: string;
  notificacion?: string;
}

export const avisos: Aviso[] = [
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

export const buscarAviso = (id: string) =>
  avisos.find(a => a.id === id) ?? avisos[0];
