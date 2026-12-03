import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS } from '../constants/theme';
import { EDUCATION } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { GlassCard } from './GlassCard';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  const { isTwoColumn, isSmallPhone } = useResponsive();

  return (
    <View>
      <SectionHeader
        eyebrow="Academic Background"
        title="Education"
        subtitle="Building a strong theoretical and practical foundation in Artificial Intelligence and Machine Learning."
      />

      <View style={styles.list}>
        {EDUCATION.map((item) => (
          <GlassCard key={item.id} style={styles.card}>
            <View style={[styles.row, !isTwoColumn && styles.rowMobile]}>
              <View style={styles.leftGroup}>
                <View style={styles.iconBox}>
                  <Ionicons name={item.icon} size={22} color={COLORS.accent} />
                </View>
                <View style={styles.textGroup}>
                  <Text style={styles.degree}>{item.degree}</Text>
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
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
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
  textGroup: {
    flex: 1,
    gap: 4,
  },
  degree: {
    fontFamily: FONTS.sans,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  institution: {
    fontFamily: FONTS.sans,
    fontSize: 15,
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
