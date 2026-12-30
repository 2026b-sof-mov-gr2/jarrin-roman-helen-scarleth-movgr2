import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChatRow } from '../components/ChatRow';
import { PressableScale } from '../components/PressableScale';
import { ScreenHeader } from '../components/ScreenHeader';
import { useChatsContext } from '../context/ChatsContext';
import { useOpenChat } from '../hooks/useOpenChat';
import type { RootStackParamList } from '../navigation';
import { colors } from '../theme';

export function ArchivedScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Archived'>) {
  const insets = useSafeAreaInsets();
  const { archivedChats } = useChatsContext();
  const handleOpenChat = useOpenChat();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader
        title="Archivados"
        left={
          <PressableScale onPress={navigation.goBack} hitSlop={12} accessibilityLabel="Volver">
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </PressableScale>
        }
      />
      <FlatList
        data={archivedChats}
        keyExtractor={(chat) => chat.id}
        renderItem={({ item }) => <ChatRow chat={item} onPress={handleOpenChat} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background } });
