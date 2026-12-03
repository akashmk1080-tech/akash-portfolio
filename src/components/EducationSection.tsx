import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS } from '../constants/theme';
import { EDUCATION } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { GlassCard } from './GlassCard';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  const { isTwoColumn, isMobile, isSmallPhone } = useResponsive();

  return (
    <View>
      <SectionHeader
        eyebrow="Academic Background"
        title="Education"
        subtitle="Building a strong theoretical and practical foundation in Artificial Intelligence and Machine Learning."
      />

      <View style={styles.list}>
        {EDUCATION.map((item) => (
          <GlassCard key={item.id} style={[styles.card, isMobile && styles.cardCompact]}>
            <View style={[styles.row, !isTwoColumn && styles.rowMobile]}>
              <View style={[styles.leftGroup, isMobile && styles.leftGroupMobile]}>
                <View style={[styles.iconBox, isMobile && styles.iconBoxMobile]}>
                  <Ionicons name={item.icon} size={isMobile ? 19 : 22} color={COLORS.accent} />
                </View>
                <View style={styles.textGroup}>
                  <Text style={[styles.degree, isMobile && styles.degreeMobile]}>{item.degree}</Text>
                  <Text style={styles.institution}>{item.institution}</Text>
                  <Text style={styles.detail}>{item.detail}</Text>
                </View>
              </View>

              <View
                style={[
                  styles.periodPill,
                  !isTwoColumn && !isSmallPhone && styles.periodPillMobile,
                ]}
              >
                <Text style={styles.periodText}>{item.period}</Text>
              </View>
            </View>
          </GlassCard>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 16,
  },
  card: {
    padding: 24,
  },
  cardCompact: {
    padding: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 20,
  },
  rowMobile: {
    flexDirection: 'column',
    gap: 14,
  },
  leftGroup: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  leftGroupMobile: {
    gap: 12,
    width: '100%',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.accentSoft,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  iconBoxMobile: {
    width: 38,
    height: 38,
    borderRadius: 10,
  },
  textGroup: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  degree: {
    fontFamily: FONTS.sans,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  degreeMobile: {
    fontSize: 16.5,
    lineHeight: 22,
  },
  institution: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '500',
    color: COLORS.accent,
  },
  detail: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  periodPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  periodPillMobile: {
    marginLeft: 60,
  },
  periodText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
});
