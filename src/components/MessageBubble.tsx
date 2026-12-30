import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, spacing } from '../theme';
import type { Message } from '../types/message';
import { formatTime } from '../utils/dates';
import { Receipt } from './Receipt';

interface MessageBubbleProps {
  message: Message;
  isFirstOfGroup: boolean;
  isHighlighted: boolean;
  onPress?: (id: string) => void;
  onLongPress: (id: string) => void;
}

const NEW_MESSAGE_MS = 1000;

function MessageContent({ message }: { message: Message }) {
  const innerColor = message.isMine ? colors.bubbleMineInner : colors.bubbleOtherInner;

  switch (message.type) {
    case 'text':
      return <Text style={styles.text}>{message.text}</Text>;
    case 'link':
      return (
        <Text style={styles.text}>
          {message.text ? `${message.text}\n` : null}
          <Text style={styles.link}>{message.url}</Text>
        </Text>
      );
    case 'photo':
      return (
        <View style={styles.media}>
          <View style={[styles.photo, { backgroundColor: message.color }]}>
            <MaterialCommunityIcons name="image-outline" size={48} color="rgba(255, 255, 255, 0.6)" />
          </View>
          {message.caption ? <Text style={[styles.text, styles.caption]}>{message.caption}</Text> : null}
        </View>
      );
    case 'document':
      return (
        <View style={[styles.media, styles.document, { backgroundColor: innerColor }]}>
          <MaterialCommunityIcons name="file-document" size={32} color={colors.read} />
          <View style={styles.documentInfo}>
            <Text style={styles.documentName} numberOfLines={1}>
              {message.fileName}
            </Text>
            <Text style={styles.meta}>{`${message.size} • ${message.extension}`}</Text>
          </View>
          <MaterialCommunityIcons name="tray-arrow-down" size={22} color={colors.textSecondary} />
        </View>
      );
  }
}

export const MessageBubble = memo(function MessageBubble({
  message,
  isFirstOfGroup,
  isHighlighted,
  onPress,
  onLongPress,
}: MessageBubbleProps) {
  const { isMine } = message;
  const isMedia = message.type === 'photo' || message.type === 'document';
  const isNew = message.id.includes('-new-') && Date.now() - message.createdAt < NEW_MESSAGE_MS;

  return (
    <Animated.View
      // La lista reutiliza celdas: la key propia hace que solo se anime el mensaje recién enviado.
      key={isNew ? message.id : 'recycled'}
      entering={isNew ? FadeInDown.duration(220) : undefined}
      style={[
        styles.row,
        isMine ? styles.rowMine : styles.rowOther,
        { paddingTop: isFirstOfGroup ? spacing.sm : 2 },
        isHighlighted && styles.highlighted,
      ]}
    >
      <Pressable
        onPress={onPress && (() => onPress(message.id))}
        onLongPress={() => onLongPress(message.id)}
        accessibilityHint="Mantén presionado para destacar"
        style={({ pressed }) => [
          styles.bubble,
          isMine ? styles.bubbleMine : styles.bubbleOther,
          isFirstOfGroup && (isMine ? styles.cornerMine : styles.cornerOther),
          pressed && styles.pressed,
        ]}
      >
        {isFirstOfGroup ? <View style={[styles.tail, isMine ? styles.tailMine : styles.tailOther]} /> : null}
        {message.senderName && isFirstOfGroup ? <Text style={styles.sender}>{message.senderName}</Text> : null}
        <View style={isMedia ? styles.contentMedia : styles.content}>
          <MessageContent message={message} />
          <View style={styles.footer}>
            {message.isStarred ? <MaterialCommunityIcons name="star" size={12} color={colors.textSecondary} /> : null}
            <Text style={styles.meta}>{formatTime(message.createdAt)}</Text>
            {message.receipt ? <Receipt status={message.receipt} size={16} /> : null}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.lg },
  rowMine: { alignItems: 'flex-end' },
  rowOther: { alignItems: 'flex-start' },
  highlighted: { backgroundColor: colors.highlight },
  bubble: { maxWidth: '85%', borderRadius: 16, paddingHorizontal: 10, paddingVertical: 6 },
  bubbleMine: { backgroundColor: colors.bubbleMine },
  bubbleOther: { backgroundColor: colors.bubbleOther },
  cornerMine: { borderTopRightRadius: 0 },
  cornerOther: { borderTopLeftRadius: 0 },
  pressed: { opacity: 0.75 },
  tail: {
    position: 'absolute',
    top: 0,
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderLeftWidth: 8,
    borderRightWidth: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  tailMine: { right: -7, borderTopColor: colors.bubbleMine, borderLeftWidth: 0, borderRightWidth: 8 },
  tailOther: { left: -7, borderTopColor: colors.bubbleOther },
  sender: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  // Si la hora cabe junto a la última palabra se queda en la línea; si no, baja a la derecha.
  content: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', columnGap: spacing.sm },
  contentMedia: { alignItems: 'flex-end' },
  text: { flexShrink: 1, color: colors.text, fontSize: 16, lineHeight: 21 },
  link: { color: colors.read, textDecorationLine: 'underline' },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 3, marginLeft: 'auto' },
  meta: { color: colors.textSecondary, fontSize: 11 },
  media: { width: 248, marginHorizontal: -4, marginBottom: 2 },
  photo: { height: 180, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  caption: { paddingHorizontal: spacing.xs, paddingTop: spacing.xs },
  document: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.sm, borderRadius: 12 },
  documentInfo: { flex: 1 },
  documentName: { color: colors.text, fontSize: 15 },
});
