import type { ReceiptStatus } from './chat';

interface BaseMessage {
  id: string;
  createdAt: number;
  isMine: boolean;
  isStarred: boolean;
  /** Solo en grupos y en mensajes recibidos. */
  senderName?: string;
  /** Solo en mensajes enviados por mí. */
  receipt?: ReceiptStatus;
}

export interface TextMessage extends BaseMessage {
  type: 'text';
  text: string;
}
export interface LinkMessage extends BaseMessage {
  type: 'link';
  text: string;
  url: string;
}
export interface PhotoMessage extends BaseMessage {
  type: 'photo';
  color: string;
  caption?: string;
}
export interface DocumentMessage extends BaseMessage {
  type: 'document';
  fileName: string;
  size: string;
  extension: string;
}

export type Message = TextMessage | LinkMessage | PhotoMessage | DocumentMessage;

export type MessageFilter = 'all' | 'starred' | 'links' | 'photos' | 'documents';

/** Lo que dibuja la lista: mensajes y separadores de fecha. */
export type ConversationItem =
  | { kind: 'date'; id: string; label: string }
  | { kind: 'message'; id: string; message: Message; isFirstOfGroup: boolean };
