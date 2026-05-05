// ============================================
// NousAI — Design System
// Calming, ADHD-friendly visual language
// ============================================

export const Colors = {
  // Core brand — deep indigo night sky
  primary: '#7C6FFF',      // Soft violet — main CTA
  primaryLight: '#9B91FF',
  primaryDark: '#5A4FE0',

  // Accent — warm amber for energy/action
  accent: '#FFB347',
  accentLight: '#FFCA7A',
  accentDark: '#E89020',

  // Success — calm sage green
  success: '#5CC8A0',
  successLight: '#7DDBB8',
  successDark: '#3AAF86',

  // Warning — soft coral
  warning: '#FF8A70',
  warningLight: '#FFAA95',
  warningDark: '#E06A50',

  // Error — muted red
  error: '#FF6B8A',
  errorLight: '#FF90A8',
  errorDark: '#E04D6C',

  // Dark theme backgrounds
  dark: {
    bg:         '#0F0F1A',   // Deepest background
    surface:    '#1A1A2E',   // Cards, modals
    surfaceAlt: '#1F1F35',   // Secondary surfaces
    border:     '#2A2A45',   // Subtle borders
    borderLight:'#353555',   // Lighter borders
  },

  // Light theme backgrounds
  light: {
    bg:         '#F5F4FF',
    surface:    '#FFFFFF',
    surfaceAlt: '#EEEDff',
    border:     '#E0DEFF',
    borderLight:'#D0CEFF',
  },

  // Text
  text: {
    primary:   '#F0EFFF',    // Main text (dark mode)
    secondary: '#A09CC0',    // Muted text
    tertiary:  '#6B6890',    // Very muted
    inverse:   '#1A1A2E',    // Text on light backgrounds
    accent:    '#7C6FFF',    // Highlighted text
  },

  // Mood colors
  mood: {
    great:     '#5CC8A0',
    good:      '#7C6FFF',
    okay:      '#FFB347',
    low:       '#FF8A70',
    struggling:'#FF6B8A',
  },

  // Priority colors
  priority: {
    critical: '#FF6B8A',
    high:     '#FF8A70',
    medium:   '#FFB347',
    low:      '#5CC8A0',
  },

  // Transparent overlays
  overlay: {
    light:  'rgba(255, 255, 255, 0.05)',
    medium: 'rgba(255, 255, 255, 0.10)',
    dark:   'rgba(0, 0, 0, 0.40)',
    primary:'rgba(124, 111, 255, 0.15)',
  },

  // Gradient definitions (use with LinearGradient)
  gradients: {
    primary:    ['#7C6FFF', '#5A4FE0'],
    sunset:     ['#FF8A70', '#FFB347'],
    calm:       ['#5CC8A0', '#7C6FFF'],
    night:      ['#0F0F1A', '#1A1A2E'],
    card:       ['#1F1F35', '#1A1A2E'],
    focus:      ['#1A1A2E', '#0F0F1A'],
  },
};

export const Typography = {
  // Font families
  fonts: {
    display: 'SpaceGrotesk-Bold',     // Headings — distinctive
    heading: 'SpaceGrotesk-SemiBold',
    body: 'Inter-Regular',            // Body — readable
    bodyMedium: 'Inter-Medium',
    bodySemiBold: 'Inter-SemiBold',
    mono: 'JetBrainsMono-Regular',    // Code/timer displays
  },

  // Font sizes — generous for ADHD readability
  sizes: {
    xs:   11,
    sm:   13,
    base: 15,
    md:   17,
    lg:   20,
    xl:   24,
    '2xl': 28,
    '3xl': 34,
    '4xl': 42,
    '5xl': 52,
  },

  // Line heights
  leading: {
    tight:  1.2,
    normal: 1.5,
    relaxed: 1.7,
  },

  // Letter spacing
  tracking: {
    tight:  -0.5,
    normal:  0,
    wide:    0.5,
    wider:   1.0,
    widest:  2.0,
  },
};

