import type { ImageSourcePropType } from 'react-native';

export type Language = 'fi' | 'en';

export type SafetyLevel = 'safe' | 'caution' | 'toxic' | 'deadly';

export type LocalizedText = {
  fi?: string;
  en?: string;
};

export type RawHerb = {
  id: string;
  name: LocalizedText;
  scientific_name: string;
  found: LocalizedText;
  collecting_season: LocalizedText;
  parts: LocalizedText;
  uses: LocalizedText;
  safety: LocalizedText;
  other: LocalizedText;
  image?: string;
  images?: string[];
  store_bought?: boolean;
  toxic?: boolean;
};

export type HerbPreview = {
  id: string;
  number: number;
  name: string;
  scientificName: string;
  season: string;
  found: string;
  safetyLevel: SafetyLevel;
  imageSource?: ImageSourcePropType;
};

export type Herb = HerbPreview & {
  parts: string;
  uses: string;
  safety: string;
  fieldNote: string;
  reviewStatus: 'draft' | 'reviewed';
  sources: string[];
};
