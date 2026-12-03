import { Platform, ViewStyle } from 'react-native';

export const COLORS = {
  bgPrimary: '#070B14',
  bgSecondary: '#0B1120',
  bgElevated: '#0F172A',
  glassBg: 'rgba(15, 23, 42, 0.65)',
  glassBgHover: 'rgba(15, 23, 42, 0.85)',
  glassBorder: 'rgba(148, 163, 184, 0.14)',
  glassBorderHover: 'rgba(34, 211, 238, 0.45)',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  textSubtle: '#64748B',
  cyan: '#22D3EE',
  cyanDark: '#06B6D4',
  cyanDeep: '#0891B2',
  cyanSoft: 'rgba(34, 211, 238, 0.12)',
  cyanBorder: 'rgba(34, 211, 238, 0.28)',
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
  sectionGap: 88,
  sectionGapMobile: 56,
  maxWidth: 1120,
} as const;

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 20,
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
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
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
