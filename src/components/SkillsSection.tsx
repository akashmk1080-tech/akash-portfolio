import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS } from '../constants/theme';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { GlassCard } from './GlassCard';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  const { isTwoColumn, isMobile } = useResponsive();

  return (
    <View>
      <SectionHeader
        eyebrow="Tech Stack"
        title="Skills & Technologies"
        subtitle="Tools and frameworks I use to build AI-powered applications, mobile experiences, and scalable backends."
      />

      <View style={styles.grid}>
        {SKILL_CATEGORIES.map((category) => (
          <GlassCard
            key={category.id}
            style={[
              styles.card,
              isMobile && styles.cardCompact,
              isTwoColumn ? styles.cardDesktop : styles.cardMobile,
            ]}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconBox}>
                <Ionicons name={category.icon} size={20} color={COLORS.accent} />
              </View>
              <Text style={styles.categoryTitle}>{category.title}</Text>
            </View>

            <View style={styles.badgesWrap}>
              {category.items.map((skill) => (
                <View key={skill} style={styles.badge}>
                  <Text style={styles.badgeText}>{skill}</Text>
                </View>
              ))}
            </View>
          </GlassCard>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    padding: 22,
    gap: 18,
  },
  cardCompact: {
    padding: 18,
    gap: 14,
  },
  cardDesktop: {
    width: '48.8%',
    minWidth: 0,
    flexGrow: 1,
  },
  cardMobile: {
    width: '100%',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.accentSoft,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryTitle: {
    fontFamily: FONTS.sans,
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flex: 1,
    minWidth: 0,
  },
  badgesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  badgeText: {
    fontFamily: FONTS.sans,
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
});
