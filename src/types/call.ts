import type { AvatarStyle } from './chat';

export type CallDirection = 'outgoing' | 'incoming' | 'missed';

export interface Call {
  id: string;
  name: string;
  direction: CallDirection;
  isVideo: boolean;
  createdAt: number;
  dateLabel: string;
  avatar: AvatarStyle;
}
