import type { NavigatorScreenParams } from '@react-navigation/native';
import type { Chat } from './types/chat';

export type TabParamList = {
  Chats: undefined;
  Novedades: undefined;
  Comunidades: undefined;
  Llamadas: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  Conversation: { chat: Chat };
  Archived: undefined;
};
