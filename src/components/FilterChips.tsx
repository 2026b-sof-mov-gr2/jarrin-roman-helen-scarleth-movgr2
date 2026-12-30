import { ScrollView, StyleSheet, Text } from 'react-native';
import { colors, spacing } from '../theme';
import { PressableScale } from './PressableScale';

export interface FilterOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface FilterChipsProps<T extends string> {
  options: readonly FilterOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
}

/** Genérico a propósito: en la Fase C se reutiliza para filtrar mensajes dentro del chat. */
export function FilterChips<T extends string>({ options, selected, onSelect }: FilterChipsProps<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      {options.map(({ value, label, count }) => {
        const isSelected = value === selected;
        return (
          <PressableScale
            key={value}
            onPress={() => onSelect(value)}
            accessibilityState={{ selected: isSelected }}
            style={[styles.chip, isSelected && styles.chipSelected]}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {label}
              {count ? <Text style={styles.count}>{`  ${count > 99 ? 'Más de 99' : count}`}</Text> : null}
            </Text>
          </PressableScale>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  content: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  chip: {
    height: 32,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
  },
  chipSelected: { backgroundColor: colors.primaryMuted, borderColor: colors.primaryMuted },
  label: { color: colors.textSecondary, fontSize: 14, fontWeight: '500' },
  labelSelected: { color: colors.onPrimaryMuted },
  count: { fontSize: 12 },
});
