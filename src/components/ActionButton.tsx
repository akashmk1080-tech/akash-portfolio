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
          size={16}
          color={isPrimary ? '#FFFFFF' : COLORS.textSecondary}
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
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
  },
  primary: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  primaryHover: {
    backgroundColor: COLORS.accentLight,
    borderColor: COLORS.accentLight,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  secondaryHover: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderColor: COLORS.accentBorder,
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
    fontSize: 14.5,
    fontWeight: '600',
  },
  primaryLabel: {
    color: '#FFFFFF',
  },
  secondaryLabel: {
    color: COLORS.textSecondary,
  },
});
