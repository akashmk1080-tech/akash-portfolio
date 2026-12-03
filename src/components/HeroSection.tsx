import React, { useState } from 'react';
import { Image, Linking, Platform, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, webTransitionStyle } from '../constants/theme';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { ActionButton } from './ActionButton';

interface HeroSectionProps {
  onViewProjects: () => void;
  onContactMe: () => void;
}

const HERO_STATS = [
  { value: '3rd Sem', label: 'B.E. AI & ML · KSIT' },
  { value: '4+', label: 'Featured Projects' },
  { value: 'Open', label: 'SWE & AI Internships' },
];

export function HeroSection({ onViewProjects, onContactMe }: HeroSectionProps) {
  const { isSmallPhone, isMobile, isTablet, isTwoColumn, isWideLayout, width } = useResponsive();
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  const openExternal = (url: string) => {
    Linking.openURL(url).catch(() => {});
  };

  const circleSize = isSmallPhone ? 180 : isMobile ? 220 : width < 960 ? 270 : isTablet ? 310 : 370;
  const imageSize = circleSize - 20;
  const stackHero = !isWideLayout;
  const stackStats = !isTwoColumn;

  const photoElement = (
    <View style={[styles.photoColumn, stackHero && styles.photoColumnMobile]}>
      <View
        style={[
          styles.circleBackdrop,
          {
            width: circleSize,
            height: circleSize,
            borderRadius: circleSize / 2,
          },
        ]}
      >
        <Image
          source={require('../../assets/profile.jpg')}
          accessibilityLabel={`${PROFILE.name} profile photo`}
          style={{
            width: imageSize,
            height: imageSize,
            borderRadius: imageSize / 2,
          }}
          resizeMode="cover"
        />
      </View>
    </View>
  );

  return (
    <View style={[styles.container, isMobile && styles.containerMobile]}>
      <View style={[styles.heroRow, stackHero && styles.heroRowMobile]}>
        {stackHero ? photoElement : null}

        {/* Left Column: Greeting, Name, Big Orange Title, Socials, CTAs, Stats */}
        <View style={[styles.textColumn, stackHero && styles.textColumnStacked]}>
          <Text style={styles.greeting}>Hi I am</Text>
          <Text style={[styles.name, isMobile && styles.nameMobile]}>{PROFILE.name}</Text>

          <Text
            style={[
              styles.roleTitle,
              isSmallPhone
                ? styles.roleTitleSmall
                : isMobile
                  ? styles.roleTitleMobile
                  : isTablet
                    ? styles.roleTitleTablet
                    : styles.roleTitleDesktop,
            ]}
          >
            AI &amp; Software Developer
          </Text>

          <Text style={[styles.subtitle, isMobile && styles.subtitleMobile]}>
            {PROFILE.headline} · {PROFILE.location}
          </Text>

          {/* Circular Social Icon Links */}
          <View style={styles.socialGroup}>
            {SOCIAL_LINKS.map((item) => {
              const isHovered = hoveredSocial === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => openExternal(item.url)}
                  onHoverIn={() => setHoveredSocial(item.id)}
                  onHoverOut={() => setHoveredSocial(null)}
                  accessibilityRole="link"
                  accessibilityLabel={item.label}
                  style={({ pressed }) => [
                    styles.socialIconBtn,
                    webTransitionStyle,
                    isHovered && styles.socialIconBtnHover,
                    isHovered && Platform.OS === 'web' && styles.webHoverLift,
                    pressed && styles.socialIconBtnPressed,
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={18}
                    color={isHovered ? COLORS.accent : COLORS.textSecondary}
                  />
                </Pressable>
              );
            })}
          </View>

          {/* Two Side-by-Side CTA Buttons */}
          <View style={[styles.ctaGroup, isMobile && styles.ctaGroupMobile]}>
            <ActionButton
              label="View Projects"
              variant="primary"
              onPress={onViewProjects}
              style={isMobile ? styles.fullWidthButton : undefined}
            />
            <ActionButton
              label="Contact Me"
              variant="secondary"
              onPress={onContactMe}
              style={isMobile ? styles.fullWidthButton : undefined}
            />
          </View>

          {/* 3-Column Dark Stat Bar */}
          <View style={[styles.statsBar, stackStats && styles.statsBarMobile]}>
            {HERO_STATS.map((stat, index) => (
              <React.Fragment key={stat.label}>
                <View style={[styles.statItem, stackStats && styles.statItemMobile]}>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
                {index < HERO_STATS.length - 1 ? (
                  stackStats ? (
                    <View style={styles.statDividerHorizontal} />
                  ) : (
                    <View style={styles.statDivider} />
                  )
                ) : null}
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* Right Column: Large Dark Circle with Profile Portrait */}
        {!stackHero ? photoElement : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 48,
    paddingBottom: 16,
    width: '100%',
  },
  containerMobile: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 44,
  },
  heroRowMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 28,
  },
  textColumn: {
    flex: 1.15,
    width: '100%',
    minWidth: 0,
    maxWidth: 620,
  },
  textColumnStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    maxWidth: '100%',
  },
  greeting: {
    fontFamily: FONTS.sans,
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  name: {
    fontFamily: FONTS.sans,
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: -0.4,
    marginBottom: 8,
  },
  nameMobile: {
    fontSize: 24,
  },
  roleTitle: {
    fontFamily: FONTS.sans,
    fontWeight: '800',
    color: COLORS.accent,
    letterSpacing: -1.4,
    marginBottom: 14,
  },
  roleTitleDesktop: {
    fontSize: 56,
    lineHeight: 62,
  },
  roleTitleTablet: {
    fontSize: 44,
    lineHeight: 50,
  },
  roleTitleMobile: {
    fontSize: 34,
    lineHeight: 42,
    letterSpacing: -0.7,
  },
  roleTitleSmall: {
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.textMuted,
    marginBottom: 22,
    maxWidth: 540,
  },
  subtitleMobile: {
    fontSize: 14,
    lineHeight: 21,
  },
  socialGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 26,
  },
  socialIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIconBtnHover: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentSoft,
  },
  webHoverLift: {
    transform: [{ translateY: -2 }],
  } as unknown as ViewStyle,
  socialIconBtnPressed: {
    transform: [{ scale: 0.96 }],
  },
  ctaGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 34,
  },
  ctaGroupMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    width: '100%',
    gap: 12,
  },
  fullWidthButton: {
    width: '100%',
  },
  statsBar: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    backgroundColor: COLORS.bgElevated,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    paddingVertical: 18,
    paddingHorizontal: 22,
    gap: 20,
    alignSelf: 'flex-start',
    maxWidth: '100%',
  },
  statsBarMobile: {
    width: '100%',
    flexDirection: 'column',
    flexWrap: 'nowrap',
    alignItems: 'stretch',
    alignSelf: 'stretch',
    paddingVertical: 16,
    paddingHorizontal: 18,
    gap: 12,
  },
  statItem: {
    gap: 4,
    minWidth: 0,
  },
  statItemMobile: {
    width: '100%',
  },
  statValue: {
    fontFamily: FONTS.sans,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: COLORS.accent,
  },
  statLabel: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  statDividerHorizontal: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  photoColumn: {
    flex: 0.95,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoColumnMobile: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    width: '100%',
    alignItems: 'center',
  },
  circleBackdrop: {
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    ...(Platform.OS === 'web'
      ? ({ boxShadow: '0 24px 60px -18px rgba(0, 0, 0, 0.75)' } as object)
      : {}),
  },
});
