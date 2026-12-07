# RusPath

آموزش زبان روسی بر اساس چارچوب **CEFR** — از مبتدی (A1) تا تسلط کامل (C2) — برای فارسی‌زبانان.

##概述

RusPath یک web app آموزشی است که ۹۶ درس در شش سطح CEFR (A1، A2، B1، B2، C1، C2) را covers می‌کند. هر درس包含 واژگان، دستور زبان، دیالوگ و تمرین‌های auto-generated است. تمرین‌ها، آزمون‌ها، flashcard‌های SRS، تشخیص گفتار، واژه‌نامه، کتابخانه دیالوگ، گفتگو با معلم AI، الفبا و آزمون الفبا، و dashboard پیشرفت — all در app موجودند.

## Stack

- **Next.js 16.5.0** — این version با **Cache Components** و **Instant Navigation** است؛ APIs و conventions با Next.js standard متفاوتند. قبل از writing code، guide در `node_modules/next/dist/docs/` را read کنید.
- **React 19.3.1**
- **Tailwind CSS 4.3.3** (via `@tailwindcss/turbopack`) — styling با `@import "tailwindcss"` و `@theme inline` در `src/app/globals.css`
- **TypeScript 5**
- فونت **Vazirmatn** (Google Fonts) برای Persian text

## Structure

```
src/
├── app/          # routes (page.tsx per route)
│   ├── page.tsx              # home با links
│   ├── onboarding/page.tsx   # ۳-step questionnaire → مسیر personalized
│   ├── learn/page.tsx        # نقشه CEFR levels
│   ├── lesson/page.tsx       # wrapper با Suspense
│   ├── lesson/LessonContent.tsx  # منطق درس (useSearchParams داخل)
│   ├── practice/page.tsx     # SRS flashcards
│   ├── practice/speaking/page.tsx  # تشخیص گفتار
│   ├── tests/page.tsx        # آزمون per-level
│   ├── dictionary/page.tsx   # واژه‌نامه با example‌ها
│   ├── library/page.tsx      # کتابخانه دیالوگ‌ها
│   ├── chat/page.tsx         # گفتگو با آننا (AI tutor)
│   ├── dashboard/page.tsx    # پیشرفت (useEffect-based)
│   ├── alphabet/page.tsx     # ۳۳ حرف الفبا
│   └── alphabet/quiz/page.tsx  # آزمون الفبا
├── components/
│   ├── ExercisePlayer.tsx    # player برای ۵ نوع تمرین
│   └── SiteHeader.tsx        # nav sticky
├── data/
│   ├── lessons.ts            # ۹۵ seed + lesson1 → ۹۶ درس
│   └── lesson1.ts            # درس اول (A1)
└── lib/
    ├── types.ts              # Lesson, Vocabulary, GrammarRule, Dialogue, Exercise
    ├── lessonBuilder.ts      # auto-generation تمرین‌ها از seed
    ├── alphabet.ts           # ۳۳ حرف با example‌ها
    └── srs.ts               # flashcard SRS با localStorage
```

## Data & Content

- **۹۶ درس** — ۱۶ درس در هر سطح (A1 تا C2)
- **۱٬۴۷۲ واژه** — each با `ru`, `fa`, `ipa`, `category`
- **~۱۹ تمرین per lesson** — auto-generated توسط `lessonBuilder` از:
  - واژگان (۱۶ word → multiple-choice, fill-blank, listening, reverse)
  - دیالوگ (word-order، comprehension fill-blank با `context`)
  - grammar examples (word-order از例句)
  - match sets (۲ set از واژگان)
- **۷۳۶ جمله دیالوگ** در ۹۶ درس
- **۹۵ قاعده دستور زبان** (۸۰ دارای `table`)
- **۳۳ حرف الفبای روسی** + آزمون (۱۰ سؤال، sound/letter types)
- **۵ نوع تمرین:** multiple-choice، fill-blank، word-order، match، dictation
- فیلد `context` در `Exercise` برای نمایش جملهٔ دیالوگ با جای خالی

## Sections (routes)

