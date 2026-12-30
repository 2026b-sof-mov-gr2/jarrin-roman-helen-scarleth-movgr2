export type ReceiptStatus = 'sent' | 'delivered' | 'read';

export interface AvatarStyle {
  background: string;
  icon: string;
  /** Simula una foto de perfil; sin él se muestra el ícono genérico. */
  emoji?: string;
}

export interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  lastMessageAt: number;
  /** Texto ya formateado: "10:24 a. m.", "Ayer" o "28/12/2026". */
  dateLabel: string;
  unreadCount: number;
  isGroup: boolean;
  isFavorite: boolean;
  isMuted: boolean;
  /** Solo existe si el último mensaje lo envié yo. */
  receipt?: ReceiptStatus;
  isArchived: boolean;
  avatar: AvatarStyle;
}

export type ChatFilter = 'all' | 'unread' | 'favorites' | 'groups';
