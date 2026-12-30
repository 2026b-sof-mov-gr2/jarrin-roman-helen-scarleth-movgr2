import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';
import { PressableScale } from './PressableScale';

interface FloatingButtonProps {
  icon: ComponentProps<typeof MaterialCommunityIcons>['name'];
  label: string;
}

export function FloatingButton({ icon, label }: FloatingButtonProps) {
  return (
    <PressableScale style={styles.button} accessibilityLabel={label}>
      <MaterialCommunityIcons name={icon} size={24} color={colors.onPrimary} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
});