| Route | Description |
|---|---|
| `/` | home با links به بخش‌ها |
| `/onboarding` | ۳ سؤال (goal، time، level) → level را به CEFR map می‌کند، `ruspath-level` persist می‌کند، و مستقیماً به first lesson راس level می‌رود |
| `/learn` | نقشه ۆ levels با ۱۶ درس each |
| `/lesson?id=...` | ۴ tab (واژگان، دستور، دیالوگ، تمرین)؛ `useSearchParams` داخل Suspense (LessonContent child) تا prerender ناشکند |
| `/practice` | SRS flashcards با `localStorage`؛ rating buttons (تکرار/س hard/خوب/آ easy)؛ streak tracking (`ruspath-streak` + `ruspath-streak-date`) |
| `/practice/speaking` | speech recognition scoring (Web Speech API)؛ فیلتر سطح (A1–C2 + all) |
| `/tests` | per-level selector، ۲۰ سؤال، برچسب‌های dynamic، lesson count dynamic |
| `/dictionary` | search + category filter + **example sentence از دیالوگ‌ها** per word |
| `/library` | all دیالوگ‌ها با TTS، translation toggle، پخش کل دیالوگ |
| `/chat` | AI tutor آننا — OpenAI-compatible endpoint (LM Studio یا hyperapi)؛ **level-aware prompt** (`ruspath-level` را read می‌کند)؛ TTS |
| `/dashboard` | stats (words learned، due، streak، total)؛ `Date. Now()` داخل useEffect (نه useState initializer) تا prerender ناشکند |
| `/alphabet` | ۳۳ حرف با name، upper/lower، example، audio |
| `/alphabet/quiz` | ۱۰ سؤال (sound یا letter)، shuffle deterministic با seed |

## localStorage keys

| Key | Content |
|---|---|
| `ruspath-srs-cards` | SRS cards JSON (vocabId، ru، fa، ipa، ease، interval، repetitions، dueAt) |
| `ruspath-streak` | number (streak count) |
| `ruspath-streak-date` | YYYY-MM-DD (last active day) |
| `ruspath-onboarding` | JSON (goal، time، level) |
| `ruspath-level` | CEFR level string (A1–C2) — توسط onboarding set می‌شود، learn/tests/chat/speaking استفاده می‌کنند |
| `ruspath-chat-url`، `ruspath-chat-key`، `ruspath-chat-model` | chat endpoint config |

## Audio & Speech

- **TTS:** `SpeechSynthesisUtterance` با `lang: "ru-RU"` (browser built-in) — در واژگان، دیالوگ‌ها، grammar examples، chat، speaking
- **Speech recognition:** Web Speech API (`webkitSpeechRecognition` / `SpeechRecognition`) برای تمرین تلفظ — only Chrome/Edge supported
- **No real audio files:** `Dialogue.audio` field تعریف شده ولی استفاده نمی‌شود؛ all audio via browser TTS

## Running

```bash
npm run dev    # development server → http://localhost:3000
npm run build  # production build (static prerender)
npm run start  # serve built app
npm run lint   # eslint
```

## Important notes (modified Next.js)

- این project از **Next.js 16.5.0** با **Cache Components / Instant Navigation** استفاده می‌کند — APIs، conventions، و file structure با training data standard متفاوتند. `AGENTS.md` توسط `next dev` auto-generated می‌شود؛ committing آن with work keeps tree clean.
- `export const instant` route config **cannot be used in Client Components** — throw error می‌کند.
- **Dynamic client hooks block prerender:**
  - `useSearchParams` → wrap در `<Suspense>` (hook را into child component منتقل کنید؛ fallback prerender می‌شود، value runtime stream می‌شود)
  - `Date. Now()` → move into `useEffect` (نه useState initializer) — otherwise `blocking-prerender-current-time-client` error
- build output: **۱۶ routes statically prerendered** (○ Static)؛ dynamic parts (hook values، cards، stats) runtime via Suspense/useEffect stream می‌شوند.

## Content expansion history

- A1: ۱۶ درس + الفبا module (۳۳ حرف)
- A2، B1، B2، C1، C2: each ۱۶ درس با grammar tables، ۱۶ واژه، ۸-line دیالوگ، ~۱۹ exercise
- `lessonBuilder` engine: auto-generate تمرین‌ها از seed (vocabulary + grammar + dialogue)
- exercises expanded به ~۱۹ per lesson (grammar word-order + dialogue comprehension added)
- tests per-level + ۲۰ questions
- dictionary example sentences از دیالوگ‌ها
- speaking level filter
- streak tracking + onboarding personalized path