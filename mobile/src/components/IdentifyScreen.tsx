import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import type { UiText } from '../i18n/uiText';
import { identifyPlant } from '../services/identificationApi';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import type { Language } from '../types/herb';
import type { IdentificationResult } from '../types/identification';

type IdentifyScreenProps = {
  language: Language;
  text: UiText;
  onToggleLanguage: () => void;
  onOpenHerb: (herbId: string) => void;
};

export function IdentifyScreen({ language, text, onToggleLanguage, onOpenHerb }: IdentifyScreenProps) {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const usePickerResult = (pickerResult: ImagePicker.ImagePickerResult) => {
    if (!pickerResult.canceled && pickerResult.assets[0]?.uri) {
      setImageUri(pickerResult.assets[0].uri);
      setResult(null);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('NordHerb', text.cameraPermission);
      return;
    }

    try {
      usePickerResult(await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      }));
    } catch {
      Alert.alert('NordHerb', text.imageError);
    }
  };

  const choosePhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('NordHerb', text.photoPermission);
      return;
    }

    try {
      usePickerResult(await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      }));
    } catch {
      Alert.alert('NordHerb', text.imageError);
    }
  };

  const runIdentification = async () => {
    if (!imageUri || isLoading) return;
    setIsLoading(true);
    setResult(null);
    try {
      setResult(await identifyPlant(imageUri, language));
    } catch {
      Alert.alert('NordHerb', text.imageError);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
      <View style={styles.appBar}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}><Text style={styles.brandSymbol}>✦</Text></View>
          <Text style={styles.brand}>NordHerb</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={onToggleLanguage}>
          <Text style={styles.language}>{text.languageName}</Text>
        </Pressable>
      </View>

      <View style={styles.intro}>
        <Text style={styles.eyebrow}>{text.identifyEyebrow}</Text>
        <Text style={styles.title}>{text.identifyTitle}</Text>
        <Text style={styles.description}>{text.identifyIntro}</Text>
      </View>

      <View style={styles.privacyNote}>
        <Text style={styles.privacyMark}>✦</Text>
        <View style={styles.privacyCopy}>
          <Text style={styles.privacyTitle}>{text.privacyTitle}</Text>
          <Text style={styles.privacyText}>{text.privacyText}</Text>
        </View>
      </View>

      {imageUri ? (
        <View style={styles.photoSheet}>
          <Image accessibilityLabel="Selected plant" source={{ uri: imageUri }} style={styles.photo} />
          <Pressable onPress={() => { setImageUri(null); setResult(null); }}>
            <Text style={styles.changePhoto}>{text.changePhoto}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.photoPlaceholder}>
          <Text style={styles.photoMark}>❋</Text>
          <Text style={styles.photoHint}>{text.imageComing}</Text>
        </View>
      )}

      <View style={styles.photoActions}>
        <Pressable onPress={takePhoto} style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
          <Text style={styles.secondaryButtonText}>⌁  {text.takePhoto}</Text>
        </Pressable>
        <Pressable onPress={choosePhoto} style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
          <Text style={styles.secondaryButtonText}>▧  {text.choosePhoto}</Text>
        </Pressable>
      </View>

      <Pressable
        disabled={!imageUri || isLoading}
        onPress={runIdentification}
        style={({ pressed }) => [
          styles.primaryButton,
          (!imageUri || isLoading) && styles.primaryButtonDisabled,
          pressed && styles.pressed,
        ]}
      >
        {isLoading ? <ActivityIndicator color={colors.paperLight} /> : <Text style={styles.primaryButtonText}>{text.identifyButton}</Text>}
      </Pressable>

      {!result && <Text style={styles.demoInfo}>{text.demoInfo}</Text>}

      {result && (
        <View style={styles.results}>
          <View style={styles.resultsHeading}>
            <Text style={styles.resultsTitle}>{text.resultsTitle}</Text>
            {result.mode === 'demo' && <Text style={styles.demoBadge}>{text.demoBadge}</Text>}
          </View>
          {typeof result.remainingDailyIdentifications === 'number' && (
            <Text style={styles.remaining}>{text.remaining(result.remainingDailyIdentifications)}</Text>
          )}

          {result.suggestions.map((suggestion, index) => (
            <Pressable
              disabled={!suggestion.nordHerbId}
              key={suggestion.scientificName}
              onPress={() => suggestion.nordHerbId && onOpenHerb(suggestion.nordHerbId)}
              style={styles.suggestion}
            >
              <Text style={styles.suggestionNumber}>{String(index + 1).padStart(2, '0')}</Text>
              <View style={styles.suggestionCopy}>
                <Text style={styles.suggestionName}>{suggestion.commonName}</Text>
                <Text style={styles.scientificName}>{suggestion.scientificName}</Text>
                <View style={styles.scoreTrack}>
                  <View style={[styles.scoreFill, { width: `${Math.round(suggestion.confidence * 100)}%` }]} />
                </View>
                <Text style={styles.score}>{Math.round(suggestion.confidence * 100)}% {text.confidence}</Text>
              </View>
              {suggestion.nordHerbId && <Text style={styles.openArrow}>→</Text>}
            </Pressable>
          ))}

          <Text style={styles.warning}>{text.identificationWarning}</Text>
          <Pressable onPress={() => Linking.openURL('https://my.plantnet.org/')}>
            <Text style={styles.providerCredit}>{text.providerCredit}</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { paddingBottom: 116, paddingHorizontal: 20 },
  appBar: { alignItems: 'center', borderBottomColor: colors.paperLine, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', justifyContent: 'space-between', minHeight: 66 },
  brandRow: { alignItems: 'center', flexDirection: 'row', gap: 9 },
  brandMark: { alignItems: 'center', backgroundColor: colors.pine, borderRadius: 14, height: 28, justifyContent: 'center', width: 28 },
  brandSymbol: { color: colors.paperLight, fontSize: 15 },
  brand: { color: colors.forestInk, fontFamily: typography.heading, fontSize: 21, fontWeight: '700' },
  language: { color: colors.pine, fontFamily: typography.body, fontSize: 12, fontWeight: '800', letterSpacing: 1.2, paddingHorizontal: 8, paddingVertical: 10 },
  intro: { paddingBottom: 26, paddingTop: 36 },
  eyebrow: { color: colors.pine, fontFamily: typography.body, fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: colors.forestInk, fontFamily: typography.heading, fontSize: 37, lineHeight: 42, marginTop: 9 },
  description: { color: colors.mutedInk, fontFamily: typography.body, fontSize: 14, lineHeight: 21, marginTop: 14 },
  privacyNote: { backgroundColor: colors.oldPaper, borderColor: colors.paperLine, borderWidth: 1, flexDirection: 'row', gap: 12, padding: 14 },
  privacyMark: { color: colors.ochre, fontSize: 18 },
  privacyCopy: { flex: 1 },
  privacyTitle: { color: colors.forestInk, fontFamily: typography.body, fontSize: 12, fontWeight: '800' },
  privacyText: { color: colors.mutedInk, fontFamily: typography.body, fontSize: 12, lineHeight: 18, marginTop: 4 },
  photoSheet: { marginTop: 20 },
  photo: { aspectRatio: 4 / 3, borderColor: colors.paperLine, borderRadius: 8, borderWidth: 1, width: '100%' },
  changePhoto: { color: colors.pine, fontFamily: typography.body, fontSize: 12, fontWeight: '700', paddingVertical: 10, textAlign: 'right' },
  photoPlaceholder: { alignItems: 'center', aspectRatio: 4 / 3, backgroundColor: colors.paperLight, borderColor: colors.paperLine, borderRadius: 8, borderWidth: 1, justifyContent: 'center', marginTop: 20 },
  photoMark: { color: colors.moss, fontSize: 88, opacity: 0.5 },
  photoHint: { bottom: 16, color: colors.moss, fontFamily: typography.body, fontSize: 8, fontWeight: '800', letterSpacing: 1.2, position: 'absolute' },
  photoActions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  secondaryButton: { alignItems: 'center', borderColor: colors.pine, borderRadius: 7, borderWidth: 1, flex: 1, justifyContent: 'center', minHeight: 46, paddingHorizontal: 8 },
  secondaryButtonText: { color: colors.pine, fontFamily: typography.body, fontSize: 12, fontWeight: '700', textAlign: 'center' },
  primaryButton: { alignItems: 'center', backgroundColor: colors.pine, borderRadius: 7, justifyContent: 'center', marginTop: 12, minHeight: 50, paddingHorizontal: 16 },
  primaryButtonDisabled: { opacity: 0.42 },
  primaryButtonText: { color: colors.paperLight, fontFamily: typography.body, fontSize: 13, fontWeight: '800' },
  pressed: { opacity: 0.7 },
  demoInfo: { color: colors.mutedInk, fontFamily: typography.body, fontSize: 11, lineHeight: 17, marginTop: 12, textAlign: 'center' },
  results: { backgroundColor: colors.oldPaper, borderColor: colors.paperLine, borderRadius: 9, borderWidth: 1, marginTop: 24, padding: 16 },
  resultsHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  resultsTitle: { color: colors.forestInk, fontFamily: typography.heading, fontSize: 25 },
  demoBadge: { borderColor: colors.ochre, borderRadius: 4, borderWidth: 1, color: colors.ochre, fontFamily: typography.body, fontSize: 8, fontWeight: '800', letterSpacing: 1, paddingHorizontal: 6, paddingVertical: 4 },
  suggestion: { alignItems: 'center', borderBottomColor: colors.paperLine, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', gap: 12, paddingVertical: 16 },
  suggestionNumber: { color: colors.moss, fontFamily: typography.heading, fontSize: 18 },
  suggestionCopy: { flex: 1 },
  suggestionName: { color: colors.forestInk, fontFamily: typography.heading, fontSize: 20 },
  scientificName: { color: colors.mutedInk, fontFamily: typography.heading, fontSize: 12, fontStyle: 'italic', marginTop: 1 },
  scoreTrack: { backgroundColor: colors.paperLine, height: 3, marginTop: 8, overflow: 'hidden', width: '100%' },
  scoreFill: { backgroundColor: colors.safe, height: 3 },
  score: { color: colors.mutedInk, fontFamily: typography.body, fontSize: 9, marginTop: 4 },
  openArrow: { color: colors.pine, fontSize: 20 },
  warning: { borderLeftColor: colors.rust, borderLeftWidth: 3, color: colors.mutedInk, fontFamily: typography.body, fontSize: 11, lineHeight: 17, marginTop: 18, paddingHorizontal: 10, paddingVertical: 3 },
  remaining: { color: colors.moss, fontFamily: typography.body, fontSize: 10, fontWeight: '700', marginTop: 5 },
  providerCredit: { color: colors.pine, fontFamily: typography.body, fontSize: 10, lineHeight: 15, marginTop: 14, textDecorationLine: 'underline' },
});
