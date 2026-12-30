import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlashList, type FlashListRef, type ListRenderItemInfo } from '@shopify/flash-list';
import { useCallback, useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ConversationHeader } from '../components/ConversationHeader';
import { DateSeparator } from '../components/DateSeparator';
import { FilterChips, type FilterOption } from '../components/FilterChips';
import { MessageBubble } from '../components/MessageBubble';
import { MessageComposer } from '../components/MessageComposer';
import { useConversation } from '../hooks/useConversation';
import { useKeyboardVisible } from '../hooks/useKeyboardVisible';
import type { RootStackParamList } from '../navigation';
import { colors, spacing } from '../theme';
import type { ConversationItem, MessageFilter } from '../types/message';

const HIGHLIGHT_MS = 1800;

const FILTERS: FilterOption<MessageFilter>[] = [
  { value: 'all', label: 'Todos' },
  { value: 'starred', label: 'Destacados' },
  { value: 'links', label: 'Enlaces' },
  { value: 'photos', label: 'Fotos' },
  { value: 'documents', label: 'Documentos' },
];

const keyExtractor = (item: ConversationItem) => item.id;

/** Separa las celdas por forma, para que la lista recicle cada una con otra parecida. */
const getItemType = (item: ConversationItem) => (item.kind === 'date' ? 'date' : item.message.type);

export function ConversationScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'Conversation'>) {
  const { chat } = route.params;
  const insets = useSafeAreaInsets();
  const isKeyboardVisible = useKeyboardVisible();
  const listRef = useRef<FlashListRef<ConversationItem>>(null);
  const { items, matchCount, filter, setFilter, toggleStar, send } = useConversation(chat);

  // Mensaje que se tocó dentro de un filtro y hay que mostrar en su contexto.
  const [targetId, setTargetId] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightedId) return undefined;
    const timer = setTimeout(() => setHighlightedId(null), HIGHLIGHT_MS);
    return () => clearTimeout(timer);
  }, [highlightedId]);

  const handleSelectFilter = useCallback(
    (value: MessageFilter) => {
      setTargetId(null);
      setFilter(value);
    },
    [setFilter],
  );

  const handleShowInChat = useCallback(
    (id: string) => {
      setTargetId(id);
      setHighlightedId(id);
      setFilter('all');
    },
    [setFilter],
  );

  const handleSend = useCallback(
    (text: string) => {
      setTargetId(null);
      send(text);
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    },
    [send],
  );

  const isFiltering = filter !== 'all';

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ConversationItem>) =>
      item.kind === 'date' ? (
        <DateSeparator label={item.label} />
      ) : (
        <MessageBubble
          message={item.message}
          isFirstOfGroup={item.isFirstOfGroup}
          isHighlighted={item.id === highlightedId}
          onPress={isFiltering ? handleShowInChat : undefined}
          onLongPress={toggleStar}
        />
      ),
    [handleShowInChat, highlightedId, isFiltering, toggleStar],
  );

  const targetIndex = targetId && !isFiltering ? items.findIndex((item) => item.id === targetId) : -1;

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.screen, { paddingTop: insets.top }]}>
      <ConversationHeader chat={chat} onBack={navigation.goBack} />
      <View style={styles.filters}>
        <FilterChips options={FILTERS} selected={filter} onSelect={handleSelectFilter} />
        {isFiltering ? (
          <Animated.Text entering={FadeIn} style={styles.hint}>
            {`${matchCount} ${matchCount === 1 ? 'resultado' : 'resultados'} · Toca uno para verlo en el chat`}
          </Animated.Text>
        ) : null}
      </View>

      <Animated.View key={`${filter}-${targetId}`} entering={FadeIn.duration(200)} style={styles.list}>
        <FlashList
          ref={listRef}
          data={items}
          extraData={highlightedId}
          keyExtractor={keyExtractor}
          getItemType={getItemType}
          renderItem={renderItem}
          initialScrollIndex={targetIndex >= 0 ? Math.max(targetIndex - 2, 0) : undefined}
          maintainVisibleContentPosition={{
            startRenderingFromBottom: targetIndex < 0,
            autoscrollToBottomThreshold: 0.2,
          }}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={<Text style={styles.empty}>No hay mensajes de este tipo</Text>}
        />
      </Animated.View>

      <View style={{ paddingBottom: isKeyboardVisible ? 0 : insets.bottom }}>
        <MessageComposer onSend={handleSend} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  filters: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  hint: { paddingHorizontal: spacing.lg, color: colors.textSecondary, fontSize: 12 },
  list: { flex: 1, backgroundColor: colors.chatBackground },
  listContent: { paddingBottom: spacing.sm },
  empty: { marginTop: 48, textAlign: 'center', color: colors.textSecondary, fontSize: 14 },
});
