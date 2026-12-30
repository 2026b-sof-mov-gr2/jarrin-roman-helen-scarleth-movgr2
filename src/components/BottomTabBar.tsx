import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import type { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import { PressableScale } from './PressableScale';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

const ICONS: Record<string, { active: IconName; inactive: IconName }> = {
  Chats: { active: 'message-text', inactive: 'message-text-outline' },
  Novedades: { active: 'circle-slice-8', inactive: 'circle-double' },
  Comunidades: { active: 'account-group', inactive: 'account-group-outline' },
  Llamadas: { active: 'phone', inactive: 'phone-outline' },
};

export function BottomTabBar({ state, descriptors, navigation, insets }: BottomTabBarProps) {
  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.sm }]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const icons = ICONS[route.name];
        const badge = descriptors[route.key].options.tabBarBadge;

        const handlePress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        return (
          <PressableScale
            key={route.key}
            onPress={handlePress}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            style={styles.tab}
          >
            <View style={styles.pill}>
              {/* Capa propia: en Android, cambiar solo el color de la vista perdía las esquinas redondeadas. */}
              {isFocused ? <View style={styles.pillActive} /> : null}
              <MaterialCommunityIcons
                name={isFocused ? icons.active : icons.inactive}
                size={24}
                color={isFocused ? colors.onPrimaryMuted : colors.text}
              />
              {badge === '' ? <View style={styles.dot} /> : null}
              {badge ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{badge}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.label, isFocused && styles.labelActive]} numberOfLines={1}>
              {route.name}
            </Text>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingTop: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  tab: { flex: 1, alignItems: 'center', gap: spacing.xs },
  pill: { width: 64, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  pillActive: { ...StyleSheet.absoluteFill, borderRadius: 16, backgroundColor: colors.primaryMuted },
  badge: {
    position: 'absolute',
    top: 0,
    left: 36,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  dot: {
    position: 'absolute',
    top: 1,
    left: 40,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  badgeText: { color: colors.onPrimary, fontSize: 10, fontWeight: '600' },
  label: { color: colors.text, fontSize: 13, fontWeight: '500' },
  labelActive: { fontWeight: '700' },
});
