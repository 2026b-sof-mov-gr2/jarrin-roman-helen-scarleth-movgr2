import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import type { Chat } from '../types/chat';
import { Avatar } from './Avatar';
import { PressableScale } from './PressableScale';

interface ConversationHeaderProps {
  chat: Chat;
  onBack: () => void;
}

export function ConversationHeader({ chat, onBack }: ConversationHeaderProps) {
  return (
    <View style={styles.header}>
      <PressableScale onPress={onBack} hitSlop={12} accessibilityLabel="Volver">
        <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
      </PressableScale>
      <Avatar avatar={chat.avatar} isGroup={chat.isGroup} size={36} />
      <Text style={styles.name} numberOfLines={1}>
        {chat.name}
      </Text>
      <MaterialCommunityIcons name="video-outline" size={26} color={colors.text} />
      <MaterialCommunityIcons name="phone-outline" size={23} color={colors.text} />
      <MaterialCommunityIcons name="dots-vertical" size={24} color={colors.text} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: 60, flexDirection: 'row', alignItems: 'center', gap: spacing.lg, paddingHorizontal: spacing.lg },
  name: { flex: 1, color: colors.text, fontSize: 18, fontWeight: '500' },
});
