import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, webTransitionStyle } from '../constants/theme';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { GlassCard } from './GlassCard';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const { isTwoColumn, isMobile, isSmallPhone } = useResponsive();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredLinkKey, setHoveredLinkKey] = useState<string | null>(null);

  const openUrl = (url: string) => {
    Linking.openURL(url).catch(() => {});
  };

  const handleCardPress = (project: ProjectItem) => {
    if (project.liveUrl) {
      openUrl(project.liveUrl);
      return;
    }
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
          const liveKey = `${project.id}-live`;
          const repoKey = `${project.id}-repo`;

          return (
            <GlassCard
              key={project.id}
              onPress={() => handleCardPress(project)}
              style={[
                styles.card,
                isMobile && styles.cardCompact,
                isTwoColumn ? styles.cardDesktop : styles.cardMobile,
                isExpanded && styles.cardSelected,
              ]}
            >
              <View style={styles.topRow}>
                <View style={styles.iconBox}>
                  <Ionicons name={project.icon} size={22} color={COLORS.accent} />
                </View>
                <View style={styles.categoryPill}>
                  <Text style={styles.categoryText}>{project.category}</Text>
                </View>
              </View>

              <View style={styles.body}>
                <Text style={[styles.title, isSmallPhone && styles.titleSmall]}>
                  {project.title}
                </Text>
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

              {project.liveUrl || project.repoUrl ? (
                <View style={styles.linksRow}>
                  {project.liveUrl ? (
                    <Pressable
                      onPress={() => openUrl(project.liveUrl!)}
                      onHoverIn={() => setHoveredLinkKey(liveKey)}
                      onHoverOut={() => setHoveredLinkKey(null)}
                      accessibilityRole="link"
                      accessibilityLabel={`Visit ${project.title} live website`}
                      style={[
                        styles.linkButton,
                        styles.liveButton,
                        webTransitionStyle,
                        hoveredLinkKey === liveKey && styles.liveButtonHover,
                      ]}
                    >
                      <Ionicons name="globe-outline" size={14} color="#FFFFFF" />
                      <Text style={styles.liveButtonText}>Visit Website</Text>
                      <Ionicons name="open-outline" size={13} color="#FFFFFF" />
                    </Pressable>
                  ) : null}

                  {project.repoUrl ? (
                    <Pressable
                      onPress={() => openUrl(project.repoUrl!)}
                      onHoverIn={() => setHoveredLinkKey(repoKey)}
                      onHoverOut={() => setHoveredLinkKey(null)}
                      accessibilityRole="link"
                      accessibilityLabel={`View ${project.title} GitHub repository`}
                      style={[
                        styles.linkButton,
                        styles.repoButton,
                        webTransitionStyle,
                        hoveredLinkKey === repoKey && styles.repoButtonHover,
                      ]}
                    >
                      <Ionicons
                        name="logo-github"
                        size={14}
                        color={hoveredLinkKey === repoKey ? COLORS.accent : COLORS.textSecondary}
                      />
                      <Text
                        style={[
                          styles.repoButtonText,
                          hoveredLinkKey === repoKey && styles.repoButtonTextHover,
                        ]}
                      >
                        GitHub Repo
                      </Text>
                    </Pressable>
                  ) : null}
                </View>
              ) : null}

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
  cardSelected: {
    borderColor: COLORS.accentBorder,
  },
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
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
  },
  categoryPill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    flexShrink: 1,
  },
  categoryText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.accent,
  },
  body: {
    gap: 8,
  },
  title: {
    fontFamily: FONTS.sans,
    fontSize: 20,
    lineHeight: 27,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  titleSmall: {
    fontSize: 18,
    lineHeight: 24,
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
    backgroundColor: COLORS.accent,
  },
  highlightText: {
    fontFamily: FONTS.sans,
    fontSize: 12.5,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
  },
  liveButton: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  liveButtonHover: {
    backgroundColor: COLORS.accentLight,
    borderColor: COLORS.accentLight,
  },
  liveButtonText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  repoButton: {
    backgroundColor: COLORS.bgPrimary,
    borderColor: COLORS.glassBorder,
  },
  repoButtonHover: {
    borderColor: COLORS.accentBorder,
    backgroundColor: COLORS.accentSoft,
  },
  repoButtonText: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  repoButtonTextHover: {
    color: COLORS.accent,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
  },
  techTag: {
    backgroundColor: COLORS.bgPrimary,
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
