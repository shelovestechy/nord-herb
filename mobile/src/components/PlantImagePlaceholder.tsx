import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

type PlantImagePlaceholderProps = {
  compact?: boolean;
  label?: string;
};

export function PlantImagePlaceholder({
  compact = false,
  label = 'KUVA TULOSSA',
}: PlantImagePlaceholderProps) {
  return (
    <View
      accessibilityLabel={label.toLocaleLowerCase('fi')}
      style={[styles.frame, compact ? styles.compactFrame : styles.detailFrame]}
    >
      <Text style={[styles.mark, compact && styles.compactMark]}>❋</Text>
      <Text style={[styles.label, compact && styles.compactLabel]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    backgroundColor: colors.paperLight,
    borderColor: colors.paperLine,
    borderWidth: 1,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  compactFrame: {
    height: 128,
    width: 104,
  },
  detailFrame: {
    aspectRatio: 1.45,
    width: '100%',
  },
  mark: {
    color: colors.moss,
    fontSize: 76,
    opacity: 0.5,
  },
  compactMark: {
    fontSize: 43,
  },
  label: {
    bottom: 10,
    color: colors.moss,
    fontFamily: typography.body,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.2,
    position: 'absolute',
  },
  compactLabel: {
    bottom: 9,
    fontSize: 7,
    letterSpacing: 0.8,
  },
});
