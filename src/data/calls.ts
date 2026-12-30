import type { Call, CallDirection } from '../types/call';
import { formatCallDate } from '../utils/dates';
import { CHATS } from './chats';
import { pick } from './random';

const DIRECTIONS: CallDirection[] = ['outgoing', 'incoming', 'incoming', 'outgoing', 'outgoing', 'missed', 'outgoing'];
const CONTACTS = CHATS.filter((chat) => !chat.isGroup).slice(0, 23);

export function createCalls(count: number, now: number = Date.now()): Call[] {
  return Array.from({ length: count }, (_, index) => {
    const contact = pick(CONTACTS, index * 5);
    const createdAt = now - (index * 7 + 1) * 3_600_000 - ((index * 17) % 60) * 60_000;
    return {
      id: `call-${index}`,
      name: contact.name,
      direction: pick(DIRECTIONS, index),
      isVideo: index % 6 === 4,
      createdAt,
      dateLabel: formatCallDate(createdAt, now),
      avatar: contact.avatar,
    };
  });
}

export const CALLS = createCalls(100);
