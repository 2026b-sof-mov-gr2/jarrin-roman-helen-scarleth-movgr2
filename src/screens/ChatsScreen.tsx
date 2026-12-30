import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list';
import { useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChatListSkeleton } from '../components/ChatListSkeleton';
import { ChatRow } from '../components/ChatRow';
import { FilterChips, type FilterOption } from '../components/FilterChips';
import { FloatingButton } from '../components/FloatingButton';
import { StatusAvatar } from '../components/StatusAvatar';
import { createAvatar } from '../data/avatars';
import { useChats } from '../hooks/useChats';
import { useOpenChat } from '../hooks/useOpenChat';
import type { RootStackParamList } from '../navigation';
import { colors, spacing } from '../theme';
import type { Chat, ChatFilter } from '../types/chat';

const STATUS_AVATARS = [0, 2, 3].map(createAvatar);

const keyExtractor = (chat: Chat) => chat.id;

export function ChatsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { chats, isLoading, filter, setFilter, query, setQuery, unreadTotal, archivedCount } = useChats();

  const filters = useMemo<FilterOption<ChatFilter>[]>(
    () => [
      { value: 'all', label: 'Todos' },
      { value: 'unread', label: 'No leídos', count: unreadTotal },
      { value: 'favorites', label: 'Favoritos' },
      { value: 'groups', label: 'Grupos' },
    ],
    [unreadTotal],
  );

  const handleOpenChat = useOpenChat();

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Chat>) => <ChatRow chat={item} onPress={handleOpenChat} />,
    [handleOpenChat],
  );

  const archivedRow = (
    <Pressable
      onPress={() => navigation.navigate('Archived')}
      android_ripple={{ color: colors.surface }}
      accessibilityRole="button"
      style={styles.archived}
    >
      <View style={styles.archivedIcon}>
        <MaterialCommunityIcons name="archive-arrow-down-outline" size={22} color={colors.textSecondary} />
      </View>
      <Text style={styles.archivedLabel}>Archivados</Text>
      <Text style={styles.archivedCount}>{archivedCount}</Text>
    </Pressable>
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.statuses}>
          {STATUS_AVATARS.map((avatar, index) => (
            <View key={index} style={index > 0 && styles.statusOverlap}>
              <StatusAvatar avatar={avatar} size={26} />
            </View>
          ))}
        </View>
        <MaterialCommunityIcons name="dots-vertical" size={24} color={colors.text} style={styles.menu} />
      </View>

      <View style={styles.search}>
        <MaterialCommunityIcons name="magnify" size={24} color={colors.textSecondary} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Preguntar a Meta AI o buscar"
          placeholderTextColor={colors.textSecondary}
          selectionColor={colors.primary}
          style={styles.input}
        />
      </View>

      <FilterChips options={filters} selected={filter} onSelect={setFilter} />

      {isLoading ? (
        <ChatListSkeleton />
      ) : (
        <Animated.View entering={FadeInDown.duration(300)} style={styles.list}>
          <FlashList
            // Al cambiar de filtro se crea otra lista, que empieza desde arriba.
            key={filter}
            data={chats}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.listContent}
            ListHeaderComponent={filter === 'all' && !query ? archivedRow : null}
            ListEmptyComponent={<Text style={styles.empty}>No se encontraron chats</Text>}
          />
        </Animated.View>
      )}

      <FloatingButton icon="message-plus" label="Nuevo chat" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { height: 64, alignItems: 'center', justifyContent: 'center' },
  statuses: { flexDirection: 'row' },
  statusOverlap: { marginLeft: -9 },
  menu: { position: 'absolute', right: spacing.md },
  archived: { height: 52, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg },
  archivedIcon: { width: 48, alignItems: 'center' },
  archivedLabel: { flex: 1, color: colors.textSecondary, fontSize: 16, fontWeight: '500' },
  archivedCount: { color: colors.textSecondary, fontSize: 12 },
  search: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderRadius: 24,
    backgroundColor: colors.search,
  },
  input: { flex: 1, padding: 0, color: colors.text, fontSize: 16 },
  list: { flex: 1, marginTop: spacing.sm },
  listContent: { paddingBottom: 88 },
  empty: { marginTop: 48, textAlign: 'center', color: colors.textSecondary, fontSize: 14 },
});
