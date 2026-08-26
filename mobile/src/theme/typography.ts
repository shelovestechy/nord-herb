import { Platform } from 'react-native';

// These are temporary system fallbacks. Literata and Atkinson Hyperlegible
// will be bundled after the visual direction is approved.
export const typography = {
  heading: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }),
  body: Platform.select({ ios: 'System', android: 'sans-serif', default: 'sans-serif' }),
} as const;
