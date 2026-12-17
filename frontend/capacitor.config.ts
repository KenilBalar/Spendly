import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kenil.spendly',
  appName: 'Spendly',
  webDir: 'dist',
  android: {
    // Native Android project folder (default would be "android")
    path: 'spendly-android',
  },
  ios: {
    // Native iOS project folder (default would be "ios")
    path: 'spendly-ios',
  },
  server: {
    // The local FastAPI backend runs on plain http during development,
    // so the Android app must load over http and allow cleartext traffic.
    androidScheme: 'http',
    cleartext: true,
  },
};

export default config;
