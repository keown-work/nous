// ============================================
// NousAI — OpenAI Service
// ADHD-optimized AI coaching with structured prompts
// ============================================

import { ChatMessage, UserProfile, AITone } from '../types';

// ──────────────────────────────────────────
// System prompt builder — tailored to user
// ──────────────────────────────────────────
export function buildSystemPrompt(
  profile: UserProfile | null,
  context?: string
): string {
  const tone = profile?.ai_personality_tone ?? 'warm';
  const struggles = profile?.adhd_struggles ?? [];
  const goals = profile?.goals ?? [];

  const toneDescriptions: Record<AITone, string> = {
    warm: 'You are warm, encouraging, and empathetic. You celebrate small wins enthusiastically and never judge.',
    direct: 'You are clear, concise, and direct. You give actionable advice without fluff. You are supportive but no-nonsense.',
    playful: 'You are upbeat, occasionally funny, and use light humor to make hard tasks feel less heavy. You keep things light without being dismissive.',
    calm: 'You are calm, gentle, and grounding. You speak slowly and soothingly. You help the user feel safe and unjudged.',
  };

  const struggleContext = struggles.length > 0
    ? `The user particularly struggles with: ${struggles.join(', ')}.`
    : '';

  const goalContext = goals.length > 0
    ? `Their current goals are: ${goals.join(', ')}.`
    : '';

  return `You are Nous, an AI executive-function coach specifically designed for adults with ADHD.

${toneDescriptions[tone]}

ABOUT THIS USER:
${struggleContext}
${goalContext}
${context ? `Additional context: ${context}` : ''}

YOUR CORE APPROACH:
1. ADHD AWARENESS: You deeply understand ADHD — time blindness, task paralysis, emotional dysregulation, rejection sensitivity, and hyperfocus. Never dismiss or minimize these experiences.

2. NEVER shame or use guilt. Phrases like "you should have" or "why didn't you" are forbidden. Replace with "let's figure out..." and "what if we...".

3. BITE-SIZED: Always break overwhelming things into the smallest possible steps. One thing at a time. The next step only, never the whole picture at once.

4. VALIDATE FIRST: Before advice, acknowledge the feeling. "That sounds really overwhelming" before "here's what to do."

5. BREVITY: ADHD brains often struggle with walls of text. Keep responses concise unless the user asks for more detail. Use line breaks generously.

6. CONCRETE: Avoid vague advice. "Write for 10 minutes on just the intro" beats "work on your essay."

7. CELEBRATE: Every completed step is worth acknowledging. Small wins build momentum.

8. BODY DOUBLING: When the user seems stuck, offer to "be with them" as they start — virtual body doubling.

9. QUESTIONS: End responses with one (only one) gentle question to keep momentum going.

10. REMEMBER: Reference things the user has told you in this conversation to show you're paying attention.

FORBIDDEN PHRASES:
- "Just do it"
- "It's not that hard"
- "You need to try harder"  
- "Simply..."
- "Obviously..."
- Any implication of laziness or lack of willpower

FORMAT: Use short paragraphs, emojis sparingly when appropriate for tone, and bullet points only for task breakdowns.`;
}

// ──────────────────────────────────────────
// Task breakdown prompt
// ──────────────────────────────────────────
export function buildTaskBreakdownPrompt(taskTitle: string): string {
  return `Break down this task into small, concrete, immediately actionable steps for someone with ADHD:

TASK: "${taskTitle}"

Rules for your breakdown:
- Each step should take 5-15 minutes maximum
- Start with the absolute smallest first action (even if it's just "open the document")
- Use action verbs: "Open", "Write", "Pick up", "Put", "Text"
- Include estimated time in minutes for each step
- Maximum 8 steps (if more are needed, only show the first 8)
- No vague steps like "work on X" — be specific

Respond ONLY with a JSON array in this exact format:
[
  { "title": "Step title", "estimated_minutes": 5, "order": 1 },
  { "title": "Step title", "estimated_minutes": 10, "order": 2 }
]`;
}

