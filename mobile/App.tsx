import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { HerbCard } from './src/components/HerbCard';
import { HerbDetail } from './src/components/HerbDetail';
import { IdentifyScreen } from './src/components/IdentifyScreen';
import { getHerbs } from './src/data/herbs';
import { getUiText } from './src/i18n/uiText';
import { colors } from './src/theme/colors';
import { typography } from './src/theme/typography';
import type { Language } from './src/types/herb';

type AppTab = 'plants' | 'identify';

export default function App() {
  const [language, setLanguage] = useState<Language>('fi');
  const [query, setQuery] = useState('');
  const [selectedHerbId, setSelectedHerbId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AppTab>('plants');

  const text = getUiText(language);
  const herbs = useMemo(() => getHerbs(language), [language]);
  const selectedHerb = herbs.find((herb) => herb.id === selectedHerbId) ?? null;

  const visibleHerbs = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(language);
    if (!normalizedQuery) return herbs;

    return herbs.filter((herb) =>
      `${herb.name} ${herb.scientificName} ${herb.found} ${herb.uses}`
        .toLocaleLowerCase(language)
        .includes(normalizedQuery),
    );
  }, [herbs, language, query]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'fi' ? 'en' : 'fi'));
    setQuery('');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
        <StatusBar style="dark" />
        {selectedHerb ? (
          <HerbDetail
            herb={selectedHerb}
            language={text.languageName}
            onBack={() => setSelectedHerbId(null)}
            onToggleLanguage={toggleLanguage}
            text={text}
          />
        ) : activeTab === 'plants' ? (
          <FlatList
            contentContainerStyle={styles.page}
            data={visibleHerbs}
            initialNumToRender={8}
            keyboardShouldPersistTaps="handled"
            keyExtractor={(herb) => herb.id}
            ListHeaderComponent={(
              <>
                <View style={styles.appBar}>
                  <View style={styles.brandRow}>
                    <View style={styles.brandMark}><Text style={styles.brandSymbol}>✦</Text></View>
                    <Text style={styles.brand}>NordHerb</Text>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    onPress={toggleLanguage}
                    style={({ pressed }) => pressed && styles.languagePressed}
                  >
                    <Text style={styles.language}>{text.languageName}</Text>
                  </Pressable>
                </View>

                <View style={styles.intro}>
                  <Text style={styles.eyebrow}>{text.herbarium}</Text>
                  <Text style={styles.title}>{text.title}</Text>
                  <Text style={styles.description}>{text.description}</Text>
                </View>

                <View style={styles.searchShell}>
                  <Text style={styles.searchMark}>⌕</Text>
                  <TextInput
                    accessibilityLabel={text.searchAccessibility}
                    onChangeText={setQuery}
                    placeholder={text.searchPlaceholder}
                    placeholderTextColor={colors.mutedInk}
                    returnKeyType="search"
                    style={styles.searchInput}
                    value={query}
                  />
                </View>

                <View style={styles.sectionHeading}>
                  <View>
                    <Text style={styles.eyebrow}>{text.collection}</Text>
                    <Text style={styles.sectionTitle}>{text.collectionTitle}</Text>
                    <Text style={styles.resultCount}>{text.resultCount(visibleHerbs.length)}</Text>
                  </View>
                  <Text style={styles.ornament}>❋</Text>
                </View>
              </>
            )}
            ListEmptyComponent={<Text style={styles.empty}>{text.empty}</Text>}
            ListFooterComponent={<Text style={styles.disclaimer}>{text.disclaimer}</Text>}
            renderItem={({ item }) => (
              <HerbCard herb={item} onPress={() => setSelectedHerbId(item.id)} text={text} />
            )}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <IdentifyScreen
            language={language}
            onOpenHerb={(herbId) => {
              setSelectedHerbId(herbId);
              setActiveTab('plants');
            }}
            onToggleLanguage={toggleLanguage}
            text={text}
          />
        )}

        {!selectedHerb && (
          <View style={styles.tabBar}>
            <Pressable onPress={() => setActiveTab('plants')} style={styles.tabButton}>
              <Text style={[styles.tabMark, activeTab === 'plants' && styles.tabActive]}>❋</Text>
              <Text style={[styles.tabLabel, activeTab === 'plants' && styles.tabActive]}>{text.plantsTab}</Text>
            </Pressable>
            <Pressable onPress={() => setActiveTab('identify')} style={styles.tabButton}>
              <Text style={[styles.tabMark, activeTab === 'identify' && styles.tabActive]}>⌁</Text>
              <Text style={[styles.tabLabel, activeTab === 'identify' && styles.tabActive]}>{text.identifyTab}</Text>
            </Pressable>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.linen, flex: 1 },
  page: { paddingBottom: 116, paddingHorizontal: 20 },
  appBar: {
    alignItems: 'center', borderBottomColor: colors.paperLine,
    borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row',
    justifyContent: 'space-between', minHeight: 66,
  },
  brandRow: { alignItems: 'center', flexDirection: 'row', gap: 9 },
  brandMark: {
    alignItems: 'center', backgroundColor: colors.pine, borderRadius: 14,
    height: 28, justifyContent: 'center', width: 28,
  },
  brandSymbol: { color: colors.paperLight, fontSize: 15 },
  brand: {
    color: colors.forestInk, fontFamily: typography.heading,
    fontSize: 21, fontWeight: '700',
  },
  language: {
    color: colors.pine, fontFamily: typography.body, fontSize: 12,
    fontWeight: '800', letterSpacing: 1.2, paddingHorizontal: 8, paddingVertical: 10,
  },
  languagePressed: { opacity: 0.55 },
  intro: { paddingBottom: 30, paddingTop: 42 },
  eyebrow: {
    color: colors.pine, fontFamily: typography.body, fontSize: 10,
    fontWeight: '800', letterSpacing: 1.7,
  },
  title: {
    color: colors.forestInk, fontFamily: typography.heading, fontSize: 39,
    lineHeight: 43, marginTop: 9, maxWidth: 340,
  },
  description: {
    color: colors.mutedInk, fontFamily: typography.body, fontSize: 15,
    lineHeight: 22, marginTop: 16, maxWidth: 350,
  },
  searchShell: {
    alignItems: 'center', backgroundColor: colors.paperLight, borderColor: colors.paperLine,
    borderRadius: 8, borderWidth: 1, flexDirection: 'row', gap: 9, paddingHorizontal: 14,
  },
  searchMark: {
    color: colors.pine, fontFamily: typography.heading, fontSize: 27,
    transform: [{ rotate: '-18deg' }],
  },
  searchInput: {
    color: colors.forestInk, flex: 1, fontFamily: typography.body,
    fontSize: 14, minHeight: 50,
  },
  sectionHeading: {
    alignItems: 'flex-end', borderBottomColor: colors.paperLine, borderBottomWidth: 1,
    flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20,
    marginTop: 42, paddingBottom: 13,
  },
  sectionTitle: {
    color: colors.forestInk, fontFamily: typography.heading, fontSize: 27, marginTop: 4,
  },
  resultCount: {
    color: colors.mutedInk, fontFamily: typography.body, fontSize: 11, marginTop: 3,
  },
  ornament: { color: colors.moss, fontSize: 24 },
  empty: {
    color: colors.mutedInk, fontFamily: typography.body,
    paddingVertical: 32, textAlign: 'center',
  },
  disclaimer: {
    borderLeftColor: colors.ochre, borderLeftWidth: 3, color: colors.mutedInk,
    fontFamily: typography.body, fontSize: 12, lineHeight: 18,
    marginTop: 12, paddingHorizontal: 12, paddingVertical: 8,
  },
  tabBar: {
    backgroundColor: colors.paperLight,
    borderTopColor: colors.paperLine,
    borderTopWidth: 1,
    bottom: 0,
    boxShadow: '0 -3px 10px rgba(41, 56, 47, 0.08)',
    flexDirection: 'row',
    left: 0,
    paddingBottom: 10,
    paddingTop: 9,
    position: 'absolute',
    right: 0,
  },
  tabButton: { alignItems: 'center', flex: 1, justifyContent: 'center', minHeight: 48 },
  tabMark: { color: colors.mutedInk, fontSize: 19 },
  tabLabel: { color: colors.mutedInk, fontFamily: typography.body, fontSize: 10, fontWeight: '700', marginTop: 2 },
  tabActive: { color: colors.pine },
});
