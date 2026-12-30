import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { CHATS } from '../data/chats';
import type { Chat } from '../types/chat';

interface ChatsContextValue {
  chats: Chat[];
  archivedChats: Chat[];
  unreadTotal: number;
  markAsRead: (id: string) => void;
}

const ChatsContext = createContext<ChatsContextValue | null>(null);

/** Estado compartido: lo usan la lista, los archivados y el contador de la barra inferior. */
export function ChatsProvider({ children }: { children: ReactNode }) {
  const [allChats, setAllChats] = useState(CHATS);

  const markAsRead = useCallback((id: string) => {
    setAllChats((current) =>
      current.map((chat) => (chat.id === id && chat.unreadCount > 0 ? { ...chat, unreadCount: 0 } : chat)),
    );
  }, []);

  const value = useMemo(() => {
    const chats = allChats.filter((chat) => !chat.isArchived);
    return {
      chats,
      archivedChats: allChats.filter((chat) => chat.isArchived),
      unreadTotal: chats.filter((chat) => chat.unreadCount > 0).length,
      markAsRead,
    };
  }, [allChats, markAsRead]);

  return <ChatsContext.Provider value={value}>{children}</ChatsContext.Provider>;
}

export function useChatsContext(): ChatsContextValue {
  const value = useContext(ChatsContext);
  if (!value) throw new Error('useChatsContext debe usarse dentro de ChatsProvider');
  return value;
}
