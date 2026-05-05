// ============================================
// NousAI — Supabase Client
// ============================================
// Uses expo-secure-store for token persistence
// which is encrypted on-device

import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

// ──────────────────────────────────────────
// Custom secure storage adapter
// (Supabase uses this to store auth tokens
//  in the device's encrypted keychain)
// ──────────────────────────────────────────
const ExpoSecureStoreAdapter = {
  getItem: (key: string) => {
    return SecureStore.getItemAsync(key);
  },
  setItem: (key: string, value: string) => {
    SecureStore.setItemAsync(key, value);
  },
  removeItem: (key: string) => {
    SecureStore.deleteItemAsync(key);
  },
};

// ──────────────────────────────────────────
// Environment config
// ──────────────────────────────────────────
const supabaseUrl =
  process.env.EXPO_PUBLIC_SUPABASE_URL ||
  Constants.expoConfig?.extra?.supabaseUrl ||
  '';

const supabaseAnonKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
  Constants.expoConfig?.extra?.supabaseAnonKey ||
  '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '⚠️  Supabase URL or Anon Key is missing.\n' +
    'Copy .env.template to .env and fill in your values.\n' +
    'See SETUP_GUIDE.md for instructions.'
  );
}

// ──────────────────────────────────────────
// Supabase client instance
// ──────────────────────────────────────────
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter as any,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export default supabase;
