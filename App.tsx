import { createBottomTabNavigator, type BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomTabBar } from './src/components/BottomTabBar';
import { ChatsProvider, useChatsContext } from './src/context/ChatsContext';
import type { RootStackParamList, TabParamList } from './src/navigation';
import { ArchivedScreen } from './src/screens/ArchivedScreen';
import { CallsScreen } from './src/screens/CallsScreen';
import { ChatsScreen } from './src/screens/ChatsScreen';
import { CommunitiesScreen } from './src/screens/CommunitiesScreen';
import { ConversationScreen } from './src/screens/ConversationScreen';
import { UpdatesScreen } from './src/screens/UpdatesScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const theme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: colors.background } };
const renderTabBar = (props: BottomTabBarProps) => <BottomTabBar {...props} />;

function Tabs() {
  const { unreadTotal } = useChatsContext();

  return (
    <Tab.Navigator tabBar={renderTabBar} screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Chats"
        component={ChatsScreen}
        options={{ tabBarBadge: unreadTotal > 99 ? '99+' : unreadTotal || undefined }}
      />
      <Tab.Screen name="Novedades" component={UpdatesScreen} options={{ tabBarBadge: '' }} />
      <Tab.Screen name="Comunidades" component={CommunitiesScreen} />
      <Tab.Screen name="Llamadas" component={CallsScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ChatsProvider>
        <NavigationContainer theme={theme}>
          <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
            <Stack.Screen name="Tabs" component={Tabs} />
            <Stack.Screen name="Archived" component={ArchivedScreen} />
            <Stack.Screen name="Conversation" component={ConversationScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ChatsProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
