import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenHeader } from '../components/ScreenHeader';
import { COMMUNITIES } from '../data/updates';
import { colors, spacing } from '../theme';

const SECTIONS = COMMUNITIES.map(({ id, name, groups }) => ({ id, name, data: groups }));

export function CommunitiesScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader title="Comunidades">
        <MaterialCommunityIcons name="dots-vertical" size={24} color={colors.text} />
      </ScreenHeader>
      <SectionList
        sections={SECTIONS}
        keyExtractor={(group) => group.id}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <View style={styles.community}>
            <View style={styles.communityIcon}>
              <MaterialCommunityIcons name="account-group" size={26} color={colors.onPrimaryMuted} />
            </View>
            <Text style={styles.communityName}>{section.name}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.group}>
            <View style={styles.groupIcon}>
              <MaterialCommunityIcons
                name={item.name === 'Avisos' ? 'bullhorn' : 'account-group'}
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.groupBody}>
              <Text style={styles.groupName}>{item.name}</Text>
              <Text style={styles.message} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  community: {
    height: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderTopWidth: 8,
    borderTopColor: colors.chatBackground,
  },
  communityIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryMuted,
  },
  communityName: { color: colors.text, fontSize: 17, fontWeight: '500' },
  group: { height: 68, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg },
  groupIcon: {
    width: 40,
    height: 40,
    marginHorizontal: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  groupBody: { flex: 1 },
  groupName: { color: colors.text, fontSize: 16, fontWeight: '500' },
  message: { color: colors.textSecondary, fontSize: 14 },
});
