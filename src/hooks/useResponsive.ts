import { useWindowDimensions } from 'react-native';
import { SPACING } from '../constants/theme';

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isSmallPhone = width < 380;
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;
  const isCompactNav = width < 880;
  const isTwoColumn = width >= 720;
  const isWideLayout = width >= 800;

  const horizontalPadding = isSmallPhone ? 16 : isMobile ? 20 : isTablet ? 28 : 40;
  const sectionGap = isMobile ? SPACING.sectionGapMobile : SPACING.sectionGap;

  return {
    width,
    height,
    isSmallPhone,
    isMobile,
    isTablet,
    isDesktop,
    isCompactNav,
    isTwoColumn,
    isWideLayout,
    horizontalPadding,
    sectionGap,
  };
}
