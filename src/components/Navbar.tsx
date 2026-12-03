import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING, webGlassStyle, webTransitionStyle } from '../constants/theme';
import { PROFILE } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';

export type SectionKey = 'hero' | 'about' | 'skills' | 'projects' | 'education' | 'contact';

interface NavbarProps {
  onNavigate: (section: SectionKey) => void;
  activeSection?: SectionKey;
}

const NAV_ITEMS: { key: SectionKey; label: string }[] = [
  { key: 'hero', label: 'Home' },
  { key: 'about', label: 'About me' },
  { key: 'skills', label: 'Skills' },
  { key: 'projects', label: 'Portfolio' },
  { key: 'education', label: 'Education' },
  { key: 'contact', label: 'Contact me' },
];

export function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const { isSmallPhone, isCompactNav, horizontalPadding } = useResponsive();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [hireHovered, setHireHovered] = useState(false);

  const handlePress = (key: SectionKey) => {
    setMenuOpen(false);
    onNavigate(key);
  };

  return (
    <View style={[styles.wrapper, webGlassStyle, { paddingHorizontal: horizontalPadding }]}>
      <View style={[styles.bar, isSmallPhone && styles.barSmall]}>
        {/* Left: Bold Orange Brand */}
        <Pressable
          onPress={() => handlePress('hero')}
          accessibilityRole="button"
          accessibilityLabel="Scroll to top"
          style={styles.brand}
        >
          <Text style={[styles.brandLogo, isSmallPhone && styles.brandLogoSmall]}>
            {PROFILE.name.toUpperCase()}
          </Text>
        </Pressable>

        {/* Center: Clean Nav Links (Desktop) */}
        {!isCompactNav ? (
          <View style={styles.navLinks}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.key;
              const isHovered = hoveredKey === item.key;
              return (
                <Pressable
                  key={item.key}
                  onPress={() => handlePress(item.key)}
                  onHoverIn={() => setHoveredKey(item.key)}
                  onHoverOut={() => setHoveredKey(null)}
                  accessibilityRole="button"
                  style={[styles.navLink, webTransitionStyle]}
                >
                  <Text
                    style={[
                      styles.navLinkText,
                      (isActive || isHovered) && styles.navLinkTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {/* Right: Hire Me CTA or Mobile Menu Toggle */}
        {isCompactNav ? (
          <View style={styles.mobileRightGroup}>
            <Pressable
              onPress={() => handlePress('contact')}
              style={[styles.hireButtonSmall, isSmallPhone && styles.hireButtonCompact]}
            >
              <Text style={[styles.hireButtonText, isSmallPhone && styles.hireButtonTextSmall]}>
                Contact Me
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setMenuOpen((prev) => !prev)}
              accessibilityRole="button"
              accessibilityLabel={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              style={styles.menuButton}
            >
              <Ionicons
                name={menuOpen ? 'close-outline' : 'menu-outline'}
                size={22}
                color={COLORS.textPrimary}
              />
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={() => handlePress('contact')}
            onHoverIn={() => setHireHovered(true)}
            onHoverOut={() => setHireHovered(false)}
            accessibilityRole="button"
            style={[
              styles.hireButton,
              webTransitionStyle,
              hireHovered && styles.hireButtonHover,
              hireHovered && Platform.OS === 'web' && styles.webHoverLift,
            ]}
          >
            <Text style={styles.hireButtonText}>Contact Me</Text>
          </Pressable>
        )}
      </View>

      {isCompactNav && menuOpen ? (
        <View style={[styles.mobileMenu, webGlassStyle]}>
          {NAV_ITEMS.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => handlePress(item.key)}
              style={({ pressed }) => [
                styles.mobileMenuItem,
                pressed && styles.mobileMenuItemPressed,
              ]}
            >
              <Text
                style={[
                  styles.mobileMenuText,
                  activeSection === item.key && styles.mobileMenuTextActive,
                ]}
              >
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: Platform.OS === 'web' ? ('sticky' as unknown as 'relative') : 'relative',
    top: 0,
    zIndex: 50,
    backgroundColor: 'rgba(18, 18, 18, 0.88)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    paddingVertical: 14,
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    maxWidth: SPACING.maxWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  barSmall: {
    gap: 8,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandLogo: {
    fontFamily: FONTS.sans,
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.accent,
    letterSpacing: 1.2,
  },
  brandLogoSmall: {
    fontSize: 17,
    letterSpacing: 0.8,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  navLink: {
    paddingVertical: 6,
  },
  navLinkText: {
    fontFamily: FONTS.sans,
    fontSize: 14.5,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  navLinkTextActive: {
    color: COLORS.accent,
    fontWeight: '600',
  },
  hireButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: RADIUS.sm,
  },
  hireButtonSmall: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
  },
  hireButtonCompact: {
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  hireButtonHover: {
    backgroundColor: COLORS.accentLight,
  },
  webHoverLift: {
    transform: [{ translateY: -1 }],
  } as unknown as ViewStyle,
  hireButtonText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  hireButtonTextSmall: {
    fontSize: 12.5,
  },
  mobileRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuButton: {
    padding: 7,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  mobileMenu: {
    width: '100%',
    maxWidth: SPACING.maxWidth,
    marginTop: 12,
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: RADIUS.md,
    padding: 8,
    gap: 4,
  },
  mobileMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: RADIUS.sm,
  },
  mobileMenuItemPressed: {
    backgroundColor: COLORS.accentSoft,
  },
  mobileMenuText: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  mobileMenuTextActive: {
    color: COLORS.accent,
    fontWeight: '600',
  },
});
