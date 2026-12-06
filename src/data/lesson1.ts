import type { Lesson } from "@/lib/types";
import { buildLesson, type LessonSeed } from "@/lib/lessonBuilder";

const seed: LessonSeed = {
  "id": "a1-u1-l1",
  "title": "Greetings",
  "titleFa": "سلام و احوالپرسی",
  "level": "A1",
  "unit": "u1-introductions",
  "vocabulary": [
    {
      "id": "v1",
      "ru": "привет",
      "fa": "سلام (غیررسمی)",
      "ipa": "[prʲɪˈvʲet]",
      "category": "greetings"
    },
    {
      "id": "v2",
      "ru": "здравствуйте",
      "fa": "سلام (رسمی)",
      "ipa": "[ˈzdrastvujtʲɪ]",
      "category": "greetings"
    },
    {
      "id": "v3",
      "ru": "доброе утро",
      "fa": "صبح بخیر",
      "ipa": "[ˈdobrəje ˈutrə]",
      "category": "greetings"
    },
    {
      "id": "v4",
      "ru": "добрый день",
      "fa": "روز بخیر",
      "ipa": "[ˈdobrɨj dʲenʲ]",
      "category": "greetings"
    },
    {
      "id": "v5",
      "ru": "как дела",
      "fa": "چطور هستی؟",
      "ipa": "[kak dʲɪˈla]",
      "category": "greetings"
    },
    {
      "id": "v6",
      "ru": "спасибо",
      "fa": "متشکرم",
      "ipa": "[spɐˈsʲibə]",
      "category": "politeness"
    },
    {
      "id": "v7",
      "ru": "пока",
      "fa": "خداحافظ (غیررسمی)",
      "ipa": "[pɐˈka]",
      "category": "greetings"
    },
    {
      "id": "v8",
      "ru": "до свидания",
      "fa": "خداحافظ (رسمی)",
      "ipa": "[də svʲɪˈdanʲɪjə]",
      "category": "greetings"
    },
    {
      "id": "v9",
      "ru": "меня зовут",
      "fa": "اسم من ... است",
      "ipa": "[mʲɪˈnja zɐˈvut]",
      "category": "introductions"
    },
    {
      "id": "v10",
      "ru": "добрый вечер",
      "fa": "عصر بخیر",
      "ipa": "[ˈdobrɨj ˈvʲetʃɪr]",
      "category": "greetings"
    },
    {
      "id": "v11",
      "ru": "пожалуйста",
      "fa": "خواهش می‌کنم",
      "ipa": "[pɐˈʐalʊjtə]",
      "category": "politeness"
    },
    {
      "id": "v12",
      "ru": "извините",
      "fa": "ببخشید",
      "ipa": "[ɪzvʲɪˈnʲitʲɪ]",
      "category": "politeness"
    }
  ],
  "grammar": {
    "title": "Introducing yourself: меня зовут",
    "titleFa": "معرفی خود: меня зовут",
    "explanation": "برای گفتن اسم خودتان از ساختار «меня зовут + اسم» استفاده می‌شود. در روسی فعل «быть» (بودن) در زمان حال حذف می‌شود.",
    "examples": [
      {
        "ru": "Меня зовут Амир.",
        "fa": "اسم من امیر است."
      },
      {
        "ru": "Меня зовут Анна.",
        "fa": "اسم من آنا است."
      },
      {
        "ru": "Как вас зовут?",
        "fa": "اسم شما چیست؟"
      }
    ]
  },
  "dialogue": {
    "lines": [
      {
        "speaker": "Амир",
        "ru": "Привет! Меня зовут Амир.",
        "fa": "سلام! اسم من امیر است."
      },
      {
        "speaker": "Анна",
        "ru": "Привет, Амир! Как дела?",
        "fa": "سلام امیر! چطور هستی؟"
      },
      {
        "speaker": "Амир",
        "ru": "Спасибо, хорошо! А ты?",
        "fa": "ممنون، خوبم! تو چطور؟"
      },
      {
        "speaker": "Анна",
        "ru": "Тоже хорошо. Пока!",
        "fa": "من هم خوبم. خداحافظ!"
      },
      {
        "speaker": "Амир",
        "ru": "Извините, как вас зовут?",
        "fa": "ببخشید، اسم شما چیست؟"
      },
      {
        "speaker": "Анна",
        "ru": "Меня зовут Анна. До свидания!",
        "fa": "اسم من آنا است. خداحافظ!"
      }
    ]
  }
};

export const lesson1: Lesson = buildLesson(seed);
