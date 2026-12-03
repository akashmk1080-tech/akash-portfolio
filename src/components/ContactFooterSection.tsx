import React, { useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, webTransitionStyle } from '../constants/theme';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { useResponsive } from '../hooks/useResponsive';
import { ActionButton } from './ActionButton';
import { GlassCard } from './GlassCard';
import { SectionHeader } from './SectionHeader';

export function ContactFooterSection() {
  const { isMobile, isWideLayout } = useResponsive();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(() => {});
  };

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    Linking.openURL(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`).catch(() => {});

    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <View>
      <SectionHeader
        eyebrow="Get In Touch"
        title="Let's Connect"
        subtitle="Open to SWE & AI Internship opportunities, collaborations, and interesting technical conversations."
      />

      <View style={[styles.grid, !isWideLayout && styles.gridMobile]}>
        {/* Direct Recruiter Links */}
        <View style={[styles.linksColumn, !isWideLayout && styles.columnStacked]}>
          <GlassCard interactive={false} style={[styles.infoCard, !isWideLayout && styles.infoCardStacked]}>
            <Text style={styles.infoTitle}>Direct Channels</Text>
            <Text style={styles.infoSubtitle}>
              Reach out directly via email or connect on GitHub and LinkedIn.
            </Text>

            <View style={styles.linksList}>
              {SOCIAL_LINKS.map((item) => {
                const isHovered = hoveredLink === item.id;
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => handleOpenLink(item.url)}
                    onHoverIn={() => setHoveredLink(item.id)}
                    onHoverOut={() => setHoveredLink(null)}
                    accessibilityRole="link"
                    style={({ pressed }) => [
                      styles.linkRow,
                      webTransitionStyle,
                      isHovered && styles.linkRowHovered,
                      pressed && styles.linkRowPressed,
                    ]}
                  >
                    <View style={styles.linkIconBox}>
                      <Ionicons name={item.icon} size={20} color={COLORS.accent} />
                    </View>
                    <View style={styles.linkTextGroup}>
                      <Text style={styles.linkLabel}>{item.label}</Text>
                      <Text style={styles.linkValue} numberOfLines={1}>
                        {item.value}
                      </Text>
                    </View>
                    <Ionicons
                      name="open-outline"
                      size={16}
                      color={isHovered ? COLORS.accent : COLORS.textSubtle}
                    />
                  </Pressable>
                );
              })}
            </View>
          </GlassCard>
        </View>

        {/* Contact Form UI */}
        <View style={[styles.formColumn, !isWideLayout && styles.columnStacked]}>
          <GlassCard interactive={false} style={styles.formCard}>
            <Text style={styles.formTitle}>Send a Message</Text>

            {submitted ? (
              <View style={styles.successBanner}>
                <Ionicons name="checkmark-circle" size={20} color={COLORS.emerald} />
                <Text style={styles.successText}>
                  Thanks for reaching out! Your message is ready — if your mail client didn&apos;t
                  open automatically, you can email me directly at {PROFILE.email}.
                </Text>
              </View>
            ) : null}

            {error ? (
              <View style={styles.errorBanner}>
                <Ionicons name="alert-circle" size={18} color={COLORS.danger} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Name</Text>
              <TextInput
                value={name}
                onChangeText={(val) => {
                  setName(val);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Your name"
                placeholderTextColor={COLORS.textSubtle}
                style={[styles.input, Platform.OS === 'web' && styles.webInputOutline]}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Email</Text>
              <TextInput
                value={email}
                onChangeText={(val) => {
                  setEmail(val);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="you@example.com"
                placeholderTextColor={COLORS.textSubtle}
                keyboardType="email-address"
                autoCapitalize="none"
                style={[styles.input, Platform.OS === 'web' && styles.webInputOutline]}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Message</Text>
              <TextInput
                value={message}
                onChangeText={(val) => {
                  setMessage(val);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Tell me about the role, project, or opportunity..."
                placeholderTextColor={COLORS.textSubtle}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                style={[
                  styles.input,
                  styles.textArea,
                  Platform.OS === 'web' && styles.webInputOutline,
                ]}
              />
            </View>

            <ActionButton
              label="Send Message"
              icon="send-outline"
              variant="primary"
              onPress={handleSubmit}
              style={[styles.submitButton, isMobile && styles.submitButtonMobile]}
            />
          </GlassCard>
        </View>
      </View>

      {/* Footer */}
      <View style={[styles.footer, isMobile && styles.footerMobile]}>
        <Text style={styles.footerText}>
          © {new Date().getFullYear()} {PROFILE.name} · Built with React Native &amp; Expo
        </Text>
        <Text style={styles.footerSubtext}>{PROFILE.location}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'stretch',
  },
  gridMobile: {
    flexDirection: 'column',
  },
  linksColumn: {
    flex: 1,
    minWidth: 0,
  },
  formColumn: {
    flex: 1.25,
    minWidth: 0,
  },
  columnStacked: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: 'auto',
    width: '100%',
  },
  infoCard: {
    height: '100%',
    gap: 14,
  },
  infoCardStacked: {
    height: 'auto',
  },
  infoTitle: {
    fontFamily: FONTS.sans,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  infoSubtitle: {
    fontFamily: FONTS.sans,
    fontSize: 14.5,
    lineHeight: 22,
    color: COLORS.textMuted,
    marginBottom: 4,
  },
  linksList: {
    gap: 12,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },
  linkRowHovered: {
    borderColor: COLORS.accentBorder,
    backgroundColor: COLORS.accentSoft,
  },
  linkRowPressed: {
    opacity: 0.88,
  },
  linkIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.accentSoft,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTextGroup: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  linkLabel: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  linkValue: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: COLORS.textMuted,
  },
  formCard: {
    gap: 16,
  },
  formTitle: {
    fontFamily: FONTS.sans,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 12,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.emeraldSoft,
    borderWidth: 1,
    borderColor: COLORS.emeraldBorder,
  },
  successText: {
    flex: 1,
    fontFamily: FONTS.sans,
    fontSize: 13.5,
    lineHeight: 20,
    color: '#A7F3D0',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1,
    borderColor: 'rgba(248, 113, 113, 0.35)',
  },
  errorText: {
    flex: 1,
    fontFamily: FONTS.sans,
    fontSize: 13.5,
    color: '#FCA5A5',
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontFamily: FONTS.sans,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  input: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: RADIUS.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: FONTS.sans,
    fontSize: 14.5,
    color: COLORS.textPrimary,
  },
  textArea: {
    minHeight: 110,
  },
  webInputOutline: {
    outlineStyle: 'none',
  } as unknown as ViewStyle,
  submitButton: {
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  submitButtonMobile: {
    width: '100%',
    alignSelf: 'stretch',
  },
  footer: {
    marginTop: 64,
    paddingTop: 24,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  footerMobile: {
    marginTop: 48,
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 6,
  },
  footerText: {
    fontFamily: FONTS.sans,
    fontSize: 13.5,
    color: COLORS.textMuted,
  },
  footerSubtext: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: COLORS.textSubtle,
  },
});
