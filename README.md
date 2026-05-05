<p align="center">
  <img src="assets/icon.png" width="120" alt="NousAI Icon"/>
</p>

<h1 align="center">NousAI</h1>

<p align="center">
  AI-powered executive function coach for adults with ADHD
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-Expo-blue?logo=expo" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript" />
  <img src="https://img.shields.io/badge/Supabase-Database-3ECF8E?logo=supabase" />
  <img src="https://img.shields.io/badge/OpenAI-GPT--4o-412991?logo=openai" />
</p>

---

NousAI is an AI-powered executive function coach built for adults with ADHD. Combining conversational AI, smart task breakdown, focus sessions, habit tracking, and emotional regulation tools, NousAI helps you cut through overwhelm, build structure, and move forward — one clear step at a time.

## Features

- **AI Coach** — Conversational assistant that breaks tasks down, supports prioritisation, and provides ADHD-friendly guidance
- **Smart Task Breakdown** — Enter any large task and get it split into manageable steps with time estimates
- **Focus Sessions** — Pomodoro timer with ambient sounds, AI check-ins, and streak tracking
- **Daily Dashboard** — Mood check-in, energy slider, priorities, habit tracking, and AI recommendations
- **Emotional Regulation** — Breathing exercises, grounding tools, brain dump journal, mood tracking
- **Habit & Routine Builder** — Morning/evening routines, recurring habits, streaks, and progress analytics
- **Gamification** — XP system, achievement badges, levels, and daily streaks
- **Dark Mode** — Full dark mode support, ADHD-friendly minimal UI throughout

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo (iOS & Android) |
| Language | TypeScript |
| Backend | Supabase (Auth, Database, Storage) |
| AI | OpenAI GPT-4o |
| Navigation | React Navigation (Bottom Tabs + Stack) |
| State | Zustand |
| Animations | React Native Reanimated |

## Project Structure

```
nousai/
├── app/                    # Expo Router screens
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── ui/             # Base design system components
│   │   ├── coach/          # AI coach components
│   │   ├── tasks/          # Task management components
│   │   ├── focus/          # Focus session components
│   │   ├── habits/         # Habit tracker components
│   │   └── mood/           # Mood & emotional tools
│   ├── screens/            # Screen-level components
│   ├── services/           # API integrations (Supabase, OpenAI)
│   ├── hooks/              # Custom React hooks
│   ├── context/            # React context providers
│   ├── navigation/         # Navigation configuration
│   ├── utils/              # Helpers and design system
│   └── types/              # TypeScript type definitions
├── assets/                 # Icons, images, fonts
└── supabase/               # Database schema and migrations
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/go) app on your phone (for testing)
- A [Supabase](https://supabase.com) account (free)
- An [OpenAI](https://platform.openai.com) API key

### Installation

```bash
# Clone the repo
git clone https://github.com/keown-work/nous.git
cd nous

# Install dependencies
npm install

# Copy environment template
cp .env.template .env
```

### Environment Variables

Edit `.env` and fill in your keys:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
EXPO_PUBLIC_OPENAI_API_KEY=your_openai_api_key
```

> **Security note:** Never commit your `.env` file. It is already in `.gitignore`.

### Run Locally

```bash
npm start
```

Scan the QR code with Expo Go on your phone, or press `i` for iOS simulator / `a` for Android emulator.

## Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Copy your **Project URL** and **anon public key** into `.env`
3. Run the schema from `supabase/schema.sql` in the Supabase SQL editor
4. Enable Email auth under Authentication → Providers

## Database Schema

See [`supabase/schema.sql`](supabase/schema.sql) for the full schema. Key tables:

- `profiles` — user preferences, ADHD profile, goals
- `tasks` — tasks with breakdown steps and completion state
- `focus_sessions` — Pomodoro session history
- `habits` — habit definitions and completion log
- `mood_entries` — daily mood and energy check-ins
- `journal_entries` — brain dump and reflection journal
- `coach_messages` — AI conversation history

## Deployment

```bash
# Build for production
npx expo build:ios
npx expo build:android

# Or use EAS Build (recommended)
npx eas build --platform all
```

## Roadmap

- [ ] Offline mode with local-first sync
- [ ] Widget support (iOS & Android)
- [ ] Apple Watch / Wear OS companion
- [ ] Therapist / coach dashboard
- [ ] AI voice check-ins
- [ ] Subscription billing (RevenueCat)

## License

MIT

---

*"You have power over your mind, not outside events. Realize this, and you will find strength." — Marcus Aurelius*
# nous