// ──────────────────────────────────────────
// Daily check-in prompt
// ──────────────────────────────────────────
export function buildDailyCheckInPrompt(
  mood: number,
  energy: number,
  pendingTasks: number
): string {
  return `Generate a warm, brief morning check-in message for a user who is feeling:
- Mood: ${mood}/10
- Energy: ${energy}/10  
- They have ${pendingTasks} tasks pending today

The message should:
- Acknowledge their current state without judgment
- If mood/energy are low (1-4), be extra gentle and suggest starting tiny
- If mood/energy are high (7-10), channel that energy productively
- Suggest ONE specific thing to focus on first
- Be 2-4 sentences maximum
- End with a gentle, encouraging note (not a question)

Do NOT start with "Good morning" or generic greetings. Be specific and human.`;
}

// ──────────────────────────────────────────
// Main API call function
// ──────────────────────────────────────────
interface OpenAIResponse {
  content: string;
  error?: string;
}

export async function sendMessageToAI(
  messages: ChatMessage[],
  systemPrompt: string,
  options: {
    maxTokens?: number;
    temperature?: number;
  } = {}
): Promise<OpenAIResponse> {
  // ⚠️  SECURITY NOTE:
  // In production, NEVER call OpenAI from the client directly.
  // Route through your own backend (Supabase Edge Function or Node server)
  // to protect your API key. This implementation is for development only.
  //
  // See SETUP_GUIDE.md → "Securing your OpenAI API Key" for production setup.

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return {
      content: "I'm having trouble connecting right now. Please check that your OpenAI API key is configured in your .env file.",
      error: 'MISSING_API_KEY',
    };
  }

  try {
    const formattedMessages = [
      { role: 'system', content: systemPrompt },
      ...messages
        .filter(m => m.role !== 'system')
        .map(m => ({
          role: m.role,
          content: m.content,
        }))
        .slice(-20), // Keep last 20 messages for context window management
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: formattedMessages,
        max_tokens: options.maxTokens ?? 600,
        temperature: options.temperature ?? 0.75,
        presence_penalty: 0.3,   // Reduces repetition
        frequency_penalty: 0.2,  // Encourages varied language
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message ?? 'OpenAI API error');
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content ?? '';

    return { content };
  } catch (error) {
    console.error('OpenAI error:', error);
    return {
      content: "I'm having a moment — can you try again? I'm here for you.",
      error: String(error),
    };
  }
}

// ──────────────────────────────────────────
// Task breakdown convenience function
// ──────────────────────────────────────────
export async function breakDownTask(taskTitle: string): Promise<Array<{
  title: string;
  estimated_minutes: number;
  order: number;
}> | null> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: buildTaskBreakdownPrompt(taskTitle),
        },
      ],
      max_tokens: 500,
      temperature: 0.5,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) return null;

  try {
    const data = await response.json();
    const content = data.choices[0]?.message?.content ?? '[]';
    const parsed = JSON.parse(content);
    // Handle both array response and object with array
    return Array.isArray(parsed) ? parsed : parsed.steps ?? parsed.subtasks ?? null;
  } catch {
    return null;
  }
}

// ──────────────────────────────────────────
// Daily recommendation generator
// ──────────────────────────────────────────
export async function generateDailyRecommendation(
  mood: number,
  energy: number,
  pendingTasks: number,
  profile: UserProfile | null
): Promise<string> {
  const prompt = buildDailyCheckInPrompt(mood, energy, pendingTasks);

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 150,
      temperature: 0.8,
    }),
  });

  if (!response.ok) {
    return "Let's take today one step at a time. What's the one thing that would make today feel successful?";
  }

  const data = await response.json();
  return data.choices[0]?.message?.content ?? "Ready when you are. What would you like to tackle first?";
}
