import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import type { Chat } from '../types/chat';
import { Avatar } from './Avatar';
import { Receipt } from './Receipt';

interface ChatRowProps {
  chat: Chat;
  onPress: (chat: Chat) => void;
}

/** memo evita volver a dibujar las filas cuyo chat no cambió. */
export const ChatRow = memo(function ChatRow({ chat, onPress }: ChatRowProps) {
  const hasUnread = chat.unreadCount > 0;

  return (
    <Pressable
      onPress={() => onPress(chat)}
      android_ripple={{ color: colors.surface }}
      accessibilityRole="button"
      style={styles.row}
    >
      <Avatar avatar={chat.avatar} isGroup={chat.isGroup} />
      <View style={styles.body}>
        <View style={styles.line}>
          <Text style={styles.name} numberOfLines={1}>
            {chat.name}
          </Text>
          <Text style={[styles.date, hasUnread && styles.dateUnread]}>{chat.dateLabel}</Text>
        </View>
        <View style={styles.line}>
          {chat.receipt ? <Receipt status={chat.receipt} /> : null}
          <Text style={styles.message} numberOfLines={1}>
            {chat.lastMessage}
          </Text>
          {chat.isMuted ? (
            <MaterialCommunityIcons name="bell-off-outline" size={18} color={colors.textSecondary} />
          ) : null}
          {hasUnread ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{chat.unreadCount}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  body: { flex: 1, gap: 2 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 22 },
  name: { flex: 1, color: colors.text, fontSize: 16, fontWeight: '500' },
  date: { color: colors.textSecondary, fontSize: 12 },
  dateUnread: { color: colors.primary, fontWeight: '500' },
  message: { flex: 1, color: colors.textSecondary, fontSize: 14 },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  badgeText: { color: colors.onPrimary, fontSize: 12, fontWeight: '600' },
});
