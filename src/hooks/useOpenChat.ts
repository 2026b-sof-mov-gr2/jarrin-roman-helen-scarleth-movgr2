import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { useChatsContext } from '../context/ChatsContext';
import type { RootStackParamList } from '../navigation';
import type { Chat } from '../types/chat';

/** Abre la conversación y borra su contador de no leídos. */
export function useOpenChat() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { markAsRead } = useChatsContext();

  return useCallback(
    (chat: Chat) => {
      navigation.navigate('Conversation', { chat });
      markAsRead(chat.id);
    },
    [markAsRead, navigation],
  );
}
