import type { Lesson } from "@/lib/types";

export const lesson1: Lesson = {
  id: "a1-u1-l1",
  title: "Greetings",
  titleFa: "سلام و احوالپرسی",
  level: "A1",
  unit: "u1-introductions",
  vocabulary: [
    { id: "v1", ru: "привет", fa: "سلام (غیررسمی)", ipa: "[prʲɪˈvʲet]", category: "greetings" },
    { id: "v2", ru: "здравствуйте", fa: "سلام (رسمی)", ipa: "[ˈzdrastvujtʲɪ]", category: "greetings" },
    { id: "v3", ru: "доброе утро", fa: "صبح بخیر", ipa: "[ˈdobrəje ˈutrə]", category: "greetings" },
    { id: "v4", ru: "добрый день", fa: "عصر بخیر / روز بخیر", ipa: "[ˈdobrɨj dʲenʲ]", category: "greetings" },
    { id: "v5", ru: "как дела", fa: "چطور هستی؟", ipa: "[kak dʲɪˈla]", category: "greetings" },
    { id: "v6", ru: "спасибо", fa: "متشکرم", ipa: "[spɐˈsʲibə]", category: "politeness" },
    { id: "v7", ru: "пока", fa: "خداحافظ (غیررسمی)", ipa: "[pɐˈka]", category: "greetings" },
    { id: "v8", ru: "меня зовут", fa: "اسم من ... است", ipa: "[mʲɪˈnja zɐˈvut]", category: "introductions" },
  ],
  grammar: {
    title: "Introducing yourself: меня зовут",
    titleFa: "معرفی خود: меня зовут",
    explanation:
      "برای گفتن اسم خودتان از ساختار «меня зовут + اسم» استفاده می‌شود. توجه کنید که در روسی فعل «быть» (بودن) در زمان حال حذف می‌شود.",
    examples: [
      { ru: "Меня зовут Амир.", fa: "اسم من امیر است." },
      { ru: "Меня зовут Анна.", fa: "اسم من آنا است." },
    ],
  },
  dialogue: {
    lines: [
      { speaker: "Амир", ru: "Привет! Меня зовут Амир.", fa: "سلام! اسم من امیر است." },
      { speaker: "Анна", ru: "Привет, Амир! Как дела?", fa: "سلام امیر! چطور هستی؟" },
      { speaker: "Амир", ru: "Спасибо, хорошо! А ты?", fa: "ممنون، خوبم! تو چطور؟" },
      { speaker: "Анна", ru: "Тоже хорошо. Пока!", fa: "من هم خوبم. خداحافظ!" },
    ],
  },
  exercises: [
    {
      id: "e1",
      type: "multiple-choice",
      prompt: "Как сказать «سلام» неофициально؟",
      promptFa: "«سلام» غیررسمی چگونه است؟",
      options: ["привет", "пока", "спасибо", "добрый день"],
      answer: "привет",
    },
    {
      id: "e2",
      type: "multiple-choice",
      prompt: "Что означает «как дела»?",
      promptFa: "«как дела» به چه معناست؟",
      options: ["خداحافظ", "متشکرم", "چطور هستی؟", "صبح بخیر"],
      answer: "چطور هستی؟",
    },
    {
      id: "e3",
      type: "fill-blank",
      prompt: "___ зовут Амир.",
      promptFa: "جای خالی را پر کنید (اسم من ... است)",
      answer: "Меня",
      hint: "حرف اول بزرگ: меня",
    },
    {
      id: "e4",
      type: "word-order",
      prompt: "Постройте фразу «اسم من آنا است»",
      words: ["Меня", "зовут", "Анна"],
      answer: "Меня зовут Анна",
    },
    {
      id: "e5",
      type: "match",
      prompt: "Соедините слова и переводы",
      pairs: [
        { left: "привет", right: "سلام" },
        { left: "спасибо", right: "متشکرم" },
        { left: "пока", right: "خداحافظ" },
        { left: "доброе утро", right: "صبح بخیر" },
      ],
      answer: "привет-سلام; спасибо-متشکرم; пока-خداحافظ; доброе утро-صبح بخیر",
    },
    {
      id: "e6",
      type: "dictation",
      prompt: "Прослушайте и напишите",
      promptFa: "بشنوید و بنویسید",
      audioText: "Меня зовут Анна",
      answer: "Меня зовут Анна",
    },
  ],
};
