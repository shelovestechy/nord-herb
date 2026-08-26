import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import type { UiText } from '../i18n/uiText';
import type { HerbPreview, SafetyLevel } from '../types/herb';
import { PlantImagePlaceholder } from './PlantImagePlaceholder';

const safetyColors: Record<SafetyLevel, string> = {
  safe: colors.safe,
  caution: colors.caution,
  toxic: colors.toxic,
  deadly: colors.deadly,
};

type HerbCardProps = {
  herb: HerbPreview;
  text: UiText;
  onPress?: () => void;
};

export function HerbCard({ herb, text, onPress }: HerbCardProps) {
  const safetyColor = safetyColors[herb.safetyLevel];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={text.openAccessibility(herb.name)}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.topLine}>
        <Text style={styles.number}>NO. {String(herb.number).padStart(3, '0')}</Text>
        <View style={styles.safetyRow}>
          <View style={[styles.safetyDot, { backgroundColor: safetyColor }]} />
          <Text style={[styles.safetyText, { color: safetyColor }]}>
            {text.safetyLabels[herb.safetyLevel]}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        {herb.imageSource ? (
          <Image source={herb.imageSource} style={styles.image} resizeMode="cover" />
        ) : (
          <PlantImagePlaceholder compact label={text.imageComing} />
        )}

        <View style={styles.details}>
          <Text style={styles.name}>{herb.name}</Text>
          <Text style={styles.scientificName}>{herb.scientificName}</Text>
          <View style={styles.rule} />
          <Text style={styles.meta}>{herb.season}</Text>
          <Text style={styles.meta}>{herb.found}</Text>
          <Text style={styles.open}>{text.openHerb}  →</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.oldPaper,
    borderColor: colors.paperLine,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 16,
    padding: 16,
    boxShadow: '0 3px 8px rgba(41, 56, 47, 0.08)',
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.995 }],
  },
  topLine: {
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
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  safetyRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  safetyDot: {
    borderRadius: 4,
    height: 8,
    width: 8,
  },
  safetyText: {
    fontFamily: typography.body,
    fontSize: 11,
    fontWeight: '700',
  },
  content: {
    flexDirection: 'row',
    gap: 16,
    paddingTop: 16,
  },
  details: {
    flex: 1,
    minWidth: 0,
  },
  image: {
    backgroundColor: colors.paperLight,
    borderColor: colors.paperLine,
    borderWidth: 1,
    height: 128,
    width: 104,
  },
  name: {
    color: colors.forestInk,
    fontFamily: typography.heading,
    fontSize: 25,
    lineHeight: 29,
  },
  scientificName: {
    color: colors.mutedInk,
    fontFamily: typography.heading,
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 2,
  },
  rule: {
    backgroundColor: colors.paperLine,
    height: StyleSheet.hairlineWidth,
    marginVertical: 10,
    width: 42,
  },
  meta: {
    color: colors.mutedInk,
    fontFamily: typography.body,
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 2,
  },
  open: {
    color: colors.pine,
    fontFamily: typography.body,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 10,
  },
});
