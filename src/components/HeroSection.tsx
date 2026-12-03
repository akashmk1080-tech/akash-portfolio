import React, { useState } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, webGlassStyle, webTransitionStyle } from '../constants/theme';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { ActionButton } from './ActionButton';

interface HeroSectionProps {
  onViewProjects: () => void;
  onContactMe: () => void;
}

export function HeroSection({ onViewProjects, onContactMe }: HeroSectionProps) {
  const { isMobile, isTablet } = useResponsive();
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  const openExternal = (url: string) => {
    Linking.openURL(url).catch(() => {});
  };

  return (
    <View style={[styles.container, isMobile && styles.containerMobile]}>
      {/* Availability Badge */}
      <View style={[styles.badge, webGlassStyle]}>
        <View style={styles.pulseDotOuter}>
          <View style={styles.pulseDotInner} />
        </View>
        <Text style={styles.badgeText}>{PROFILE.availability}</Text>
      </View>

      {/* Name */}
      <Text
        style={[
          styles.name,
          isMobile ? styles.nameMobile : isTablet ? styles.nameTablet : styles.nameDesktop,
        ]}
      >
        {PROFILE.name}
      </Text>

      {/* Headline */}
      <Text style={[styles.headline, isMobile && styles.headlineMobile]}>
        {PROFILE.headline}
      </Text>

      {/* Location */}
      <View style={styles.locationRow}>
        <Ionicons name="location-outline" size={16} color={COLORS.cyan} />
        <Text style={styles.locationText}>{PROFILE.location}</Text>
      </View>

      {/* CTA Buttons & Social Icons */}
      <View style={[styles.actionsRow, isMobile && styles.actionsRowMobile]}>
        <View style={[styles.ctaGroup, isMobile && styles.ctaGroupMobile]}>
          <ActionButton
            label="View Projects"
            icon="arrow-forward-outline"
            variant="primary"
            onPress={onViewProjects}
            style={isMobile ? styles.fullWidthButton : undefined}
          />
          <ActionButton
            label="Contact Me"
            icon="chatbubble-ellipses-outline"
            variant="secondary"
            onPress={onContactMe}
            style={isMobile ? styles.fullWidthButton : undefined}
          />
        </View>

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
                  webGlassStyle,
                  webTransitionStyle,
                  isHovered && styles.socialIconBtnHover,
                  isHovered && Platform.OS === 'web' && styles.webHoverLift,
                  pressed && styles.socialIconBtnPressed,
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={isHovered ? COLORS.cyan : COLORS.textSecondary}
                />
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 56,
    paddingBottom: 24,
    maxWidth: 820,
  },
  containerMobile: {
    paddingTop: 28,
    paddingBottom: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.emeraldSoft,
    borderWidth: 1,
    borderColor: COLORS.emeraldBorder,
    marginBottom: 24,
  },
  pulseDotOuter: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(16, 185, 129, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.emerald,
  },
  badgeText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    fontWeight: '600',
    color: '#6EE7B7',
    letterSpacing: 0.3,
  },
  name: {
    fontFamily: FONTS.sans,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -1.6,
    marginBottom: 14,
  },
  nameDesktop: {
    fontSize: 64,
    lineHeight: 70,
  },
  nameTablet: {
    fontSize: 52,
    lineHeight: 58,
  },
  nameMobile: {
    fontSize: 40,
    lineHeight: 46,
    letterSpacing: -1.0,
  },
  headline: {
    fontFamily: FONTS.sans,
    fontSize: 21,
    lineHeight: 30,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginBottom: 16,
  },
  headlineMobile: {
    fontSize: 17,
    lineHeight: 25,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 32,
  },
  locationText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 18,
  },
  actionsRowMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 16,
  },
  ctaGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ctaGroupMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  fullWidthButton: {
    width: '100%',
  },
  socialGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  socialIconBtn: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.glassBg,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIconBtnHover: {
    borderColor: COLORS.cyanBorder,
    backgroundColor: COLORS.cyanSoft,
  },
  webHoverLift: {
    transform: [{ translateY: -2 }],
  } as unknown as ViewStyle,
  socialIconBtnPressed: {
    transform: [{ scale: 0.96 }],
  },
});
