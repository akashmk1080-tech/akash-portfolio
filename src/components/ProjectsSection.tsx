import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS } from '../constants/theme';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { GlassCard } from './GlassCard';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const { isMobile } = useResponsive();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const toggleProject = (project: ProjectItem) => {
    setSelectedId((prev) => (prev === project.id ? null : project.id));
  };

  return (
    <View>
      <SectionHeader
        eyebrow="Featured Work"
        title="Projects"
        subtitle="Selected systems spanning civic-tech AI, agentic workflows, vectorized machine learning, and mobile utilities."
      />

      <View style={styles.grid}>
        {PROJECTS.map((project) => {
          const isExpanded = selectedId === project.id;
          return (
            <GlassCard
              key={project.id}
              onPress={() => toggleProject(project)}
              style={[
                styles.card,
                isMobile ? styles.cardMobile : styles.cardDesktop,
                isExpanded && styles.cardSelected,
              ]}
            >
              <View style={styles.topRow}>
                <View style={styles.iconBox}>
                  <Ionicons name={project.icon} size={22} color={COLORS.cyan} />
                </View>
                <View style={styles.categoryPill}>
                  <Text style={styles.categoryText}>{project.category}</Text>
                </View>
              </View>

              <View style={styles.body}>
                <Text style={styles.title}>{project.title}</Text>
                <Text style={styles.description}>{project.description}</Text>
              </View>

              <View style={styles.highlightsRow}>
                {project.highlights.map((highlight) => (
                  <View key={highlight} style={styles.highlightItem}>
                    <View style={styles.highlightDot} />
                    <Text style={styles.highlightText}>{highlight}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.techRow}>
                {project.tech.map((tag) => (
                  <View key={tag} style={styles.techTag}>
                    <Text style={styles.techTagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </GlassCard>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 18,
  },
  card: {
    padding: 24,
    justifyContent: 'space-between',
    gap: 18,
  },
  cardDesktop: {
    width: '48.8%',
    minWidth: 300,
    flexGrow: 1,
  },
  cardMobile: {
    width: '100%',
  },
  cardSelected: {
    borderColor: COLORS.cyanBorder,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.cyanSoft,
    borderWidth: 1,
    borderColor: COLORS.cyanBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryPill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(148, 163, 184, 0.08)',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  categoryText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.cyan,
  },
  body: {
    gap: 8,
  },
  title: {
    fontFamily: FONTS.sans,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  description: {
    fontFamily: FONTS.sans,
    fontSize: 14.5,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  highlightsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  highlightDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: COLORS.cyan,
  },
  highlightText: {
    fontFamily: FONTS.sans,
    fontSize: 12.5,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(148, 163, 184, 0.1)',
  },
  techTag: {
    backgroundColor: 'rgba(7, 11, 20, 0.72)',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  techTagText: {
    fontFamily: FONTS.mono,
    fontSize: 11.5,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
});