export const Spacing = {
  0:   0,
  0.5: 2,
  1:   4,
  1.5: 6,
  2:   8,
  2.5: 10,
  3:   12,
  3.5: 14,
  4:   16,
  5:   20,
  6:   24,
  7:   28,
  8:   32,
  9:   36,
  10:  40,
  12:  48,
  14:  56,
  16:  64,
  20:  80,
  24:  96,
};

export const Radii = {
  none:  0,
  sm:    6,
  md:    12,
  lg:    16,
  xl:    24,
  '2xl': 32,
  full:  9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#7C6FFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#7C6FFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.20,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.30,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    shadowColor: '#7C6FFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
};

export const Animation = {
  // Duration in ms
  duration: {
    instant: 100,
    fast:    200,
    normal:  300,
    slow:    500,
    slower:  800,
  },
  // Spring configs for react-native-reanimated
  spring: {
    snappy: { damping: 20, stiffness: 300, mass: 0.8 },
    smooth: { damping: 25, stiffness: 200, mass: 1.0 },
    gentle: { damping: 30, stiffness: 150, mass: 1.2 },
    bouncy: { damping: 12, stiffness: 250, mass: 0.7 },
  },
};

// ADHD-friendly icon mappings
export const Icons = {
  // Navigation
  home:     'house-fill',
  tasks:    'checklist',
  focus:    'timer',
  habits:   'repeat',
  profile:  'person-fill',

  // Actions
  add:      'plus',
  close:    'xmark',
  back:     'chevron-left',
  forward:  'chevron-right',
  edit:     'pencil',
  delete:   'trash',
  check:    'checkmark',
  expand:   'chevron-down',

  // Features
  coach:    'bubble-left-fill',
  mood:     'heart-fill',
  journal:  'doc-text-fill',
  breathe:  'wind',
  sound:    'speaker-wave-2-fill',
  streak:   'flame-fill',
  xp:       'star-fill',
  badge:    'trophy-fill',
  analytics:'chart-bar-fill',

  // Moods
  great:    '😄',
  good:     '🙂',
  okay:     '😐',
  low:      '😔',
  struggling:'😞',
};

// Ambient sound config
export const AMBIENT_SOUNDS = [
  { id: 'rain',        label: 'Rain',       emoji: '🌧️', file: 'rain.mp3' },
  { id: 'forest',      label: 'Forest',     emoji: '🌿', file: 'forest.mp3' },
  { id: 'cafe',        label: 'Café',       emoji: '☕', file: 'cafe.mp3' },
  { id: 'ocean',       label: 'Ocean',      emoji: '🌊', file: 'ocean.mp3' },
  { id: 'white_noise', label: 'White Noise',emoji: '〰️', file: 'white_noise.mp3' },
  { id: 'lofi',        label: 'Lo-Fi',      emoji: '🎵', file: 'lofi.mp3' },
  { id: 'none',        label: 'Silence',    emoji: '🔇', file: null },
] as const;

// XP rewards for actions
export const XP_REWARDS = {
  task_completed:       25,
  task_started:          5,
  focus_session_25min:  30,
  focus_session_50min:  60,
  habit_completed:      20,
  mood_logged:          10,
  journal_entry:        15,
  coach_session:        10,
  streak_bonus_7:      100,
  streak_bonus_30:     500,
  daily_login:           5,
};

// Level thresholds
export const LEVELS = [
  { level: 1,  xp_required: 0,    title: 'Beginning',    emoji: '🌱' },
  { level: 2,  xp_required: 150,  title: 'Explorer',     emoji: '🌿' },
  { level: 3,  xp_required: 400,  title: 'Builder',      emoji: '🌳' },
  { level: 4,  xp_required: 800,  title: 'Achiever',     emoji: '⚡' },
  { level: 5,  xp_required: 1500, title: 'Focuser',      emoji: '🎯' },
  { level: 6,  xp_required: 2500, title: 'Momentum',     emoji: '🚀' },
  { level: 7,  xp_required: 4000, title: 'Flow State',   emoji: '🌊' },
  { level: 8,  xp_required: 6000, title: 'Clarity',      emoji: '💎' },
  { level: 9,  xp_required: 9000, title: 'Master',       emoji: '👑' },
  { level: 10, xp_required: 13000,title: 'NousAI',     emoji: '✨' },
];
