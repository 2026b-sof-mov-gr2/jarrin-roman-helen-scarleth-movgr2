import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { colors, spacing } from '../theme';

/** Siluetas que parpadean mientras "cargan" los chats. */
export function ChatListSkeleton() {
  const opacity = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  useEffect(() => {
    opacity.set(withRepeat(withTiming(0.4, { duration: 600 }), -1, true));
  }, [opacity]);

  return (
    <Animated.View style={[styles.container, animatedStyle]} accessibilityLabel="Cargando chats">
      {Array.from({ length: 9 }, (_, index) => (
        <View key={index} style={styles.row}>
          <View style={styles.avatar} />
          <View style={styles.body}>
            <View style={[styles.bar, { width: '45%' }]} />
            <View style={[styles.bar, { width: '75%' }]} />
          </View>
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  row: { height: 76, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.surface },
  body: { flex: 1, gap: 10 },
  bar: { height: 12, borderRadius: 6, backgroundColor: colors.surface },
});
