import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import type { UiText } from '../i18n/uiText';
import type { Herb, SafetyLevel } from '../types/herb';
import { PlantImagePlaceholder } from './PlantImagePlaceholder';

const safetyColors: Record<SafetyLevel, string> = {
  safe: colors.safe,
  caution: colors.caution,
  toxic: colors.toxic,
  deadly: colors.deadly,
};

type HerbDetailProps = {
  herb: Herb;
  text: UiText;
  language: string;
  onToggleLanguage: () => void;
  onBack: () => void;
};

type DetailSectionProps = {
  label: string;
  children: string;
};

function DetailSection({ label, children }: DetailSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{label}</Text>
      <Text style={styles.sectionText}>{children}</Text>
    </View>
  );
}

export function HerbDetail({ herb, text, language, onToggleLanguage, onBack }: HerbDetailProps) {
  const safetyColor = safetyColors[herb.safetyLevel];
  const isReviewed = herb.reviewStatus === 'reviewed';

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.appBar}>
        <Pressable
          accessibilityLabel={text.backAccessibility}
          accessibilityRole="button"
          onPress={onBack}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Text style={styles.backArrow}>←</Text>
          <Text style={styles.backText}>{text.back}</Text>
        </Pressable>
        <Pressable onPress={onToggleLanguage} accessibilityRole="button">
          <Text style={styles.language}>{language}</Text>
        </Pressable>
      </View>

      <View style={styles.sheet}>
        <View style={styles.catalogueLine}>
          <Text style={styles.number}>NO. {String(herb.number).padStart(3, '0')}</Text>
          <Text style={styles.collection}>{text.collectionName}</Text>
        </View>

        <View style={styles.specimen} accessibilityElementsHidden>
          {herb.imageSource ? (
            <Image source={herb.imageSource} style={styles.image} resizeMode="cover" />
          ) : (
            <PlantImagePlaceholder label={text.imageComing} />
          )}
        </View>

        <Text style={styles.name}>{herb.name}</Text>
        <Text style={styles.scientificName}>{herb.scientificName}</Text>

        <View style={[styles.safetyBanner, { borderColor: safetyColor }]}>
          <View style={[styles.safetyDot, { backgroundColor: safetyColor }]} />
          <View style={styles.safetyCopy}>
            <Text style={[styles.safetyLabel, { color: safetyColor }]}>{text.safety}</Text>
            <Text style={styles.safetyValue}>{text.safetyLabels[herb.safetyLevel]}</Text>
          </View>
        </View>

        <View style={styles.twoColumns}>
          <View style={styles.column}>
            <Text style={styles.sectionLabel}>{text.habitat}</Text>
            <Text style={styles.compactText}>{herb.found}</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.sectionLabel}>{text.season}</Text>
            <Text style={styles.compactText}>{herb.season}</Text>
          </View>
        </View>

        <DetailSection label={text.parts}>{herb.parts}</DetailSection>
        <DetailSection label={text.uses}>{herb.uses}</DetailSection>
        <DetailSection label={text.caution}>{herb.safety}</DetailSection>

        <View style={styles.fieldNote}>
          <Text style={styles.fieldNoteMark}>✦</Text>
          <View style={styles.fieldNoteCopy}>
            <Text style={styles.fieldNoteLabel}>{text.note}</Text>
            <Text style={styles.fieldNoteText}>{herb.fieldNote}</Text>
          </View>
        </View>

        <View style={styles.sources}>
          <View style={styles.sourcesHeading}>
            <Text style={styles.sourcesTitle}>{text.sources}</Text>
            <View style={[styles.reviewBadge, isReviewed && styles.reviewBadgeReady]}>
              <Text style={[styles.reviewBadgeText, isReviewed && styles.reviewBadgeTextReady]}>
                {isReviewed ? text.reviewed : text.draft}
              </Text>
            </View>
          </View>
          {herb.sources.length > 0 ? (
            herb.sources.map((source) => (
              <Text key={source} style={styles.sourceText}>• {source}</Text>
            ))
          ) : (
            <Text style={styles.sourceText}>
              {text.sourcesMissing}
            </Text>
          )}
        </View>
      </View>

      <Text style={styles.disclaimer}>
        {text.disclaimer}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    paddingBottom: 42,
    paddingHorizontal: 20,
  },
  appBar: {
    alignItems: 'center',
    borderBottomColor: colors.paperLine,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 66,
  },
  backButton: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    minHeight: 44,
  },
  pressed: {
    opacity: 0.6,
  },
  backArrow: {
    color: colors.pine,
    fontSize: 22,
  },
  backText: {
    color: colors.pine,
    fontFamily: typography.body,
    fontSize: 13,
    fontWeight: '700',
  },
  language: {
    color: colors.pine,
    fontFamily: typography.body,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  sheet: {
    backgroundColor: colors.oldPaper,
    borderColor: colors.paperLine,
    borderRadius: 10,
    borderWidth: 1,
    boxShadow: '0 4px 12px rgba(41, 56, 47, 0.09)',
    marginTop: 24,
    padding: 18,
  },
  catalogueLine: {
    alignItems: 'center',
    borderBottomColor: colors.paperLine,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
  },
  number: {
    color: colors.moss,
    fontFamily: typography.body,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  collection: {
    color: colors.mutedInk,
    fontFamily: typography.body,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  specimen: {
    paddingVertical: 18,
  },
  image: {
    aspectRatio: 1.45,
    borderColor: colors.paperLine,
    borderWidth: 1,
    width: '100%',
  },
  name: {
    color: colors.forestInk,
    fontFamily: typography.heading,
    fontSize: 39,
    lineHeight: 43,
  },
  scientificName: {
    color: colors.mutedInk,
    fontFamily: typography.heading,
    fontSize: 16,
    fontStyle: 'italic',
    marginTop: 3,
  },
  safetyBanner: {
    alignItems: 'center',
    borderLeftWidth: 3,
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  safetyDot: {
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  safetyCopy: {
    flex: 1,
  },
  safetyLabel: {
    fontFamily: typography.body,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  safetyValue: {
    color: colors.forestInk,
    fontFamily: typography.body,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  twoColumns: {
    borderBottomColor: colors.paperLine,
    borderTopColor: colors.paperLine,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: 20,
    marginTop: 22,
    paddingVertical: 16,
  },
  column: {
    flex: 1,
  },
  section: {
    borderBottomColor: colors.paperLine,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingVertical: 17,
  },
  sectionLabel: {
    color: colors.pine,
    fontFamily: typography.body,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  compactText: {
    color: colors.forestInk,
    fontFamily: typography.body,
    fontSize: 12,
    lineHeight: 17,
  },
  sectionText: {
    color: colors.forestInk,
    fontFamily: typography.body,
    fontSize: 14,
    lineHeight: 21,
  },
  fieldNote: {
    backgroundColor: colors.paperLight,
    borderColor: colors.paperLine,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 11,
    marginTop: 20,
    padding: 13,
  },
  fieldNoteMark: {
    color: colors.moss,
    fontSize: 18,
  },
  fieldNoteCopy: {
    flex: 1,
  },
  fieldNoteLabel: {
    color: colors.pine,
    fontFamily: typography.body,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  fieldNoteText: {
    color: colors.mutedInk,
    fontFamily: typography.heading,
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
    marginTop: 4,
  },
  sources: {
    marginTop: 24,
  },
  sourcesHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sourcesTitle: {
    color: colors.forestInk,
    fontFamily: typography.heading,
    fontSize: 23,
  },
  reviewBadge: {
    borderColor: colors.unreviewed,
    borderRadius: 4,
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  reviewBadgeReady: {
    borderColor: colors.safe,
  },
  reviewBadgeText: {
    color: colors.unreviewed,
    fontFamily: typography.body,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },
  reviewBadgeTextReady: {
    color: colors.safe,
  },
  sourceText: {
    color: colors.mutedInk,
    fontFamily: typography.body,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
  },
  disclaimer: {
    borderLeftColor: colors.ochre,
    borderLeftWidth: 3,
    color: colors.mutedInk,
    fontFamily: typography.body,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});
