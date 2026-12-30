import type { AvatarStyle } from '../types/chat';

export interface Channel {
  id: string;
  name: string;
  lastPost: string;
  dateLabel: string;
  avatar: AvatarStyle;
}
export interface Community {
  id: string;
  name: string;
  groups: { id: string; name: string; lastMessage: string }[];
}

export const CHANNELS: Channel[] = [
  {
    id: 'c1',
    name: 'Noticias del campus',
    lastPost: 'Ya está publicado el calendario de exámenes',
    dateLabel: '1:20 p. m.',
    avatar: { background: '#12304A', icon: '#FFFFFF', emoji: '📰' },
  },
  {
    id: 'c2',
    name: 'Recetas fáciles',
    lastPost: 'Locro de papa en 30 minutos',
    dateLabel: 'Ayer',
    avatar: { background: '#3A2415', icon: '#FFFFFF', emoji: '🥘' },
  },
  {
    id: 'c3',
    name: 'Código diario',
    lastPost: 'Tres formas de memorizar un componente',
    dateLabel: 'Ayer',
    avatar: { background: '#2A2350', icon: '#FFFFFF', emoji: '💻' },
  },
  {
    id: 'c4',
    name: 'Rutas de montaña',
    lastPost: 'Consejos para tu primera caminata larga',
    dateLabel: 'Ayer',
    avatar: { background: '#103629', icon: '#FFFFFF', emoji: '🥾' },
  },
];

export const COMMUNITIES: Community[] = [
  {
    id: 'm1',
    name: 'Facultad de Sistemas',
    groups: [
      { id: 'm1-a', name: 'Avisos', lastMessage: 'Mañana no hay atención en secretaría' },
      { id: 'm1-b', name: 'Apps Móviles', lastMessage: '¿Ya subiste el taller?' },
    ],
  },
  {
    id: 'm2',
    name: 'Barrio Norte',
    groups: [
      { id: 'm2-a', name: 'Avisos', lastMessage: 'Reunión el sábado a las 10' },
      { id: 'm2-b', name: 'Compras y ventas', lastMessage: 'Vendo escritorio en buen estado' },
    ],
  },
];
