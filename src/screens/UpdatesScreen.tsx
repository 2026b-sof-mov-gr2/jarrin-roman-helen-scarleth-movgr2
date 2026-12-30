import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar } from '../components/Avatar';
import { PressableScale } from '../components/PressableScale';
import { ScreenHeader } from '../components/ScreenHeader';
import { StatusAvatar } from '../components/StatusAvatar';
import { CHATS } from '../data/chats';
import { CHANNELS } from '../data/updates';
import { colors, spacing } from '../theme';

const STATUSES = CHATS.filter((chat) => !chat.isGroup).slice(0, 12);

export function UpdatesScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader title="Novedades">
        <MaterialCommunityIcons name="magnify" size={26} color={colors.text} />
        <MaterialCommunityIcons name="dots-vertical" size={24} color={colors.text} />
      </ScreenHeader>
      <FlatList
        data={CHANNELS}
        keyExtractor={(channel) => channel.id}
        ListHeaderComponent={
          <View>
            <Text style={styles.sectionTitle}>Estados</Text>
            <FlatList
              horizontal
              data={STATUSES}
              keyExtractor={(chat) => chat.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.statuses}
              renderItem={({ item }) => (
                <PressableScale style={styles.status}>
                  <StatusAvatar avatar={item.avatar} size={56} />
                  <Text style={styles.statusName} numberOfLines={1}>
                    {item.name.split(' ')[0]}
                  </Text>
                </PressableScale>
              )}
            />
            <Text style={styles.sectionTitle}>Canales</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.channel}>
            <Avatar avatar={item.avatar} />
            <View style={styles.channelBody}>
              <Text style={styles.channelName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.secondary} numberOfLines={1}>
                {item.lastPost}
              </Text>
            </View>
            <Text style={styles.date}>{item.dateLabel}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  sectionTitle: { padding: spacing.lg, color: colors.text, fontSize: 19, fontWeight: '500' },
  statuses: { paddingHorizontal: spacing.lg, gap: spacing.md },
  status: { width: 68, alignItems: 'center', gap: spacing.xs },
  statusName: { color: colors.textSecondary, fontSize: 12 },
  channel: { height: 76, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg },
  channelBody: { flex: 1, gap: 2 },
  channelName: { color: colors.text, fontSize: 16, fontWeight: '500' },
  secondary: { color: colors.textSecondary, fontSize: 14 },
  date: { alignSelf: 'flex-start', marginTop: 18, color: colors.textSecondary, fontSize: 12 },
});
