export type IdentificationSuggestion = {
  scientificName: string;
  commonName: string;
  confidence: number;
  nordHerbId?: string;
};

export type IdentificationResult = {
  mode: 'demo' | 'live';
  suggestions: IdentificationSuggestion[];
  remainingDailyIdentifications?: number;
};
