import { NavigatorScreenParams } from '@react-navigation/native';

export type TabsParamList = {
  Inicio: undefined;
  MisAvisos: undefined;
  Perfil: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabsParamList>;
  Detalle: { id: string };
  Verificar: { id: string };
  Retiro: { id: string };
  NuevoAviso: undefined;
  EditarAviso: { id: string };
  Reportar: { id: string };
  Api: undefined;
  Secretos: undefined;
  Intents: { pestana?: 'salientes' | 'entrantes' } | undefined;
};
