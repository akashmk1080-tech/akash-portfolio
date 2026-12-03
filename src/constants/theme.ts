import { Platform, ViewStyle } from 'react-native';

export const COLORS = {
  bgPrimary: '#121212',
  bgSecondary: '#161616',
  bgElevated: '#1B1B1B',
  glassBg: '#1B1B1B',
  glassBgHover: '#222222',
  glassBorder: 'rgba(255, 255, 255, 0.09)',
  glassBorderHover: 'rgba(253, 111, 0, 0.5)',
  textPrimary: '#FFFFFF',
  textSecondary: '#D4D4D4',
  textMuted: '#9A9A9A',
  textSubtle: '#737373',
  accent: '#FD6F00',
  accentDark: '#E45D00',
  accentLight: '#FF8524',
  accentSoft: 'rgba(253, 111, 0, 0.14)',
  accentBorder: 'rgba(253, 111, 0, 0.38)',
  emerald: '#10B981',
  emeraldSoft: 'rgba(16, 185, 129, 0.14)',
  emeraldBorder: 'rgba(16, 185, 129, 0.35)',
  danger: '#F87171',
  dangerSoft: 'rgba(248, 113, 113, 0.12)',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  sectionGap: 84,
  sectionGapMobile: 56,
  maxWidth: 1140,
} as const;

export const RADIUS = {
  sm: 8,
  md: 10,
  lg: 16,
  pill: 9999,
} as const;

export const FONTS = {
  sans: Platform.select({
    web: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    ios: 'System',
    android: 'sans-serif',
    default: 'System',
  }),
  mono: Platform.select({
    web: '"JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, monospace',
    ios: 'Menlo',
    android: 'monospace',
    default: 'monospace',
  }),
};

export const webGlassStyle: ViewStyle =
  Platform.OS === 'web'
    ? ({
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      } as unknown as ViewStyle)
    : {};

export const webTransitionStyle: ViewStyle =
  Platform.OS === 'web'
    ? ({
        transitionProperty: 'transform, border-color, background-color, box-shadow, opacity',
        transitionDuration: '200ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      } as unknown as ViewStyle)
    : {};
