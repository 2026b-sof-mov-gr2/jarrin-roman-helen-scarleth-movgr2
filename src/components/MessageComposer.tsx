import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { colors, spacing } from '../theme';
import { PressableScale } from './PressableScale';

/** El texto vive aquí para que escribir no vuelva a dibujar la lista. */
export function MessageComposer({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState('');
  const canSend = text.trim().length > 0;

  const handleSend = () => {
    if (!canSend) return;
    onSend(text);
    setText('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.field}>
        <MaterialCommunityIcons name="sticker-emoji" size={24} color={colors.textSecondary} />
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Mensaje"
          placeholderTextColor={colors.textSecondary}
          selectionColor={colors.primary}
          multiline
          style={styles.input}
        />
        <MaterialCommunityIcons name="paperclip" size={24} color={colors.textSecondary} />
        {canSend ? null : <MaterialCommunityIcons name="camera-outline" size={24} color={colors.textSecondary} />}
      </View>
      <PressableScale
        onPress={handleSend}
        style={styles.button}
        accessibilityLabel={canSend ? 'Enviar' : 'Grabar nota de voz'}
      >
        <Animated.View key={canSend ? 'send' : 'mic'} entering={ZoomIn.duration(150)}>
          <MaterialCommunityIcons name={canSend ? 'send' : 'microphone'} size={24} color={colors.onPrimary} />
        </Animated.View>
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm, padding: spacing.sm },
  field: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: 24,
    backgroundColor: colors.surface,
  },
  input: { flex: 1, maxHeight: 120, paddingVertical: spacing.sm, color: colors.text, fontSize: 17 },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
});
