import React, { useState } from 'react';
import { Platform, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, webTransitionStyle } from '../constants/theme';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

export function ActionButton({
  label,
  onPress,
  variant = 'primary',
  icon,
  style,
  disabled = false,
}: ActionButtonProps) {
  const [hovered, setHovered] = useState(false);
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.base,
        webTransitionStyle,
        isPrimary ? styles.primary : styles.secondary,
        hovered && !disabled && (isPrimary ? styles.primaryHover : styles.secondaryHover),
        hovered && !disabled && Platform.OS === 'web' && styles.webHoverLift,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.label, isPrimary ? styles.primaryLabel : styles.secondaryLabel]}>
        {label}
      </Text>
      {icon ? (
        <Ionicons
          name={icon}
          size={17}
          color={isPrimary ? COLORS.bgPrimary : COLORS.cyan}
        />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  primary: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
  },
  primaryHover: {
    backgroundColor: '#67E8F9',
    borderColor: '#67E8F9',
  },
  secondary: {
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    borderColor: COLORS.glassBorder,
  },
  secondaryHover: {
    backgroundColor: 'rgba(30, 41, 59, 0.85)',
    borderColor: COLORS.cyanBorder,
  },
  webHoverLift: {
    transform: [{ translateY: -2 }],
  } as unknown as ViewStyle,
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.55,
  },
  label: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    fontWeight: '600',
  },
  primaryLabel: {
    color: COLORS.bgPrimary,
  },
  secondaryLabel: {
    color: COLORS.textPrimary,
  },
});
