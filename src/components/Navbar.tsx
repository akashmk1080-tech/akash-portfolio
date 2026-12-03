import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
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
  { key: 'about', label: 'About' },
  { key: 'skills', label: 'Skills' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'contact', label: 'Contact' },
];

export function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const { isMobile, horizontalPadding } = useResponsive();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const handlePress = (key: SectionKey) => {
    setMenuOpen(false);
    onNavigate(key);
  };

  return (
    <View style={[styles.wrapper, { paddingHorizontal: horizontalPadding }]}>
      <View style={[styles.bar, webGlassStyle]}>
        <Pressable
          onPress={() => handlePress('hero')}
          accessibilityRole="button"
          accessibilityLabel="Scroll to top"
          style={styles.brand}
        >
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>{PROFILE.initials}</Text>
          </View>
          <Text style={styles.brandName}>{PROFILE.name}</Text>
        </Pressable>

        {isMobile ? (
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
        ) : (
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
                  style={[
                    styles.navLink,
                    webTransitionStyle,
                    (isActive || isHovered) && styles.navLinkActive,
                  ]}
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
        )}
      </View>

      {isMobile && menuOpen ? (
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
              <Text style={styles.mobileMenuText}>{item.label}</Text>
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
    paddingTop: 14,
    paddingBottom: 8,
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    maxWidth: SPACING.maxWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(11, 17, 32, 0.78)',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.cyanSoft,
    borderWidth: 1,
    borderColor: COLORS.cyanBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontFamily: FONTS.mono,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.cyan,
  },
  brandName: {
    fontFamily: FONTS.sans,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  navLink: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.sm,
  },
  navLinkActive: {
    backgroundColor: COLORS.cyanSoft,
  },
  navLinkText: {
    fontFamily: FONTS.sans,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textMuted,
  },
  navLinkTextActive: {
    color: COLORS.cyan,
  },
  menuButton: {
    padding: 6,
    borderRadius: RADIUS.sm,
    backgroundColor: 'rgba(148, 163, 184, 0.08)',
  },
  mobileMenu: {
    width: '100%',
    maxWidth: SPACING.maxWidth,
    marginTop: 8,
    backgroundColor: 'rgba(11, 17, 32, 0.94)',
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
    backgroundColor: COLORS.cyanSoft,
  },
  mobileMenuText: {
    fontFamily: FONTS.sans,
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
});
