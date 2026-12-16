export type LetterType = "vowel" | "consonant" | "sign";

export interface Letter {
  order: number;
  upper: string;
  lower: string;
  name: string;
  ipa: string;
  fa: string;
  en: string;
  type: LetterType;
  example: { ru: string; fa: string; en: string };
}

export const alphabet: Letter[] = [
  {
    "order": 1,
    "upper": "А",
    "lower": "а",
    "name": "а",
    "ipa": "[a]",
    "fa": "آ",
    "en": "a",
    "type": "vowel",
    "example": {
      "ru": "автобус",
      "fa": "اتوبوس",
      "en": "bus"
    }
  },
  {
    "order": 2,
    "upper": "Б",
    "lower": "б",
    "name": "бэ",
    "ipa": "[b]",
    "fa": "ب",
    "en": "b",
    "type": "consonant",
    "example": {
      "ru": "брат",
      "fa": "برادر",
      "en": "brother"
    }
  },
  {
    "order": 3,
    "upper": "В",
    "lower": "в",
    "name": "вэ",
    "ipa": "[v]",
    "fa": "و",
    "en": "v",
    "type": "consonant",
    "example": {
      "ru": "вода",
      "fa": "آب",
      "en": "water"
    }
  },
  {
    "order": 4,
    "upper": "Г",
    "lower": "г",
    "name": "гэ",
    "ipa": "[ɡ]",
    "fa": "گ",
    "en": "g",
    "type": "consonant",
    "example": {
      "ru": "голова",
      "fa": "سر",
      "en": "head"
    }
  },
  {
    "order": 5,
    "upper": "Д",
    "lower": "д",
    "name": "дэ",
    "ipa": "[d]",
    "fa": "د",
    "en": "d",
    "type": "consonant",
    "example": {
      "ru": "дом",
      "fa": "خانه",
      "en": "house"
    }
  },
  {
    "order": 6,
    "upper": "Е",
    "lower": "е",
    "name": "е",
    "ipa": "[je]",
    "fa": "یِ",
    "en": "ye",
    "type": "vowel",
    "example": {
      "ru": "еда",
      "fa": "غذا",
      "en": "food"
    }
  },
  {
    "order": 7,
    "upper": "Ё",
    "lower": "ё",
    "name": "ё",
    "ipa": "[jo]",
    "fa": "یو",
    "en": "yo",
    "type": "vowel",
    "example": {
      "ru": "ёлка",
      "fa": "درخت کاج",
      "en": "fir tree"
    }
  },
  {
    "order": 8,
    "upper": "Ж",
    "lower": "ж",
    "name": "жэ",
    "ipa": "[ʐ]",
    "fa": "ژ",
    "en": "zh",
    "type": "consonant",
    "example": {
      "ru": "жизнь",
      "fa": "زندگی",
      "en": "life"
    }
  },
  {
    "order": 9,
    "upper": "З",
    "lower": "з",
    "name": "зэ",
    "ipa": "[z]",
    "fa": "ز",
    "en": "z",
    "type": "consonant",
    "example": {
      "ru": "зима",
      "fa": "زمستان",
      "en": "winter"
    }
  },
  {
    "order": 10,
    "upper": "И",
    "lower": "и",
    "name": "и",
    "ipa": "[i]",
    "fa": "ای",
    "en": "i",
    "type": "vowel",
    "example": {
      "ru": "имя",
      "fa": "اسم",
      "en": "name"
    }
  },
  {
    "order": 11,
    "upper": "Й",
    "lower": "й",
    "name": "и краткое",
    "ipa": "[j]",
    "fa": "ی کوتاه",
    "en": "y (short i)",
    "type": "consonant",
    "example": {
      "ru": "чай",
      "fa": "چای",
      "en": "tea"
    }
  },
  {
    "order": 12,
    "upper": "К",
    "lower": "к",
    "name": "ка",
    "ipa": "[k]",
    "fa": "ک",
    "en": "k",
    "type": "consonant",
    "example": {
      "ru": "кот",
      "fa": "گربه",
      "en": "cat"
    }
  },
  {
    "order": 13,
    "upper": "Л",
    "lower": "л",
    "name": "эль",
    "ipa": "[l]",
    "fa": "ل",
    "en": "l",
    "type": "consonant",
    "example": {
      "ru": "лампа",
      "fa": "لامپ",
      "en": "lamp"
    }
  },
  {
    "order": 14,
    "upper": "М",
    "lower": "м",
    "name": "эм",
    "ipa": "[m]",
    "fa": "م",
    "en": "m",
    "type": "consonant",
    "example": {
      "ru": "мама",
      "fa": "مادر",
      "en": "mother"
    }
  },
  {
    "order": 15,
    "upper": "Н",
    "lower": "н",
    "name": "эн",
    "ipa": "[n]",
    "fa": "ن",
    "en": "n",
    "type": "consonant",
    "example": {
      "ru": "нос",
      "fa": "بینی",
      "en": "nose"
    }
  },
  {
    "order": 16,
    "upper": "О",
    "lower": "о",
    "name": "о",
    "ipa": "[o]",
    "fa": "اُ",
    "en": "o",
    "type": "vowel",
    "example": {
      "ru": "окно",
      "fa": "پنجره",
      "en": "window"
    }
  },
  {
    "order": 17,
    "upper": "П",
    "lower": "п",
    "name": "пэ",
    "ipa": "[p]",
    "fa": "پ",
    "en": "p",
    "type": "consonant",
    "example": {
      "ru": "папа",
      "fa": "پدر",
      "en": "father"
    }
  },
  {
    "order": 18,
    "upper": "Р",
    "lower": "р",
    "name": "эр",
    "ipa": "[r]",
    "fa": "ر",
    "en": "r",
    "type": "consonant",
    "example": {
      "ru": "работа",
      "fa": "کار",
      "en": "work"
    }
  },
  {
    "order": 19,
    "upper": "С",
    "lower": "с",
    "name": "эс",
    "ipa": "[s]",
    "fa": "س",
    "en": "s",
    "type": "consonant",
    "example": {
      "ru": "спасибо",
      "fa": "متشکرم",
      "en": "thank you"
    }
  },
  {
    "order": 20,
    "upper": "Т",
    "lower": "т",
    "name": "тэ",
    "ipa": "[t]",
    "fa": "ت",
    "en": "t",
    "type": "consonant",
    "example": {
      "ru": "такси",
      "fa": "تاکسی",
      "en": "taxi"
    }
  },
  {
    "order": 21,
    "upper": "У",
    "lower": "у",
    "name": "у",
    "ipa": "[u]",
    "fa": "اُو",
    "en": "u",
    "type": "vowel",
    "example": {
      "ru": "утро",
      "fa": "صبح",
      "en": "morning"
    }
  },
  {
    "order": 22,
    "upper": "Ф",
    "lower": "ф",
    "name": "эф",
    "ipa": "[f]",
    "fa": "ف",
    "en": "f",
    "type": "consonant",
    "example": {
      "ru": "фото",
      "fa": "عکس",
      "en": "photo"
    }
  },
  {
    "order": 23,
    "upper": "Х",
    "lower": "х",
    "name": "ха",
    "ipa": "[x]",
    "fa": "خ",
    "en": "kh",
    "type": "consonant",
    "example": {
      "ru": "хлеб",
      "fa": "نان",
      "en": "bread"
    }
  },
  {
    "order": 24,
    "upper": "Ц",
    "lower": "ц",
    "name": "цэ",
    "ipa": "[ts]",
    "fa": "تس",
    "en": "ts",
    "type": "consonant",
    "example": {
      "ru": "цветок",
      "fa": "گل",
      "en": "flower"
    }
  },
  {
    "order": 25,
    "upper": "Ч",
    "lower": "ч",
    "name": "че",
    "ipa": "[tʃ]",
    "fa": "چ",
    "en": "ch",
    "type": "consonant",
    "example": {
      "ru": "час",
      "fa": "ساعت",
      "en": "hour"
    }
  },
  {
    "order": 26,
    "upper": "Ш",
    "lower": "ш",
    "name": "ша",
    "ipa": "[ʂ]",
    "fa": "ش",
    "en": "sh",
    "type": "consonant",
    "example": {
      "ru": "школа",
      "fa": "مدرسه",
      "en": "school"
    }
  },
  {
    "order": 27,
    "upper": "Щ",
    "lower": "щ",
    "name": "ща",
    "ipa": "[ɕː]",
    "fa": "ش (کشیده)",
    "en": "shch",
    "type": "consonant",
    "example": {
      "ru": "борщ",
      "fa": "سوپ بورش",
      "en": "borscht"
    }
  },
  {
    "order": 28,
    "upper": "Ъ",
    "lower": "ъ",
    "name": "твёрдый знак",
    "ipa": "",
    "fa": "نشانهٔ سخت",
    "en": "hard sign",
    "type": "sign",
    "example": {
      "ru": "объект",
      "fa": "شیء",
      "en": "object"
    }
  },
  {
    "order": 29,
    "upper": "Ы",
    "lower": "ы",
    "name": "ы",
    "ipa": "[ɨ]",
    "fa": "ای (پشت)",
    "en": "y (central vowel)",
    "type": "vowel",
    "example": {
      "ru": "сын",
      "fa": "پسر",
      "en": "son"
    }
  },
  {
    "order": 30,
    "upper": "Ь",
    "lower": "ь",
    "name": "мягкий знак",
    "ipa": "",
    "fa": "نشانهٔ نرم",
    "en": "soft sign",
    "type": "sign",
    "example": {
      "ru": "семья",
      "fa": "خانواده",
      "en": "family"
    }
  },
  {
    "order": 31,
    "upper": "Э",
    "lower": "э",
    "name": "э",
    "ipa": "[e]",
    "fa": "اِ",
    "en": "e",
    "type": "vowel",
    "example": {
      "ru": "это",
      "fa": "این",
      "en": "this"
    }
  },
  {
    "order": 32,
    "upper": "Ю",
    "lower": "ю",
    "name": "ю",
    "ipa": "[ju]",
    "fa": "یو",
    "en": "yu",
    "type": "vowel",
    "example": {
      "ru": "юг",
      "fa": "جنوب",
      "en": "south"
    }
  },
  {
    "order": 33,
    "upper": "Я",
    "lower": "я",
    "name": "я",
    "ipa": "[ja]",
    "fa": "یا",
    "en": "ya",
    "type": "vowel",
    "example": {
      "ru": "я",
      "fa": "من",
      "en": "I"
    }
  }
];


export const VOWELS = alphabet.filter((l) => l.type === "vowel");
export const CONSONANTS = alphabet.filter((l) => l.type === "consonant");
export const SIGNS = alphabet.filter((l) => l.type === "sign");
