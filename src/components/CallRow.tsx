import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { memo, type ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import type { Call, CallDirection } from '../types/call';
import { Avatar } from './Avatar';
import { PressableScale } from './PressableScale';

export const CALL_ROW_HEIGHT = 66;

const ICONS: Record<CallDirection, ComponentProps<typeof MaterialCommunityIcons>['name']> = {
  outgoing: 'arrow-top-right',
  incoming: 'arrow-bottom-left',
  missed: 'call-missed',
};

export const CallRow = memo(function CallRow({ call }: { call: Call }) {
  const isMissed = call.direction === 'missed';

  return (
    <Pressable android_ripple={{ color: colors.surface }} style={styles.row}>
      <Avatar avatar={call.avatar} size={40} />
      <View style={styles.body}>
        <Text style={[styles.name, isMissed && styles.missed]} numberOfLines={1}>
          {call.name}
        </Text>
        <View style={styles.detail}>
          <MaterialCommunityIcons
            name={ICONS[call.direction]}
            size={16}
            color={isMissed ? colors.missed : colors.textSecondary}
          />
          <Text style={styles.date}>{call.dateLabel}</Text>
        </View>
      </View>
      <PressableScale hitSlop={12} accessibilityLabel={`Llamar a ${call.name}`}>
        <MaterialCommunityIcons name={call.isVideo ? 'video-outline' : 'phone-outline'} size={24} color={colors.text} />
      </PressableScale>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    height: CALL_ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  body: { flex: 1 },
  name: { color: colors.text, fontSize: 16, fontWeight: '500' },
  missed: { color: colors.missed },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  date: { color: colors.textSecondary, fontSize: 14 },
});
