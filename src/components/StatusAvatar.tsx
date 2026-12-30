import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';
import type { AvatarStyle } from '../types/chat';
import { Avatar } from './Avatar';

/** Avatar con el aro verde de "estado sin ver". */
export function StatusAvatar({ avatar, size }: { avatar: AvatarStyle; size: number }) {
  return (
    <View style={styles.ring}>
      <Avatar avatar={avatar} size={size} />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    padding: 2,
    borderWidth: 2,
    borderRadius: 99,
    borderColor: colors.primary,
    backgroundColor: colors.background,
  },
});
