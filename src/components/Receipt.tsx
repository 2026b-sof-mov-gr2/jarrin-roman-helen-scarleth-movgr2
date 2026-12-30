import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { colors } from '../theme';
import type { ReceiptStatus } from '../types/chat';

/** Un visto: enviado. Dos: entregado. Dos azules: leído. */
export function Receipt({ status, size = 18 }: { status: ReceiptStatus; size?: number }) {
  return (
    <MaterialCommunityIcons
      name={status === 'sent' ? 'check' : 'check-all'}
      size={size}
      color={status === 'read' ? colors.read : colors.textSecondary}
    />
  );
}
