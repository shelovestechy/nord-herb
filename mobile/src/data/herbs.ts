import rawData from './herbs.generated.json';
import { herbImages } from './herbImages.generated';
import type { Herb, Language, LocalizedText, RawHerb, SafetyLevel } from '../types/herb';

const data = rawData as { herbs: RawHerb[] };

function text(value: LocalizedText, language: Language): string {
  return value[language]?.trim() || value.fi?.trim() || value.en?.trim() || '—';
}

function classifySafety(herb: RawHerb, language: Language): SafetyLevel {
  const safety = `${text(herb.safety, language)} ${text(herb.safety, language === 'fi' ? 'en' : 'fi')}`.toLocaleLowerCase();

  if (herb.toxic) {
    const deadlyMarkers = ['deadly', 'fatal', 'lethal', 'hengenvaarallinen', 'tappava', 'erittäin myrkyllinen'];
    return deadlyMarkers.some((marker) => safety.includes(marker)) ? 'deadly' : 'toxic';
  }

  const cautionMarkers = [
    'avoid', 'not recommended', 'moderation', 'allerg', 'pregnan', 'large dose', 'consult',
    'vält', 'ei suositella', 'kohtu', 'raska', 'suurina annoksina', 'lääkity', 'vain pieninä',
  ];

  return cautionMarkers.some((marker) => safety.includes(marker)) ? 'caution' : 'safe';
}

export function getHerbs(language: Language): Herb[] {
  return data.herbs.map((herb, index) => ({
    id: herb.id,
    number: index + 1,
    name: text(herb.name, language),
    scientificName: herb.scientific_name,
    season: text(herb.collecting_season, language),
    found: text(herb.found, language),
    safetyLevel: classifySafety(herb, language),
    imageSource: herbImages[herb.id],
    parts: text(herb.parts, language),
    uses: text(herb.uses, language),
    safety: text(herb.safety, language),
    fieldNote: text(herb.other, language),
    reviewStatus: 'draft',
    sources: [],
  }));
}

export function getHerbIdByScientificName(scientificName: string): string | undefined {
  const normalized = scientificName.trim().toLocaleLowerCase();
  return data.herbs.find((herb) => herb.scientific_name.trim().toLocaleLowerCase() === normalized)?.id;
}
