import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View } from 'react-native';
import type { AvatarStyle } from '../types/chat';

interface AvatarProps {
  avatar: AvatarStyle;
  isGroup?: boolean;
  size?: number;
}

export function Avatar({ avatar, isGroup = false, size = 48 }: AvatarProps) {
  return (
    <View
      style={[styles.base, { width: size, height: size, borderRadius: size / 2, backgroundColor: avatar.background }]}
    >
      {avatar.emoji ? (
        <Text style={{ fontSize: size * 0.5, lineHeight: size * 0.66 }}>{avatar.emoji}</Text>
      ) : (
        <MaterialCommunityIcons name={isGroup ? 'account-group' : 'account'} size={size * 0.52} color={avatar.icon} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({ base: { alignItems: 'center', justifyContent: 'center' } });
