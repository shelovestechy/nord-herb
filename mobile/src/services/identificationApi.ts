import type { IdentificationResult } from '../types/identification';
import type { Language } from '../types/herb';
import { getHerbIdByScientificName } from '../data/herbs';
import { getDeviceId } from './deviceId';

const defaultApiUrl = 'https://nordherb-api.onrender.com';
const apiUrl = (process.env.EXPO_PUBLIC_API_URL ?? defaultApiUrl).replace(/\/$/, '');

const demoResults: Record<Language, IdentificationResult> = {
  fi: {
    mode: 'demo',
    remainingDailyIdentifications: 4,
    suggestions: [
      { commonName: 'Nokkonen', scientificName: 'Urtica dioica', confidence: 0.82, nordHerbId: 'nokkonen' },
      { commonName: 'Rautanokkonen', scientificName: 'Urtica urens', confidence: 0.11 },
      { commonName: 'Valkopeippi', scientificName: 'Lamium album', confidence: 0.05 },
    ],
  },
  en: {
    mode: 'demo',
    remainingDailyIdentifications: 4,
    suggestions: [
      { commonName: 'Stinging Nettle', scientificName: 'Urtica dioica', confidence: 0.82, nordHerbId: 'nokkonen' },
      { commonName: 'Small Nettle', scientificName: 'Urtica urens', confidence: 0.11 },
      { commonName: 'White Dead-nettle', scientificName: 'Lamium album', confidence: 0.05 },
    ],
  },
};

export async function identifyPlant(imageUri: string, language: Language): Promise<IdentificationResult> {
  if (!apiUrl) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return demoResults[language];
  }

  const form = new FormData();
  form.append('language', language);
  form.append('image', { uri: imageUri, name: 'plant.jpg', type: 'image/jpeg' } as unknown as Blob);

  const response = await fetch(`${apiUrl}/api/v1/identifications`, {
    method: 'POST',
    body: form,
    headers: {
      'X-Device-ID': await getDeviceId(),
    },
  });

  if (!response.ok) throw new Error(`Identification failed: ${response.status}`);
  const result = await response.json() as IdentificationResult;
  return {
    ...result,
    suggestions: result.suggestions.map((suggestion) => ({
      ...suggestion,
      nordHerbId: getHerbIdByScientificName(suggestion.scientificName),
    })),
  };
}
