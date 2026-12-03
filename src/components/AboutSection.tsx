import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, RADIUS } from '../constants/theme';
import { PROFILE } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { GlassCard } from './GlassCard';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const { isMobile, isWideLayout } = useResponsive();

  return (
    <View>
      <SectionHeader
        eyebrow="About Me"
        title="Engineering Intelligent Software"
        subtitle="Bridging Agentic AI workflows, applied machine learning, and cross-platform product engineering."
      />

      <GlassCard interactive={false} style={[styles.card, isMobile && styles.cardMobile]}>
        <View style={[styles.grid, !isWideLayout && styles.gridMobile]}>
          <View style={[styles.bioColumn, !isWideLayout && styles.bioColumnStacked]}>
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <Text key={index} style={styles.paragraph}>
                {paragraph}
              </Text>
            ))}
          </View>

          <View style={[styles.highlightsColumn, !isWideLayout && styles.highlightsColumnMobile]}>
            {PROFILE.highlights.map((item) => (
              <View key={item.label} style={styles.highlightBox}>
                <Text style={styles.highlightLabel}>{item.label}</Text>
                <Text style={styles.highlightValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 28,
  },
  cardMobile: {
    padding: 20,
  },
  grid: {
    flexDirection: 'row',
    gap: 32,
    alignItems: 'flex-start',
  },
  gridMobile: {
    flexDirection: 'column',
    gap: 24,
  },
  bioColumn: {
    flex: 1.5,
    gap: 16,
    minWidth: 0,
  },
  bioColumnStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    width: '100%',
  },
  paragraph: {
    fontFamily: FONTS.sans,
    fontSize: 15.5,
    lineHeight: 25,
    color: COLORS.textSecondary,
  },
  highlightsColumn: {
    flex: 1,
    gap: 12,
    width: '100%',
    minWidth: 0,
  },
  highlightsColumnMobile: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
  },
  highlightBox: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: RADIUS.md,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 4,
  },
  highlightLabel: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: COLORS.accent,
  },
  highlightValue: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});
