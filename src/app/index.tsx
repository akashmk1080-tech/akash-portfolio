import React, { useRef, useState } from 'react';
import {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Head from 'expo-router/head';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AboutSection } from '../components/AboutSection';
import { ContactFooterSection } from '../components/ContactFooterSection';
import { EducationSection } from '../components/EducationSection';
import { HeroSection } from '../components/HeroSection';
import { Navbar, SectionKey } from '../components/Navbar';
import { ProjectsSection } from '../components/ProjectsSection';
import { SkillsSection } from '../components/SkillsSection';
import { COLORS, SPACING } from '../constants/theme';
import { useResponsive } from '../hooks/useResponsive';

export default function PortfolioScreen() {
  const { horizontalPadding, sectionGap } = useResponsive();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const sectionOffsets = useRef<Record<SectionKey, number>>({
    hero: 0,
    about: 0,
    skills: 0,
    projects: 0,
    education: 0,
    contact: 0,
  });
  const [activeSection, setActiveSection] = useState<SectionKey>('hero');

  const setSectionOffset = (key: SectionKey, y: number) => {
    sectionOffsets.current[key] = y;
  };

  const scrollToSection = (key: SectionKey) => {
    const targetY = key === 'hero' ? 0 : Math.max(0, sectionOffsets.current[key] - 84);
    setActiveSection(key);
    scrollRef.current?.scrollTo({ y: targetY, animated: true });
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollY = event.nativeEvent.contentOffset.y + 140;
    const ordered: SectionKey[] = ['hero', 'about', 'skills', 'projects', 'education', 'contact'];
    let current: SectionKey = 'hero';

    for (const key of ordered) {
      if (scrollY >= sectionOffsets.current[key]) {
        current = key;
      }
    }

    if (current !== activeSection) {
      setActiveSection(current);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Head>
        <title>Akash MK — Software &amp; Agentic AI Developer</title>
        <meta
          name="description"
          content="Portfolio of Akash MK, B.E. AI & ML student at KSIT Bengaluru building Agentic AI systems, full-stack mobile/web apps, and machine learning solutions."
        />
      </Head>

      {/* Ambient dark navy & cyan background */}
      <LinearGradient
        colors={['#070B14', '#0B1120', '#070B14']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="none" style={styles.glowTopRight} />
      <View pointerEvents="none" style={styles.glowMidLeft} />

      <ScrollView
        ref={scrollRef}
        onScroll={handleScroll}
        scrollEventThrottle={32}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
        contentContainerStyle={styles.scrollContent}
      >
        <Navbar onNavigate={scrollToSection} activeSection={activeSection} />

        <View style={[styles.mainContainer, { paddingHorizontal: horizontalPadding }]}>
          <View style={styles.innerContent}>
            <View onLayout={(e: LayoutChangeEvent) => setSectionOffset('hero', e.nativeEvent.layout.y)}>
              <HeroSection
                onViewProjects={() => scrollToSection('projects')}
                onContactMe={() => scrollToSection('contact')}
              />
            </View>

            <View
              onLayout={(e: LayoutChangeEvent) => setSectionOffset('about', e.nativeEvent.layout.y)}
              style={{ marginTop: sectionGap }}
            >
              <AboutSection />
            </View>

            <View
              onLayout={(e: LayoutChangeEvent) => setSectionOffset('skills', e.nativeEvent.layout.y)}
              style={{ marginTop: sectionGap }}
            >
              <SkillsSection />
            </View>

            <View
              onLayout={(e: LayoutChangeEvent) =>
                setSectionOffset('projects', e.nativeEvent.layout.y)
              }
              style={{ marginTop: sectionGap }}
            >
              <ProjectsSection />
            </View>

            <View
              onLayout={(e: LayoutChangeEvent) =>
                setSectionOffset('education', e.nativeEvent.layout.y)
              }
              style={{ marginTop: sectionGap }}
            >
              <EducationSection />
            </View>

            <View
              onLayout={(e: LayoutChangeEvent) =>
                setSectionOffset('contact', e.nativeEvent.layout.y)
              }
              style={{ marginTop: sectionGap }}
            >
              <ContactFooterSection />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  mainContainer: {
    width: '100%',
    alignItems: 'center',
  },
  innerContent: {
    width: '100%',
    maxWidth: SPACING.maxWidth,
  },
  glowTopRight: {
    position: 'absolute',
    top: -120,
    right: -120,
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: 'rgba(34, 211, 238, 0.08)',
    ...(Platform.OS === 'web' ? ({ filter: 'blur(90px)' } as object) : {}),
  },
  glowMidLeft: {
    position: 'absolute',
    top: 520,
    left: -160,
    width: 380,
    height: 380,
    borderRadius: 190,
    backgroundColor: 'rgba(6, 182, 212, 0.05)',
    ...(Platform.OS === 'web' ? ({ filter: 'blur(90px)' } as object) : {}),
  },
});
