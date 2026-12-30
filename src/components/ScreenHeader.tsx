import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';

interface ScreenHeaderProps {
  title: string;
  left?: ReactNode;
  children?: ReactNode;
}

/** Título a la izquierda y acciones (children) a la derecha. */
export function ScreenHeader({ title, left, children }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      {left}
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: 64, flexDirection: 'row', alignItems: 'center', gap: spacing.xl, paddingHorizontal: spacing.lg },
  title: { flex: 1, color: colors.text, fontSize: 22 },
});
