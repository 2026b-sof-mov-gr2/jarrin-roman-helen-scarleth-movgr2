import { useEffect, useMemo, useState } from 'react';
import { useChatsContext } from '../context/ChatsContext';
import type { Chat, ChatFilter } from '../types/chat';
import { normalize } from '../utils/text';

const FAKE_LOADING_MS = 900;

const FILTERS: Record<ChatFilter, (chat: Chat) => boolean> = {
  all: () => true,
  unread: (chat) => chat.unreadCount > 0,
  favorites: (chat) => chat.isFavorite,
  groups: (chat) => chat.isGroup,
};

export function useChats() {
  const { chats: allChats, archivedChats, unreadTotal } = useChatsContext();
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<ChatFilter>('all');
  const [query, setQuery] = useState('');

  // No hay backend: esta espera solo permite mostrar el estado de carga.
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), FAKE_LOADING_MS);
    return () => clearTimeout(timer);
  }, []);

  const chats = useMemo(() => {
    const search = normalize(query.trim());
    return allChats.filter(
      (chat) =>
        FILTERS[filter](chat) &&
        (normalize(chat.name).includes(search) || normalize(chat.lastMessage).includes(search)),
    );
  }, [allChats, filter, query]);

  return { chats, isLoading, filter, setFilter, query, setQuery, unreadTotal, archivedCount: archivedChats.length };
}
