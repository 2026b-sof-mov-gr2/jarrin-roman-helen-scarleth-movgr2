const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

const pad = (value: number) => String(value).padStart(2, '0');

const startOfDay = (timestamp: number) => new Date(timestamp).setHours(0, 0, 0, 0);

function daysAgo(timestamp: number, now: number): number {
  return Math.round((startOfDay(now) - startOfDay(timestamp)) / 86_400_000);
}

export const isSameDay = (a: number, b: number) => startOfDay(a) === startOfDay(b);

/** "8:05 p. m." */
export function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = date.getHours();
  return `${hours % 12 || 12}:${pad(date.getMinutes())} ${hours < 12 ? 'a. m.' : 'p. m.'}`;
}

/** Etiqueta de la lista de chats: hora, "Ayer" o "28/12/2026". */
export function formatChatDate(timestamp: number, now = Date.now()): string {
  const days = daysAgo(timestamp, now);
  if (days === 0) return formatTime(timestamp);
  if (days === 1) return 'Ayer';
  const date = new Date(timestamp);
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

/** Separador de la conversación: "Hoy", "Ayer" o "26 de octubre de 2026". */
export function formatDaySeparator(timestamp: number, now = Date.now()): string {
  const days = daysAgo(timestamp, now);
  if (days === 0) return 'Hoy';
  if (days === 1) return 'Ayer';
  const date = new Date(timestamp);
  return `${date.getDate()} de ${MONTHS[date.getMonth()]} de ${date.getFullYear()}`;
}

/** Lista de llamadas: "Hoy, 6:10 p. m." o "26 de diciembre, 6:10 p. m." */
export function formatCallDate(timestamp: number, now = Date.now()): string {
  const days = daysAgo(timestamp, now);
  const date = new Date(timestamp);
  const day = days === 0 ? 'Hoy' : days === 1 ? 'Ayer' : `${date.getDate()} de ${MONTHS[date.getMonth()]}`;
  return `${day}, ${formatTime(timestamp)}`;
}
