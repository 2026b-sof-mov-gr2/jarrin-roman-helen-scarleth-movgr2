import type { Chat } from '../types/chat';
import type { Message } from '../types/message';
import { pick } from './random';

const TEXTS = [
  'Hola, ¿cómo vas?',
  'Bien, terminando el taller 😅',
  'Yo todavía no empiezo la parte de las listas, ¿me explicas cómo hiciste para que el scroll no se trabe?',
  'Claro, usa FlashList y no un ScrollView',
  'Ahh ya entendí',
  '¿Nos reunimos hoy en la biblioteca?',
  'Dale, a las 4',
  'Listo 👍',
  'No te olvides de llevar el cargador',
  'Jajaja siempre se me queda',
  'El profe dijo que lo más importante es la parte visual, así que revisa bien los colores y los espacios.',
  'Ok',
  'Gracias por la ayuda 🙌',
];
const LINKS = [
  { text: 'Mira la documentación de las listas', url: 'https://reactnative.dev/docs/flatlist' },
  { text: 'Aquí explican FlashList', url: 'https://shopify.github.io/flash-list' },
  { text: 'Con esto hice las animaciones', url: 'https://docs.swmansion.com/react-native-reanimated' },
];
const DOCUMENTS = [
  { fileName: 'Taller de UI.pdf', size: '295 kB', extension: 'PDF' },
  { fileName: 'Informe final.docx', size: '18 kB', extension: 'DOCX' },
  { fileName: 'Notas del curso.xlsx', size: '42 kB', extension: 'XLSX' },
  { fileName: 'Presentación.pptx', size: '1,2 MB', extension: 'PPTX' },
];
const PHOTO_COLORS = ['#3B5B6D', '#6D4B3B', '#4B6D3B', '#5B3B6D'];
const CAPTIONS = ['Así quedó', undefined, 'Foto de la pizarra', undefined];
const SENDERS = ['Andrea', 'Carlos', 'Daniela', 'Esteban'];

/** Crea una conversación ficticia, del mensaje más antiguo al más reciente. */
export function createMessages(chat: Chat, count: number): Message[] {
  const messages: Message[] = [];
  let createdAt = chat.lastMessageAt;

  for (let age = 0; age < count; age += 1) {
    const isMine = age === 0 ? chat.receipt !== undefined : Math.floor(age / 2) % 2 === 0;
    const base = {
      id: `${chat.id}-message-${age}`,
      createdAt,
      isMine,
      isStarred: age % 29 === 5,
      senderName: chat.isGroup && !isMine ? pick(SENDERS, Math.floor(age / 4)) : undefined,
      receipt: isMine ? (age === 0 ? chat.receipt : ('read' as const)) : undefined,
    };

    if (age === 0) messages.push({ ...base, type: 'text', text: chat.lastMessage });
    else if (age % 23 === 9) messages.push({ ...base, type: 'document', ...pick(DOCUMENTS, Math.floor(age / 23)) });
    else if (age % 17 === 6) messages.push({ ...base, type: 'link', ...pick(LINKS, Math.floor(age / 17)) });
    else if (age % 19 === 12) {
      const index = Math.floor(age / 19);
      messages.push({ ...base, type: 'photo', color: pick(PHOTO_COLORS, index), caption: pick(CAPTIONS, index) });
    } else messages.push({ ...base, type: 'text', text: pick(TEXTS, count - age) });

    // Pocos minutos entre mensajes y un salto de varias horas cada 12.
    createdAt -= age % 12 === 11 ? 19 * 3_600_000 : (1 + (age % 5)) * 60_000;
  }

  return messages.reverse();
}
