import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';

export const DateSeparator = memo(function DateSeparator({ label }: { label: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingTop: spacing.md, paddingBottom: spacing.xs },
  label: {
    overflow: 'hidden',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: colors.dateChip,
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
});
