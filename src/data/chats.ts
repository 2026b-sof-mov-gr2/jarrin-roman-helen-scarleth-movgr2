import type { Chat, ReceiptStatus } from '../types/chat';
import { formatChatDate } from '../utils/dates';
import { createAvatar } from './avatars';
import { pick } from './random';

const FIRST_NAMES = [
  'Andrea',
  'Carlos',
  'Daniela',
  'Esteban',
  'Gabriela',
  'Javier',
  'Karla',
  'Luis',
  'María José',
  'Nicolás',
  'Paola',
  'Ricardo',
  'Sofía',
  'Tomás',
  'Valeria',
];
const LAST_NAMES = [
  'Andrade',
  'Benítez',
  'Cárdenas',
  'Dávila',
  'Espinosa',
  'Flores',
  'Guerrero',
  'Hidalgo',
  'Jácome',
  'López',
  'Mora',
];
const GROUPS = [
  'Apps Móviles GR1',
  'Familia',
  'Fútbol de los jueves',
  'Proyecto final',
  'Compañeros de tesis',
  'Viaje a la playa',
  'Vecinos del edificio',
];
const MESSAGES = [
  'Listo, nos vemos mañana',
  '¿Ya subiste el taller?',
  'Te mando el documento en un rato',
  'Jajaja no puede ser',
  'La reunión es a las 5, por favor lleguen puntuales',
  'Gracias por la ayuda 🙌',
  '¿A qué hora sales?',
  'Revisa el enlace que te pasé ayer',
  'Perfecto 👍',
];
const RECEIPTS: ReceiptStatus[] = ['sent', 'delivered', 'read'];

function createLastMessageAt(index: number, now: number): number {
  if (index < 6) return now - index * 7 * 60_000;
  const daysAgo = index < 12 ? 1 : 2 + Math.floor((index - 12) / 4);
  const date = new Date(now);
  date.setDate(date.getDate() - daysAgo);
  date.setHours(21 - (index % 12), (index * 13) % 60, 0, 0);
  return date.getTime();
}

/** Genera chats ficticios y repetibles: el mismo índice da siempre el mismo chat. */
export function createChats(count: number, now: number = Date.now()): Chat[] {
  return Array.from({ length: count }, (_, index) => {
    const lastMessageAt = createLastMessageAt(index, now);
    const isGroup = index % 4 === 0;
    const unreadCount = index % 3 === 0 ? ((index * 7) % 160) + 1 : 0;
    const groupNumber = Math.floor(index / 4);
    const groupSuffix = groupNumber >= GROUPS.length ? ` ${Math.floor(groupNumber / GROUPS.length) + 1}` : '';
    return {
      id: `chat-${index}`,
      name: isGroup
        ? pick(GROUPS, groupNumber) + groupSuffix
        : `${pick(FIRST_NAMES, index)} ${pick(LAST_NAMES, index)}`,
      lastMessage: pick(MESSAGES, index * 5 + 1),
      lastMessageAt,
      dateLabel: formatChatDate(lastMessageAt, now),
      unreadCount,
      isGroup,
      isFavorite: index % 9 === 1,
      isMuted: index % 6 === 0,
      receipt: unreadCount === 0 && index % 2 === 0 ? pick(RECEIPTS, index / 2) : undefined,
      isArchived: index === 40 || index === 57,
      avatar: createAvatar(index),
    };
  });
}

export const CHATS = createChats(200);
