import type { ReactNode } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PressableScaleProps extends Omit<PressableProps, 'style' | 'children'> {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Botón que se encoge un poco al presionarlo. Corre en el hilo de UI. */
export function PressableScale({ children, style, ...props }: PressableScaleProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...props}
      onPressIn={() => scale.set(withSpring(0.92))}
      onPressOut={() => scale.set(withSpring(1))}
      style={[style, animatedStyle]}
    >
      {children}
    </AnimatedPressable>
  );
}
