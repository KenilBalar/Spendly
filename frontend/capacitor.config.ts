import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kenil.spendly',
  appName: 'Spendly',
  webDir: 'dist',
  server: {
    // The local FastAPI backend runs on plain http during development,
    // so the Android app must load over http and allow cleartext traffic.
    androidScheme: 'http',
    cleartext: true,
  },
};

export default config;
