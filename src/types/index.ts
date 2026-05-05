// ============================================
// NousAI — Core Type Definitions
// ============================================

// --- User & Auth ---
export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
}

export interface UserProfile {
  id: string;
  user_id: string;
  display_name: string;
  adhd_struggles: ADHDStruggle[];
  goals: string[];
  preferred_routines: RoutineTime[];
  productivity_style: ProductivityStyle;
  ai_personality_tone: AITone;
  notification_preferences: NotificationPreferences;
  onboarding_completed: boolean;
  theme: AppTheme;
  created_at: string;
  updated_at: string;
}

export type ADHDStruggle =
  | 'task_initiation'
  | 'focus'
  | 'organization'
  | 'time_blindness'
  | 'emotional_regulation'
  | 'overwhelm'
  | 'procrastination'
  | 'memory'
  | 'sleep'
  | 'hyperfocus';

export type RoutineTime = 'morning' | 'afternoon' | 'evening' | 'night';
export type ProductivityStyle = 'structured' | 'flexible' | 'burst' | 'steady';
export type AITone = 'warm' | 'direct' | 'playful' | 'calm';
export type AppTheme = 'dark' | 'light' | 'auto';

export interface NotificationPreferences {
  routine_reminders: boolean;
  focus_prompts: boolean;
  encouragement: boolean;
  habit_nudges: boolean;
  quiet_hours_start: string; // "22:00"
  quiet_hours_end: string;   // "08:00"
}

// --- Tasks ---
export interface Task {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  subtasks: SubTask[];
  priority: TaskPriority;
  status: TaskStatus;
  estimated_minutes?: number;
  due_date?: string;
  tags: string[];
  energy_required: EnergyLevel;
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  estimated_minutes?: number;
  order: number;
}

export type TaskPriority = 'critical' | 'high' | 'medium' | 'low';
export type TaskStatus = 'todo' | 'in_progress' | 'completed' | 'deferred';
export type EnergyLevel = 'high' | 'medium' | 'low';

// --- Focus Sessions ---
export interface FocusSession {
  id: string;
  user_id: string;
  task_id?: string;
  duration_minutes: number;
  actual_duration_minutes?: number;
  session_type: FocusSessionType;
  ambient_sound?: AmbientSound;
  status: FocusStatus;
  notes?: string;
  started_at: string;
  completed_at?: string;
  created_at: string;
}

export type FocusSessionType = 'pomodoro' | 'custom' | 'open';
export type FocusStatus = 'active' | 'paused' | 'completed' | 'abandoned';
export type AmbientSound =
  | 'rain'
  | 'forest'
  | 'cafe'
  | 'ocean'
  | 'white_noise'
  | 'lofi'
  | 'none';

// --- Habits ---
export interface Habit {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  icon: string;
  color: string;
  frequency: HabitFrequency;
  routine_time: RoutineTime;
  reminder_time?: string; // "08:00"
  streak_current: number;
  streak_longest: number;
  completions: HabitCompletion[];
  is_active: boolean;
  created_at: string;
}

export interface HabitCompletion {
  date: string; // "2024-01-15"
  completed_at: string;
  notes?: string;
}

export type HabitFrequency = 'daily' | 'weekdays' | 'weekends' | 'custom';

// --- Mood & Emotional Regulation ---
export interface MoodEntry {
  id: string;
  user_id: string;
  mood_score: number; // 1-10
  energy_score: number; // 1-10
  emotions: Emotion[];
  notes?: string;
  triggers?: string[];
  created_at: string;
}

export type Emotion =
  | 'calm'
  | 'happy'
  | 'anxious'
  | 'frustrated'
  | 'overwhelmed'
  | 'focused'
  | 'sad'
  | 'excited'
  | 'irritable'
  | 'neutral';

// --- Journal ---
export interface JournalEntry {
  id: string;
  user_id: string;
  type: JournalType;
  content: string;
  prompt?: string;
  mood_entry_id?: string;
  created_at: string;
  updated_at: string;
}

export type JournalType = 'brain_dump' | 'reflection' | 'gratitude' | 'custom';

// --- AI Coach ---
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  message_type?: AIMessageType;
}

export type AIMessageType =
  | 'general'
  | 'task_breakdown'
  | 'emotional_support'
  | 'routine_advice'
  | 'check_in'
  | 'encouragement';

export interface ConversationSession {
  id: string;
  user_id: string;
  messages: ChatMessage[];
  topic?: string;
  created_at: string;
  updated_at: string;
}

// --- Gamification ---
export interface UserProgress {
  user_id: string;
  xp_total: number;
  xp_today: number;
  level: number;
  streak_days: number;
  streak_last_active: string;
  badges: Badge[];
  unlocked_themes: string[];
  unlocked_sounds: string[];
  total_focus_minutes: number;
  total_tasks_completed: number;
  total_habits_completed: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned_at: string;
  category: BadgeCategory;
}

export type BadgeCategory =
  | 'focus'
  | 'tasks'
  | 'habits'
  | 'streak'
  | 'mood'
  | 'coach'
  | 'milestone';

// --- Navigation ---
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Tasks: undefined;
  Focus: undefined;
  Habits: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  Dashboard: undefined;
  Coach: undefined;
  Mood: undefined;
  Journal: undefined;
  Analytics: undefined;
  BreathingExercise: undefined;
  TaskDetail: { taskId: string };
};

// --- UI ---
export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

export interface XPEvent {
  amount: number;
  reason: string;
  category: BadgeCategory;
}
