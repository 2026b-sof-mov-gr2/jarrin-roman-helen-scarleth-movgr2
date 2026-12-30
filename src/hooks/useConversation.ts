import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createMessages } from '../data/messages';
import type { Chat, ReceiptStatus } from '../types/chat';
import type { ConversationItem, Message, MessageFilter } from '../types/message';
import { formatDaySeparator, isSameDay } from '../utils/dates';

const MESSAGE_COUNT = 1000;

const FILTERS: Record<MessageFilter, (message: Message) => boolean> = {
  all: () => true,
  starred: (message) => message.isStarred,
  links: (message) => message.type === 'link',
  photos: (message) => message.type === 'photo',
  documents: (message) => message.type === 'document',
};

const URL_PATTERN = /https?:\/\/\S+/;

/** Intercala los separadores de fecha entre los mensajes. */
function toItems(messages: Message[]): ConversationItem[] {
  const items: ConversationItem[] = [];
  messages.forEach((message, index) => {
    const previous = messages[index - 1];
    const isNewDay = !previous || !isSameDay(previous.createdAt, message.createdAt);
    if (isNewDay) {
      items.push({ kind: 'date', id: `date-${message.id}`, label: formatDaySeparator(message.createdAt) });
    }
    const isFirstOfGroup = isNewDay || previous.isMine !== message.isMine || previous.senderName !== message.senderName;
    items.push({ kind: 'message', id: message.id, message, isFirstOfGroup });
  });
  return items;
}

export function useConversation(chat: Chat) {
  const [messages, setMessages] = useState(() => createMessages(chat, MESSAGE_COUNT));
  const [filter, setFilter] = useState<MessageFilter>('all');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const nextId = useRef(0);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const items = useMemo(() => toItems(messages.filter(FILTERS[filter])), [messages, filter]);
  const matchCount = useMemo(() => messages.filter(FILTERS[filter]).length, [messages, filter]);

  const toggleStar = useCallback((id: string) => {
    setMessages((current) =>
      current.map((message) => (message.id === id ? { ...message, isStarred: !message.isStarred } : message)),
    );
  }, []);

  const send = useCallback(
    (rawText: string) => {
      const text = rawText.trim();
      if (!text) return;

      nextId.current += 1;
      const id = `${chat.id}-new-${nextId.current}`;
      const base = { id, createdAt: Date.now(), isMine: true, isStarred: false, receipt: 'sent' as const };
      const url = text.match(URL_PATTERN)?.[0];
      const message: Message = url
        ? { ...base, type: 'link', url, text: text.replace(url, '').trim() }
        : { ...base, type: 'text', text };

      setFilter('all');
      setMessages((current) => [...current, message]);

      // Sin backend: simula que el mensaje se entrega y luego se lee.
      const setReceipt = (receipt: ReceiptStatus) =>
        setMessages((current) => current.map((item) => (item.id === id ? { ...item, receipt } : item)));
      timers.current.push(
        setTimeout(() => setReceipt('delivered'), 900),
        setTimeout(() => setReceipt('read'), 2200),
      );
    },
    [chat.id],
  );

  return { items, matchCount, filter, setFilter, toggleStar, send };
}
