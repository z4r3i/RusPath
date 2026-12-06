export type LetterType = "vowel" | "consonant" | "sign";

export interface Letter {
  order: number;
  upper: string;
  lower: string;
  name: string;
  ipa: string;
  fa: string;
  type: LetterType;
  example: { ru: string; fa: string };
}

export const alphabet: Letter[] = [
  {
    "order": 1,
    "upper": "А",
    "lower": "а",
    "name": "а",
    "ipa": "[a]",
    "fa": "آ",
    "type": "vowel",
    "example": {
      "ru": "автобус",
      "fa": "اتوبوس"
    }
  },
  {
    "order": 2,
    "upper": "Б",
    "lower": "б",
    "name": "бэ",
    "ipa": "[b]",
    "fa": "ب",
    "type": "consonant",
    "example": {
      "ru": "брат",
      "fa": "برادر"
    }
  },
  {
    "order": 3,
    "upper": "В",
    "lower": "в",
    "name": "вэ",
    "ipa": "[v]",
    "fa": "و",
    "type": "consonant",
    "example": {
      "ru": "вода",
      "fa": "آب"
    }
  },
  {
    "order": 4,
    "upper": "Г",
    "lower": "г",
    "name": "гэ",
    "ipa": "[ɡ]",
    "fa": "گ",
    "type": "consonant",
    "example": {
      "ru": "голова",
      "fa": "سر"
    }
  },
  {
    "order": 5,
    "upper": "Д",
    "lower": "д",
    "name": "дэ",
    "ipa": "[d]",
    "fa": "د",
    "type": "consonant",
    "example": {
      "ru": "дом",
      "fa": "خانه"
    }
  },
  {
    "order": 6,
    "upper": "Е",
    "lower": "е",
    "name": "е",
    "ipa": "[je]",
    "fa": "یِ",
    "type": "vowel",
    "example": {
      "ru": "еда",
      "fa": "غذا"
    }
  },
  {
    "order": 7,
    "upper": "Ё",
    "lower": "ё",
    "name": "ё",
    "ipa": "[jo]",
    "fa": "یو",
    "type": "vowel",
    "example": {
      "ru": "ёлка",
      "fa": "درخت کاج"
    }
  },
  {
    "order": 8,
    "upper": "Ж",
    "lower": "ж",
    "name": "жэ",
    "ipa": "[ʐ]",
    "fa": "ژ",
    "type": "consonant",
    "example": {
      "ru": "жизнь",
      "fa": "زندگی"
    }
  },
  {
    "order": 9,
    "upper": "З",
    "lower": "з",
    "name": "зэ",
    "ipa": "[z]",
    "fa": "ز",
    "type": "consonant",
    "example": {
      "ru": "зима",
      "fa": "زمستان"
    }
  },
  {
    "order": 10,
    "upper": "И",
    "lower": "и",
    "name": "и",
    "ipa": "[i]",
    "fa": "ای",
    "type": "vowel",
    "example": {
      "ru": "имя",
      "fa": "اسم"
    }
  },
  {
    "order": 11,
    "upper": "Й",
    "lower": "й",
    "name": "и краткое",
    "ipa": "[j]",
    "fa": "ی کوتاه",
    "type": "consonant",
    "example": {
      "ru": "чай",
      "fa": "چای"
    }
  },
  {
    "order": 12,
    "upper": "К",
    "lower": "к",
    "name": "ка",
    "ipa": "[k]",
    "fa": "ک",
    "type": "consonant",
    "example": {
      "ru": "кот",
      "fa": "گربه"
    }
  },
  {
    "order": 13,
    "upper": "Л",
    "lower": "л",
    "name": "эль",
    "ipa": "[l]",
    "fa": "ل",
    "type": "consonant",
    "example": {
      "ru": "лампа",
      "fa": "لامپ"
    }
  },
  {
    "order": 14,
    "upper": "М",
    "lower": "м",
    "name": "эм",
    "ipa": "[m]",
    "fa": "م",
    "type": "consonant",
    "example": {
      "ru": "мама",
      "fa": "مادر"
    }
  },
  {
    "order": 15,
    "upper": "Н",
    "lower": "н",
    "name": "эн",
    "ipa": "[n]",
    "fa": "ن",
    "type": "consonant",
    "example": {
      "ru": "нос",
      "fa": "بینی"
    }
  },
  {
    "order": 16,
    "upper": "О",
    "lower": "о",
    "name": "о",
    "ipa": "[o]",
    "fa": "اُ",
    "type": "vowel",
    "example": {
      "ru": "окно",
      "fa": "پنجره"
    }
  },
  {
    "order": 17,
    "upper": "П",
    "lower": "п",
    "name": "пэ",
    "ipa": "[p]",
    "fa": "پ",
    "type": "consonant",
    "example": {
      "ru": "папа",
      "fa": "پدر"
    }
  },
  {
    "order": 18,
    "upper": "Р",
    "lower": "р",
    "name": "эр",
    "ipa": "[r]",
    "fa": "ر",
    "type": "consonant",
    "example": {
      "ru": "работа",
      "fa": "کار"
    }
  },
  {
    "order": 19,
    "upper": "С",
    "lower": "с",
    "name": "эс",
    "ipa": "[s]",
    "fa": "س",
    "type": "consonant",
    "example": {
      "ru": "спасибо",
      "fa": "متشکرم"
    }
  },
  {
    "order": 20,
    "upper": "Т",
    "lower": "т",
    "name": "тэ",
    "ipa": "[t]",
    "fa": "ت",
    "type": "consonant",
    "example": {
      "ru": "такси",
      "fa": "تاکسی"
    }
  },
  {
    "order": 21,
    "upper": "У",
    "lower": "у",
    "name": "у",
    "ipa": "[u]",
    "fa": "اُو",
    "type": "vowel",
    "example": {
      "ru": "утро",
      "fa": "صبح"
    }
  },
  {
    "order": 22,
    "upper": "Ф",
    "lower": "ф",
    "name": "эф",
    "ipa": "[f]",
    "fa": "ف",
    "type": "consonant",
    "example": {
      "ru": "фото",
      "fa": "عکس"
    }
  },
  {
    "order": 23,
    "upper": "Х",
    "lower": "х",
    "name": "ха",
    "ipa": "[x]",
    "fa": "خ",
    "type": "consonant",
    "example": {
      "ru": "хлеб",
      "fa": "نان"
    }
  },
  {
    "order": 24,
    "upper": "Ц",
    "lower": "ц",
    "name": "цэ",
    "ipa": "[ts]",
    "fa": "تس",
    "type": "consonant",
    "example": {
      "ru": "цветок",
      "fa": "گل"
    }
  },
  {
    "order": 25,
    "upper": "Ч",
    "lower": "ч",
    "name": "че",
    "ipa": "[tʃ]",
    "fa": "چ",
    "type": "consonant",
    "example": {
      "ru": "час",
      "fa": "ساعت"
    }
  },
  {
    "order": 26,
    "upper": "Ш",
    "lower": "ш",
    "name": "ша",
    "ipa": "[ʂ]",
    "fa": "ش",
    "type": "consonant",
    "example": {
      "ru": "школа",
      "fa": "مدرسه"
    }
  },
  {
    "order": 27,
    "upper": "Щ",
    "lower": "щ",
    "name": "ща",
    "ipa": "[ɕː]",
    "fa": "ش (کشیده)",
    "type": "consonant",
    "example": {
      "ru": "борщ",
      "fa": "سوپ بورش"
    }
  },
  {
    "order": 28,
    "upper": "Ъ",
    "lower": "ъ",
    "name": "твёрдый знак",
    "ipa": "",
    "fa": "نشانهٔ سخت",
    "type": "sign",
    "example": {
      "ru": "объект",
      "fa": "شیء"
    }
  },
  {
    "order": 29,
    "upper": "Ы",
    "lower": "ы",
    "name": "ы",
    "ipa": "[ɨ]",
    "fa": "ای (پشت)",
    "type": "vowel",
    "example": {
      "ru": "сын",
      "fa": "پسر"
    }
  },
  {
    "order": 30,
    "upper": "Ь",
    "lower": "ь",
    "name": "мягкий знак",
    "ipa": "",
    "fa": "نشانهٔ نرم",
    "type": "sign",
    "example": {
      "ru": "семья",
      "fa": "خانواده"
    }
  },
  {
    "order": 31,
    "upper": "Э",
    "lower": "э",
    "name": "э",
    "ipa": "[e]",
    "fa": "اِ",
    "type": "vowel",
    "example": {
      "ru": "это",
      "fa": "این"
    }
  },
  {
    "order": 32,
    "upper": "Ю",
    "lower": "ю",
    "name": "ю",
    "ipa": "[ju]",
    "fa": "یو",
    "type": "vowel",
    "example": {
      "ru": "юг",
      "fa": "جنوب"
    }
  },
  {
    "order": 33,
    "upper": "Я",
    "lower": "я",
    "name": "я",
    "ipa": "[ja]",
    "fa": "یا",
    "type": "vowel",
    "example": {
      "ru": "я",
      "fa": "من"
    }
  }
];

export const VOWELS = alphabet.filter((l) => l.type === "vowel");
export const CONSONANTS = alphabet.filter((l) => l.type === "consonant");
export const SIGNS = alphabet.filter((l) => l.type === "sign");
