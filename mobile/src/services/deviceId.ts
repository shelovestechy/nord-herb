import { Platform } from 'react-native';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

const storageKey = 'nordherb.beta-device-id';
let cachedDeviceId: string | null = null;

export async function getDeviceId(): Promise<string> {
  if (cachedDeviceId) return cachedDeviceId;

  if (Platform.OS === 'web') {
    cachedDeviceId = `web-${Crypto.randomUUID()}`;
    return cachedDeviceId;
  }

  const storedDeviceId = await SecureStore.getItemAsync(storageKey);
  if (storedDeviceId) {
    cachedDeviceId = storedDeviceId;
    return storedDeviceId;
  }

  cachedDeviceId = Crypto.randomUUID();
  await SecureStore.setItemAsync(storageKey, cachedDeviceId);
  return cachedDeviceId;
}
