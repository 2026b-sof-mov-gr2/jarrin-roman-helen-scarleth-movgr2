import type { AvatarStyle } from '../types/chat';
import { pick } from './random';

const COLORS = [
  { background: '#092C2E', icon: '#7FD6CB' },
  { background: '#2A2350', icon: '#A791FF' },
  { background: '#3A2415', icon: '#F2A871' },
  { background: '#36182A', icon: '#F58BB5' },
  { background: '#12304A', icon: '#7CC4F5' },
];
const PHOTOS = [
  { background: '#F2B872', emoji: '🐶' },
  { background: '#8FC7E8', emoji: '🏔️' },
  { background: '#B9DDA0', emoji: '🌵' },
  { background: '#E9A5B8', emoji: '🐱' },
  { background: '#C9B6EE', emoji: '🎧' },
  { background: '#F5D76E', emoji: '⚽' },
  { background: '#7FCFC0', emoji: '🌊' },
];

/** Fotos simuladas con emojis, para no usar imágenes de personas reales. */
export function createAvatar(index: number): AvatarStyle {
  if (index % 3 === 1) return pick(COLORS, index);
  const photo = pick(PHOTOS, index);
  return { background: photo.background, icon: '#FFFFFF', emoji: photo.emoji };
}
