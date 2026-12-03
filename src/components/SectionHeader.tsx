import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '../constants/theme';
import { useResponsive } from '../hooks/useResponsive';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  const { isMobile } = useResponsive();

  return (
    <View style={styles.container}>
      <View style={styles.eyebrowRow}>
        <View style={styles.accentBar} />
        <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text>
      </View>
      <Text style={[styles.title, isMobile && styles.titleMobile]}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
    gap: 8,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  accentBar: {
    width: 22,
    height: 2,
    borderRadius: 2,
    backgroundColor: COLORS.accent,
  },
  eyebrow: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.8,
    color: COLORS.accent,
  },
  title: {
    fontFamily: FONTS.sans,
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '700',
    letterSpacing: -0.6,
    color: COLORS.textPrimary,
  },
  titleMobile: {
    fontSize: 25,
    lineHeight: 32,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textMuted,
    maxWidth: 620,
  },
});
