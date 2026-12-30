import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useMemo, useState, type ComponentProps } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View, type ListRenderItemInfo } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CALL_ROW_HEIGHT, CallRow } from '../components/CallRow';
import { FloatingButton } from '../components/FloatingButton';
import { PressableScale } from '../components/PressableScale';
import { ScreenHeader } from '../components/ScreenHeader';
import { CALLS } from '../data/calls';
import { colors, spacing } from '../theme';
import type { Call } from '../types/call';
import { normalize } from '../utils/text';

const LIST_HEADER_HEIGHT = 148;

const ACTIONS: { label: string; icon: ComponentProps<typeof MaterialCommunityIcons>['name'] }[] = [
  { label: 'Llamar', icon: 'phone-outline' },
  { label: 'Programar', icon: 'calendar-month-outline' },
  { label: 'Teclado', icon: 'dialpad' },
  { label: 'Favoritos', icon: 'heart-outline' },
];

const keyExtractor = (call: Call) => call.id;
const renderItem = ({ item }: ListRenderItemInfo<Call>) => <CallRow call={item} />;

export function CallsScreen() {
  const insets = useSafeAreaInsets();
  const [isSearching, setIsSearching] = useState(false);
  const [query, setQuery] = useState('');

  const calls = useMemo(() => {
    const search = normalize(query.trim());
    return search ? CALLS.filter((call) => normalize(call.name).includes(search)) : CALLS;
  }, [query]);

  const closeSearch = () => {
    setQuery('');
    setIsSearching(false);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      {isSearching ? (
        <Animated.View entering={FadeIn.duration(200)} style={styles.search}>
          <PressableScale onPress={closeSearch} hitSlop={12} accessibilityLabel="Cerrar búsqueda">
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </PressableScale>
          <TextInput
            autoFocus
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar..."
            placeholderTextColor={colors.textSecondary}
            selectionColor={colors.primary}
            style={styles.input}
          />
        </Animated.View>
      ) : (
        <ScreenHeader title="Llamadas">
          <PressableScale onPress={() => setIsSearching(true)} hitSlop={12} accessibilityLabel="Buscar llamadas">
            <MaterialCommunityIcons name="magnify" size={26} color={colors.text} />
          </PressableScale>
          <MaterialCommunityIcons name="dots-vertical" size={24} color={colors.text} />
        </ScreenHeader>
      )}

      <FlatList
        data={calls}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        // Todas las filas miden lo mismo: así la lista no tiene que medirlas.
        getItemLayout={(_, index) => ({
          length: CALL_ROW_HEIGHT,
          offset: LIST_HEADER_HEIGHT + CALL_ROW_HEIGHT * index,
          index,
        })}
        initialNumToRender={12}
        windowSize={7}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={CallsListHeader}
        ListEmptyComponent={<Text style={styles.empty}>No se encontraron llamadas</Text>}
      />
      <FloatingButton icon="phone-plus" label="Nueva llamada" />
    </View>
  );
}

function CallsListHeader() {
  return (
    <View style={styles.listHeader}>
      <View style={styles.actions}>
        {ACTIONS.map(({ label, icon }) => (
          <PressableScale key={label} style={styles.action}>
            <View style={styles.actionIcon}>
              <MaterialCommunityIcons name={icon} size={24} color={colors.text} />
            </View>
            <Text style={styles.actionLabel}>{label}</Text>
          </PressableScale>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Recientes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  search: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    margin: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 24,
    backgroundColor: colors.search,
  },
  input: { flex: 1, padding: 0, color: colors.text, fontSize: 16 },
  listContent: { paddingBottom: 88 },
  listHeader: {
    height: LIST_HEADER_HEIGHT,
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  actions: { flexDirection: 'row' },
  action: { flex: 1, alignItems: 'center', gap: spacing.sm },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  actionLabel: { color: colors.textSecondary, fontSize: 13 },
  sectionTitle: { paddingHorizontal: spacing.lg, color: colors.text, fontSize: 19, fontWeight: '500' },
  empty: { marginTop: 48, textAlign: 'center', color: colors.textSecondary, fontSize: 14 },
});
