import { useWindowDimensions } from 'react-native';
import { SPACING } from '../constants/theme';

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;

  const horizontalPadding = isMobile ? 20 : isTablet ? 32 : 40;
  const sectionGap = isMobile ? SPACING.sectionGapMobile : SPACING.sectionGap;

  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    horizontalPadding,
    sectionGap,
  };
}
