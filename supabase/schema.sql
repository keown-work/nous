-- NousAI Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── PROFILES ──────────────────────────────────────────────────────────────
create table public.profiles (
  id               uuid references auth.users on delete cascade primary key,
  display_name     text,
  avatar_url       text,
  -- ADHD profile
  adhd_struggles   text[]  default '{}',   -- e.g. ['task_initiation','focus','emotional_regulation']
  goals            text[]  default '{}',
  productivity_style text  default 'flexible', -- 'structured' | 'flexible' | 'mixed'
  ai_tone          text    default 'warm',     -- 'warm' | 'direct' | 'playful' | 'clinical'
  -- Notification preferences
  notif_reminders  boolean default true,
  notif_routines   boolean default true,
  notif_focus      boolean default true,
  notif_encouragement boolean default true,
  -- Gamification
  xp               integer default 0,
  level            integer default 1,
  streak_current   integer default 0,
  streak_best      integer default 0,
  streak_last_date date,
  -- Preferences
  theme            text    default 'dark',
  onboarding_done  boolean default false,
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

alter table public.profiles enable row level security;
create policy "Users can view own profile"   on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, new.raw_user_meta_data->>'display_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── TASKS ─────────────────────────────────────────────────────────────────
create table public.tasks (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references public.profiles on delete cascade not null,
  title        text not null,
  description  text,
  priority     text    default 'medium',  -- 'high' | 'medium' | 'low'
  status       text    default 'pending', -- 'pending' | 'in_progress' | 'done' | 'skipped'
  due_date     date,
  estimated_minutes integer,
  parent_id    uuid references public.tasks on delete cascade, -- for subtasks
  position     integer default 0,
  ai_generated boolean default false,
  completed_at timestamptz,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

alter table public.tasks enable row level security;
create policy "Users manage own tasks" on public.tasks for all using (auth.uid() = user_id);
create index tasks_user_id_idx on public.tasks(user_id);
create index tasks_due_date_idx on public.tasks(due_date);

-- ── FOCUS SESSIONS ────────────────────────────────────────────────────────
create table public.focus_sessions (
  id              uuid default uuid_generate_v4() primary key,
  user_id         uuid references public.profiles on delete cascade not null,
  task_id         uuid references public.tasks on delete set null,
  duration_minutes integer not null,
  completed        boolean default false,
  ambient_sound    text,    -- 'rain' | 'forest' | 'cafe' | 'white_noise' | null
  notes            text,
  xp_earned        integer default 0,
  started_at       timestamptz default now(),
  ended_at         timestamptz
);

alter table public.focus_sessions enable row level security;
create policy "Users manage own sessions" on public.focus_sessions for all using (auth.uid() = user_id);

-- ── HABITS ────────────────────────────────────────────────────────────────
create table public.habits (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references public.profiles on delete cascade not null,
  title        text not null,
  description  text,
  icon         text,
  color        text    default '#7c6af7',
  frequency    text    default 'daily',   -- 'daily' | 'weekdays' | 'weekends' | 'custom'
  target_days  integer[] default '{1,2,3,4,5,6,7}', -- days of week (1=Mon)
  reminder_time time,
  routine_type text,   -- 'morning' | 'evening' | 'anytime'
  streak_current integer default 0,
  streak_best    integer default 0,
  is_active    boolean default true,
  created_at   timestamptz default now()
);

alter table public.habits enable row level security;
create policy "Users manage own habits" on public.habits for all using (auth.uid() = user_id);

create table public.habit_completions (
  id         uuid default uuid_generate_v4() primary key,
  habit_id   uuid references public.habits on delete cascade not null,
  user_id    uuid references public.profiles on delete cascade not null,
  completed_date date not null,
  note       text,
  created_at timestamptz default now(),
  unique(habit_id, completed_date)
);

alter table public.habit_completions enable row level security;
create policy "Users manage own completions" on public.habit_completions for all using (auth.uid() = user_id);

-- ── MOOD ENTRIES ──────────────────────────────────────────────────────────
create table public.mood_entries (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references public.profiles on delete cascade not null,
  mood         integer not null check (mood between 1 and 5), -- 1=rough, 5=great
  energy       integer not null check (energy between 1 and 5),
  notes        text,
  tags         text[] default '{}',  -- e.g. ['anxious','overwhelmed','focused']
  entry_date   date not null default current_date,
  created_at   timestamptz default now(),
  unique(user_id, entry_date)
);

alter table public.mood_entries enable row level security;
create policy "Users manage own mood" on public.mood_entries for all using (auth.uid() = user_id);

-- ── JOURNAL ENTRIES ───────────────────────────────────────────────────────
create table public.journal_entries (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references public.profiles on delete cascade not null,
  entry_type   text default 'brain_dump',  -- 'brain_dump' | 'reflection' | 'gratitude'
  content      text not null,
  prompt_used  text,
  mood_id      uuid references public.mood_entries on delete set null,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

alter table public.journal_entries enable row level security;
create policy "Users manage own journal" on public.journal_entries for all using (auth.uid() = user_id);

-- ── AI COACH MESSAGES ─────────────────────────────────────────────────────
create table public.coach_messages (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references public.profiles on delete cascade not null,
  role         text not null check (role in ('user', 'assistant')),
  content      text not null,
  context_type text,   -- 'task_breakdown' | 'overwhelm' | 'checkin' | 'general'
  created_at   timestamptz default now()
);

alter table public.coach_messages enable row level security;
create policy "Users manage own messages" on public.coach_messages for all using (auth.uid() = user_id);
create index coach_messages_user_date_idx on public.coach_messages(user_id, created_at desc);

-- ── ACHIEVEMENTS ──────────────────────────────────────────────────────────
create table public.user_achievements (
  id             uuid default uuid_generate_v4() primary key,
  user_id        uuid references public.profiles on delete cascade not null,
  achievement_id text not null,   -- references client-side achievement definitions
  unlocked_at    timestamptz default now(),
  unique(user_id, achievement_id)
);

alter table public.user_achievements enable row level security;
create policy "Users view own achievements" on public.user_achievements for all using (auth.uid() = user_id);
