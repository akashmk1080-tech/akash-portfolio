import React, { useState } from 'react';
import { Platform, Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS, RADIUS, webGlassStyle, webTransitionStyle } from '../constants/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  interactive?: boolean;
  onPress?: () => void;
}

export function GlassCard({
  children,
  style,
  interactive = true,
  onPress,
}: GlassCardProps) {
  const [hovered, setHovered] = useState(false);

  const cardStyle: StyleProp<ViewStyle> = [
    styles.card,
    webGlassStyle,
    webTransitionStyle,
    interactive && hovered && styles.cardHovered,
    interactive && hovered && Platform.OS === 'web' && styles.webHoverLift,
    style,
  ];

  if (!interactive && !onPress) {
    return <View style={cardStyle}>{children}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => interactive && setHovered(true)}
      onHoverOut={() => interactive && setHovered(false)}
      style={({ pressed }) => [
        cardStyle,
        pressed && onPress && styles.cardPressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.glassBg,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: RADIUS.lg,
    padding: 24,
  },
  cardHovered: {
    backgroundColor: COLORS.glassBgHover,
    borderColor: COLORS.glassBorderHover,
  },
  webHoverLift: {
    transform: [{ translateY: -3 }],
    boxShadow: '0 16px 40px -14px rgba(34, 211, 238, 0.16)',
  } as unknown as ViewStyle,
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
});
