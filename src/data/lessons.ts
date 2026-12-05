import type { Lesson } from "@/lib/types";
import { lesson1 } from "@/data/lesson1";
import { buildLesson, type LessonSeed } from "@/lib/lessonBuilder";

const seedList: LessonSeed[] = [
  {
    "id": "a1-u1-l2",
    "title": "Introducing Yourself",
    "titleFa": "معرفی خود",
    "level": "A1",
    "unit": "u1-introductions",
    "vocabulary": [
      {
        "id": "l2v1",
        "ru": "имя",
        "fa": "اسم",
        "ipa": "[ˈimʲə]",
        "category": "introductions"
      },
      {
        "id": "l2v2",
        "ru": "фамилия",
        "fa": "نام خانوادگی",
        "ipa": "[fɐˈmʲilʲɪjə]",
        "category": "introductions"
      },
      {
        "id": "l2v3",
        "ru": "страна",
        "fa": "کشور",
        "ipa": "[strɐˈna]",
        "category": "geography"
      },
      {
        "id": "l2v4",
        "ru": "город",
        "fa": "شهر",
        "ipa": "[ˈgorət]",
        "category": "geography"
      },
      {
        "id": "l2v5",
        "ru": "работа",
        "fa": "کار",
        "ipa": "[rɐˈbotə]",
        "category": "work"
      },
      {
        "id": "l2v6",
        "ru": "язык",
        "fa": "زبان",
        "ipa": "[jɪˈzɨk]",
        "category": "language"
      },
      {
        "id": "l2v7",
        "ru": "студент",
        "fa": "دانشجو",
        "ipa": "[stʊˈdʲent]",
        "category": "education"
      },
      {
        "id": "l2v8",
        "ru": "учитель",
        "fa": "معلم",
        "ipa": "[ʊtʃˈitʲɪlʲ]",
        "category": "education"
      }
    ],
    "grammar": {
      "title": "Where are you from?",
      "titleFa": "اهل کجا هستید؟",
      "explanation": "برای گفتن اهل کجا بودن از ساختار «Я из + نام کشور/شهر» استفاده می‌کنیم.",
      "examples": [
        {
          "ru": "Я из Ирана.",
          "fa": "من اهل ایران هستم."
        },
        {
          "ru": "Я из Москвы.",
          "fa": "من اهل مسکو هستم."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "Амир",
          "ru": "Здравствуйте! Как вас зовут?",
          "fa": "سلام! اسم شما چیست؟"
        },
        {
          "speaker": "Мария",
          "ru": "Меня зовут Мария. А вас?",
          "fa": "اسم من ماریا است. شما؟"
        },
        {
          "speaker": "Амир",
          "ru": "Амир. Я из Ирана.",
          "fa": "امیر. من اهل ایران هستم."
        },
        {
          "speaker": "Мария",
          "ru": "Очень приятно!",
          "fa": "خیلی خوشحالم!"
        }
      ]
    }
  },
  {
    "id": "a1-u1-l3",
    "title": "Numbers",
    "titleFa": "اعداد و شمارش",
    "level": "A1",
    "unit": "u1-numbers",
    "vocabulary": [
      {
        "id": "l3v1",
        "ru": "один",
        "fa": "یک",
        "ipa": "[ɐˈdʲin]",
        "category": "numbers"
      },
      {
        "id": "l3v2",
        "ru": "два",
        "fa": "دو",
        "ipa": "[dva]",
        "category": "numbers"
      },
      {
        "id": "l3v3",
        "ru": "три",
        "fa": "سه",
        "ipa": "[trʲi]",
        "category": "numbers"
      },
      {
        "id": "l3v4",
        "ru": "четыре",
        "fa": "چهار",
        "ipa": "[tʃɪˈtɨrʲɪ]",
        "category": "numbers"
      },
      {
        "id": "l3v5",
        "ru": "пять",
        "fa": "پنج",
        "ipa": "[pʲætʲ]",
        "category": "numbers"
      },
      {
        "id": "l3v6",
        "ru": "шесть",
        "fa": "شش",
        "ipa": "[ʂestʲ]",
        "category": "numbers"
      },
      {
        "id": "l3v7",
        "ru": "семь",
        "fa": "هفت",
        "ipa": "[sʲemʲ]",
        "category": "numbers"
      },
      {
        "id": "l3v8",
        "ru": "восемь",
        "fa": "هشت",
        "ipa": "[ˈvosʲɪmʲ]",
        "category": "numbers"
      }
    ],
    "grammar": {
      "title": "Numbers 1-10",
      "titleFa": "اعداد ۱ تا ۱۰",
      "explanation": "بعد از «один» اسم مفرد، بعد از «два-четыре» اسم جمع مفعولی، بعد از «пять» به بالا اسم جمع مفعولی.",
      "examples": [
        {
          "ru": "один студент",
          "fa": "یک دانشجو"
        },
        {
          "ru": "два студента",
          "fa": "دو دانشجو"
        },
        {
          "ru": "пять студентов",
          "fa": "پنج دانشجو"
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Сколько студентов?",
          "fa": "چند دانشجو؟"
        },
        {
          "speaker": "Б",
          "ru": "Три студента.",
          "fa": "سه دانشجو."
        },
        {
          "speaker": "А",
          "ru": "А сколько книг?",
          "fa": "چند کتاب؟"
        },
        {
          "speaker": "Б",
          "ru": "Пять книг.",
          "fa": "پنج کتاب."
        }
      ]
    }
  },
  {
    "id": "a1-u1-l4",
    "title": "Family",
    "titleFa": "خانواده",
    "level": "A1",
    "unit": "u1-family",
    "vocabulary": [
      {
        "id": "l4v1",
        "ru": "мама",
        "fa": "مادر",
        "ipa": "[ˈmamə]",
        "category": "family"
      },
      {
        "id": "l4v2",
        "ru": "папа",
        "fa": "پدر",
        "ipa": "[ˈpapə]",
        "category": "family"
      },
      {
        "id": "l4v3",
        "ru": "брат",
        "fa": "برادر",
        "ipa": "[brat]",
        "category": "family"
      },
      {
        "id": "l4v4",
        "ru": "сестра",
        "fa": "خواهر",
        "ipa": "[sʲɪˈstra]",
        "category": "family"
      },
      {
        "id": "l4v5",
        "ru": "сын",
        "fa": "пسر",
        "ipa": "[sɨn]",
        "category": "family"
      },
      {
        "id": "l4v6",
        "ru": "дочь",
        "fa": "دختر",
        "ipa": "[dotʃ]",
        "category": "family"
      },
      {
        "id": "l4v7",
        "ru": "семья",
        "fa": "خانواده",
        "ipa": "[sʲɪˈmʲja]",
        "category": "family"
      },
      {
        "id": "l4v8",
        "ru": "друг",
        "fa": "دوست",
        "ipa": "[druk]",
        "category": "family"
      }
    ],
    "grammar": {
      "title": "Possessive: мой / моя",
      "titleFa": "ملکیت: мой / моя",
      "explanation": "صفت ملکی بستگی به جنسیت اسم دارد: «мой» مذکر، «моя» مؤنث، «моё» خنثی، «мои» جمع.",
      "examples": [
        {
          "ru": "мой брат",
          "fa": "برادرم"
        },
        {
          "ru": "моя сестра",
          "fa": "خواهرم"
        },
        {
          "ru": "моя семья",
          "fa": "خانواده‌ام"
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "У тебя есть братья?",
          "fa": "برادر داری؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, у меня есть брат.",
          "fa": "بله، یک برادر دارم."
        },
        {
          "speaker": "А",
          "ru": "Как зовут сестру?",
          "fa": "اسم خواهرت چیست؟"
        },
        {
          "speaker": "Б",
          "ru": "Её зовут Анна.",
          "fa": "اسمش آناست."
        }
      ]
    }
  },
  {
    "id": "a1-u2-l5",
    "title": "Colors",
    "titleFa": "رنگ‌ها",
    "level": "A1",
    "unit": "u2-basics",
    "vocabulary": [
      {
        "id": "l5v1",
        "ru": "красный",
        "fa": "قرمز",
        "ipa": "[ˈkrasnɨj]",
        "category": "colors"
      },
      {
        "id": "l5v2",
        "ru": "синий",
        "fa": "آبی",
        "ipa": "[ˈsʲinʲɪj]",
        "category": "colors"
      },
      {
        "id": "l5v3",
        "ru": "зелёный",
        "fa": "سبز",
        "ipa": "[zʲɪˈlʲɵnɨj]",
        "category": "colors"
      },
      {
        "id": "l5v4",
        "ru": "жёлтый",
        "fa": "زرد",
        "ipa": "[ˈʐoltɨj]",
        "category": "colors"
      },
      {
        "id": "l5v5",
        "ru": "чёрный",
        "fa": "سیاه",
        "ipa": "[ˈtʃɵrnɨj]",
        "category": "colors"
      },
      {
        "id": "l5v6",
        "ru": "белый",
        "fa": "سفید",
        "ipa": "[ˈbʲelɨj]",
        "category": "colors"
      },
      {
        "id": "l5v7",
        "ru": "цвет",
        "fa": "رنگ",
        "ipa": "[tsvʲet]",
        "category": "colors"
      },
      {
        "id": "l5v8",
        "ru": "какой",
        "fa": "کدام",
        "ipa": "[kɐˈkoj]",
        "category": "question"
      }
    ],
    "grammar": {
      "title": "Asking about color",
      "titleFa": "پرسیدن دربارهٔ رنگ",
      "explanation": "برای پرسیدن رنگ چیزی می‌گوییم «Какой цвет?» یا «Какого цвета?». صفت رنگ با جنسیت اسم هماهنگ می‌شود.",
      "examples": [
        {
          "ru": "Какой цвет?",
          "fa": "چه رنگی؟"
        },
        {
          "ru": "Красный цвет.",
          "fa": "رنگ قرمز."
        },
        {
          "ru": "Зелёный дом.",
          "fa": "خانهٔ سبز."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Какой цвет?",
          "fa": "چه رنگی؟"
        },
        {
          "speaker": "Б",
          "ru": "Красный.",
          "fa": "قرمز."
        },
        {
          "speaker": "А",
          "ru": "А это?",
          "fa": "و این؟"
        },
        {
          "speaker": "Б",
          "ru": "Синий и белый.",
          "fa": "آبی و سفید."
        }
      ]
    }
  },
  {
    "id": "a1-u2-l6",
    "title": "Food & Drink",
    "titleFa": "خوراک و نوشیدنی",
    "level": "A1",
    "unit": "u2-basics",
    "vocabulary": [
      {
        "id": "l6v1",
        "ru": "хлеб",
        "fa": "نان",
        "ipa": "[xlʲep]",
        "category": "food"
      },
      {
        "id": "l6v2",
        "ru": "вода",
        "fa": "آب",
        "ipa": "[vɐˈda]",
        "category": "drink"
      },
      {
        "id": "l6v3",
        "ru": "чай",
        "fa": "چای",
        "ipa": "[tʃaj]",
        "category": "drink"
      },
      {
        "id": "l6v4",
        "ru": "кофе",
        "fa": "قهوه",
        "ipa": "[ˈkofʲe]",
        "category": "drink"
      },
      {
        "id": "l6v5",
        "ru": "молоко",
        "fa": "شیر",
        "ipa": "[məlɐˈko]",
        "category": "drink"
      },
      {
        "id": "l6v6",
        "ru": "мясо",
        "fa": "گوشت",
        "ipa": "[ˈmʲasə]",
        "category": "food"
      },
      {
        "id": "l6v7",
        "ru": "рыба",
        "fa": "ماهی",
        "ipa": "[ˈrɨbə]",
        "category": "food"
      },
      {
        "id": "l6v8",
        "ru": "яблоко",
        "fa": "سیب",
        "ipa": "[ˈjabləkə]",
        "category": "food"
      }
    ],
    "grammar": {
      "title": "I want — я хочу",
      "titleFa": "می‌خواهم — я хочу",
      "explanation": "فعل «хотеть» (خواستن) بی‌قاعده است: я хочу، ты хочешь، он хочет. اسم بعد از آن در حالت مفعولی می‌آید.",
      "examples": [
        {
          "ru": "Я хочу чай.",
          "fa": "چای می‌خواهم."
        },
        {
          "ru": "Я хочу воду.",
          "fa": "آب می‌خواهم."
        },
        {
          "ru": "Ты хочешь кофе?",
          "fa": "قهوه می‌خواهی؟"
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Что ты хочешь?",
          "fa": "چه می‌خواهی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я хочу чай.",
          "fa": "چای می‌خواهم."
        },
        {
          "speaker": "А",
          "ru": "А хлеб?",
          "fa": "نان هم؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, и яблоко.",
          "fa": "بله، و سیب."
        }
      ]
    }
  },
  {
    "id": "a1-u2-l7",
    "title": "Days of the Week",
    "titleFa": "روزهای هفته",
    "level": "A1",
    "unit": "u2-time",
    "vocabulary": [
      {
        "id": "l7v1",
        "ru": "понедельник",
        "fa": "دوشنبه",
        "ipa": "[pənʲɪˈdʲelʲnʲɪk]",
        "category": "days"
      },
      {
        "id": "l7v2",
        "ru": "вторник",
        "fa": "سه‌شنبه",
        "ipa": "[ˈftornʲɪk]",
        "category": "days"
      },
      {
        "id": "l7v3",
        "ru": "среда",
        "fa": "چهارشنبه",
        "ipa": "[srʲɪˈda]",
        "category": "days"
      },
      {
        "id": "l7v4",
        "ru": "четверг",
        "fa": "پنجشنبه",
        "ipa": "[tʃɪtˈvʲerk]",
        "category": "days"
      },
      {
        "id": "l7v5",
        "ru": "пятница",
        "fa": "جمعه",
        "ipa": "[ˈpʲatnʲɪtsə]",
        "category": "days"
      },
      {
        "id": "l7v6",
        "ru": "суббота",
        "fa": "شنبه",
        "ipa": "[sʊˈbotə]",
        "category": "days"
      },
      {
        "id": "l7v7",
        "ru": "воскресенье",
        "fa": "یکشنبه",
        "ipa": "[vəskrʲɪˈsʲenʲjə]",
        "category": "days"
      },
      {
        "id": "l7v8",
        "ru": "неделя",
        "fa": "هفته",
        "ipa": "[nʲɪˈdʲelʲə]",
        "category": "days"
      }
    ],
    "grammar": {
      "title": "What day is it?",
      "titleFa": "چه روزی است؟",
      "explanation": "برای پرسیدن روز می‌گوییم «Какой сегодня день?». روزها معمولاً با حرف اضافه «в» می‌آیند: в понедельник (دوشنبه).",
      "examples": [
        {
          "ru": "Какой сегодня день?",
          "fa": "امروز چه روزی است؟"
        },
        {
          "ru": "Сегодня среда.",
          "fa": "امروز چهارشنبه است."
        },
        {
          "ru": "В пятницу я работаю.",
          "fa": "جمعه‌ها کار می‌کنم."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Какой сегодня день?",
          "fa": "امروز چه روزی است؟"
        },
        {
          "speaker": "Б",
          "ru": "Суббота.",
          "fa": "شنبه."
        },
        {
          "speaker": "А",
          "ru": "Ты работаешь?",
          "fa": "کار می‌کنی؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, отдыхаю.",
          "fa": "نه، استراحت می‌کنم."
        }
      ]
    }
  },
  {
    "id": "a1-u2-l8",
    "title": "Telling Time",
    "titleFa": "گفتن ساعت",
    "level": "A1",
    "unit": "u2-time",
    "vocabulary": [
      {
        "id": "l8v1",
        "ru": "час",
        "fa": "ساعت (مدت)",
        "ipa": "[tʃas]",
        "category": "time"
      },
      {
        "id": "l8v2",
        "ru": "минута",
        "fa": "دقیقه",
        "ipa": "[mʲɪˈnutə]",
        "category": "time"
      },
      {
        "id": "l8v3",
        "ru": "время",
        "fa": "زمان",
        "ipa": "[ˈvrʲemʲə]",
        "category": "time"
      },
      {
        "id": "l8v4",
        "ru": "сейчас",
        "fa": "الان",
        "ipa": "[sʲɪjˈtʃas]",
        "category": "time"
      },
      {
        "id": "l8v5",
        "ru": "утро",
        "fa": "صبح",
        "ipa": "[ˈutrə]",
        "category": "time"
      },
      {
        "id": "l8v6",
        "ru": "вечер",
        "fa": "عصر",
        "ipa": "[ˈvʲetʃɪr]",
        "category": "time"
      },
      {
        "id": "l8v7",
        "ru": "ночь",
        "fa": "شب",
        "ipa": "[notʃ]",
        "category": "time"
      },
      {
        "id": "l8v8",
        "ru": "полдень",
        "fa": "ظهر",
        "ipa": "[ˈpoldʲɪnʲ]",
        "category": "time"
      }
    ],
    "grammar": {
      "title": "What time is it?",
      "titleFa": "ساعت چند است؟",
      "explanation": "برای پرسیدن ساعت می‌گوییم «Который час?» یا «Сколько времени?». پاسخ: «Сейчас три часа» (سه ساعت است).",
      "examples": [
        {
          "ru": "Который час?",
          "fa": "ساعت چند است؟"
        },
        {
          "ru": "Сейчас три часа.",
          "fa": "الان ساعت سه است."
        },
        {
          "ru": "Утром и вечером.",
          "fa": "صبح و عصر."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Который час?",
          "fa": "ساعت چند است؟"
        },
        {
          "speaker": "Б",
          "ru": "Сейчас два часа.",
          "fa": "الان ساعت دو است."
        },
        {
          "speaker": "А",
          "ru": "Уже поздно!",
          "fa": "دیگر دیر شده!"
        },
        {
          "speaker": "Б",
          "ru": "Да, ночь.",
          "fa": "بله، شب است."
        }
      ]
    }
  },
  {
    "id": "a1-u3-l9",
    "title": "In the City",
    "titleFa": "در شهر",
    "level": "A1",
    "unit": "u3-places",
    "vocabulary": [
      {
        "id": "l9v1",
        "ru": "город",
        "fa": "شهر",
        "ipa": "[ˈgorət]",
        "category": "city"
      },
      {
        "id": "l9v2",
        "ru": "улица",
        "fa": "خیابان",
        "ipa": "[ˈulʲɪtsə]",
        "category": "city"
      },
      {
        "id": "l9v3",
        "ru": "магазин",
        "fa": "فروشگاه",
        "ipa": "[mɐˈɡaʐʲin]",
        "category": "city"
      },
      {
        "id": "l9v4",
        "ru": "дом",
        "fa": "خانه",
        "ipa": "[dom]",
        "category": "city"
      },
      {
        "id": "l9v5",
        "ru": "школа",
        "fa": "مدرسه",
        "ipa": "[ˈʂkolə]",
        "category": "city"
      },
      {
        "id": "l9v6",
        "ru": "больница",
        "fa": "بیمارستان",
        "ipa": "[bəlʲˈnʲitsə]",
        "category": "city"
      },
      {
        "id": "l9v7",
        "ru": "парк",
        "fa": "پارک",
        "ipa": "[park]",
        "category": "city"
      },
      {
        "id": "l9v8",
        "ru": "где",
        "fa": "کجا",
        "ipa": "[ɡdʲe]",
        "category": "question"
      }
    ],
    "grammar": {
      "title": "Where is it? — Где?",
      "titleFa": "کجاست؟ — Где",
      "explanation": "برای پرسیدن مکان می‌گوییم «Где...?». جواب: «Он в городе» (آن در شهر است). حرف اضافه «в» برای مکان استفاده می‌شود.",
      "examples": [
        {
          "ru": "Где магазин?",
          "fa": "فروشگاه کجاست؟"
        },
        {
          "ru": "Магазин в городе.",
          "fa": "فروشگاه در شهر است."
        },
        {
          "ru": "Школа рядом.",
          "fa": "مدرسه نزدیک است."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Где парк?",
          "fa": "پارک کجاست؟"
        },
        {
          "speaker": "Б",
          "ru": "Парк в центре.",
          "fa": "پارک در مرکز است."
        },
        {
          "speaker": "А",
          "ru": "Далеко?",
          "fa": "دور است؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, рядом.",
          "fa": "نه، نزدیک است."
        }
      ]
    }
  },
  {
    "id": "a1-u3-l10",
    "title": "Shopping",
    "titleFa": "خرید",
    "level": "A1",
    "unit": "u3-places",
    "vocabulary": [
      {
        "id": "l10v1",
        "ru": "сколько",
        "fa": "چقدر",
        "ipa": "[ˈskolʲkə]",
        "category": "shopping"
      },
      {
        "id": "l10v2",
        "ru": "рубль",
        "fa": "روبل",
        "ipa": "[rublʲ]",
        "category": "shopping"
      },
      {
        "id": "l10v3",
        "ru": "дорого",
        "fa": "گران",
        "ipa": "[ˈdorəɡə]",
        "category": "shopping"
      },
      {
        "id": "l10v4",
        "ru": "дёшево",
        "fa": "ارزان",
        "ipa": "[ˈdʲɵʂɨvə]",
        "category": "shopping"
      },
      {
        "id": "l10v5",
        "ru": "купить",
        "fa": "خریدن",
        "ipa": "[kʊˈpʲitʲ]",
        "category": "shopping"
      },
      {
        "id": "l10v6",
        "ru": "дать",
        "fa": "دادن",
        "ipa": "[datʲ]",
        "category": "shopping"
      },
      {
        "id": "l10v7",
        "ru": "спасибо",
        "fa": "متشکرم",
        "ipa": "[spɐˈsʲibə]",
        "category": "politeness"
      },
      {
        "id": "l10v8",
        "ru": "пожалуйста",
        "fa": "خواهش می‌کنم",
        "ipa": "[pɐˈʐalʊjtə]",
        "category": "politeness"
      }
    ],
    "grammar": {
      "title": "How much? — Сколько",
      "titleFa": "چقدر؟ — Сколько",
      "explanation": "برای پرسیدن قیمت می‌گوییم «Сколько это стоит?» (این چقدر می‌ارزد؟). پاسخ با عدد و واحد پول: «Пять рублей».",
      "examples": [
        {
          "ru": "Сколько это стоит?",
          "fa": "این چقدر است؟"
        },
        {
          "ru": "Пять рублей.",
          "fa": "پنج روبل."
        },
        {
          "ru": "Дорого!",
          "fa": "گران است!"
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Сколько стоит?",
          "fa": "چقدر می‌شود؟"
        },
        {
          "speaker": "Б",
          "ru": "Сто рублей.",
          "fa": "صد روبل."
        },
        {
          "speaker": "А",
          "ru": "Дорого.",
          "fa": "گران است."
        },
        {
          "speaker": "Б",
          "ru": "Хорошо, девяносто.",
          "fa": "باشه، نود."
        }
      ]
    }
  },
  {
    "id": "a1-u3-l11",
    "title": "Transport",
    "titleFa": "حمل‌ونقل",
    "level": "A1",
    "unit": "u3-travel",
    "vocabulary": [
      {
        "id": "l11v1",
        "ru": "машина",
        "fa": "ماشین",
        "ipa": "[mɐˈʂɨnə]",
        "category": "transport"
      },
      {
        "id": "l11v2",
        "ru": "автобус",
        "fa": "اتوبوس",
        "ipa": "[ɐftɐˈbus]",
        "category": "transport"
      },
      {
        "id": "l11v3",
        "ru": "метро",
        "fa": "مترو",
        "ipa": "[mʲɪˈtro]",
        "category": "transport"
      },
      {
        "id": "l11v4",
        "ru": "поезд",
        "fa": "قطار",
        "ipa": "[ˈpojɪst]",
        "category": "transport"
      },
      {
        "id": "l11v5",
        "ru": "такси",
        "fa": "تاکسی",
        "ipa": "[tɐkˈsʲi]",
        "category": "transport"
      },
      {
        "id": "l11v6",
        "ru": "билет",
        "fa": "بلیط",
        "ipa": "[bʲɪˈlʲet]",
        "category": "transport"
      },
      {
        "id": "l11v7",
        "ru": "остановка",
        "fa": "ایستگاه",
        "ipa": "[ɐstɐˈnofkə]",
        "category": "transport"
      },
      {
        "id": "l11v8",
        "ru": "идти",
        "fa": "رفتن (پیاده)",
        "ipa": "[ʲɪˈtʲi]",
        "category": "verbs"
      }
    ],
    "grammar": {
      "title": "Going somewhere",
      "titleFa": "رفتن به جایی",
      "explanation": "برای گفتن اینکه با وسیله‌ای می‌رویم از حرف «на» استفاده می‌کنیم: на метро (با مترو)، на такси. پیاده: пешком.",
      "examples": [
        {
          "ru": "Я еду на метро.",
          "fa": "با مترو می‌روم."
        },
        {
          "ru": "Я иду пешком.",
          "fa": "پیاده می‌روم."
        },
        {
          "ru": "Один билет, пожалуйста.",
          "fa": "یک بلیط، لطفاً."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Ты едешь на метро?",
          "fa": "با مترو می‌روی؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, на такси.",
          "fa": "نه، با تاکسی."
        },
        {
          "speaker": "А",
          "ru": "Один билет?",
          "fa": "یک بلیط؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, спасибо.",
          "fa": "بله، ممنون."
        }
      ]
    }
  },
  {
    "id": "a1-u3-l12",
    "title": "Weather",
    "titleFa": "هوا",
    "level": "A1",
    "unit": "u3-travel",
    "vocabulary": [
      {
        "id": "l12v1",
        "ru": "погода",
        "fa": "هوا",
        "ipa": "[pɐˈɡodə]",
        "category": "weather"
      },
      {
        "id": "l12v2",
        "ru": "холодно",
        "fa": "سرد",
        "ipa": "[ˈxolədnə]",
        "category": "weather"
      },
      {
        "id": "l12v3",
        "ru": "тепло",
        "fa": "گرم",
        "ipa": "[tʲɪˈplo]",
        "category": "weather"
      },
      {
        "id": "l12v4",
        "ru": "жарко",
        "fa": "داغ",
        "ipa": "[ˈʐarkə]",
        "category": "weather"
      },
      {
        "id": "l12v5",
        "ru": "дождь",
        "fa": "باران",
        "ipa": "[doʂtʲ]",
        "category": "weather"
      },
      {
        "id": "l12v6",
        "ru": "снег",
        "fa": "برف",
        "ipa": "[snʲek]",
        "category": "weather"
      },
      {
        "id": "l12v7",
        "ru": "солнце",
        "fa": "خورشید",
        "ipa": "[ˈsontsə]",
        "category": "weather"
      },
      {
        "id": "l12v8",
        "ru": "ветер",
        "fa": "باد",
        "ipa": "[ˈvʲetʲɪr]",
        "category": "weather"
      }
    ],
    "grammar": {
      "title": "What is the weather?",
      "titleFa": "هوا چطور است؟",
      "explanation": "برای پرسیدن هوا می‌گوییم «Какая погода?». صفات حالت هوا معمولاً به‌صورت قید می‌آیند: холодно، тепло، жарко.",
      "examples": [
        {
          "ru": "Какая погода?",
          "fa": "هوا چطور است؟"
        },
        {
          "ru": "Сегодня тепло.",
          "fa": "امروز گرم است."
        },
        {
          "ru": "Идёт дождь.",
          "fa": "باران می‌بارد."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Какая погода?",
          "fa": "هوا چطور است؟"
        },
        {
          "speaker": "Б",
          "ru": "Сегодня холодно.",
          "fa": "امروز سرد است."
        },
        {
          "speaker": "А",
          "ru": "Есть снег?",
          "fa": "برف می‌بارد؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, и ветер.",
          "fa": "بله، و باد."
        }
      ]
    }
  },
  {
    "id": "a1-u4-l13",
    "title": "Body Parts",
    "titleFa": "اعضای بدن",
    "level": "A1",
    "unit": "u4-self",
    "vocabulary": [
      {
        "id": "l13v1",
        "ru": "голова",
        "fa": "سر",
        "ipa": "[ɡəlɐˈva]",
        "category": "body"
      },
      {
        "id": "l13v2",
        "ru": "рука",
        "fa": "دست",
        "ipa": "[rʊˈka]",
        "category": "body"
      },
      {
        "id": "l13v3",
        "ru": "нога",
        "fa": "پا",
        "ipa": "[nɐˈɡa]",
        "category": "body"
      },
      {
        "id": "l13v4",
        "ru": "глаз",
        "fa": "چشم",
        "ipa": "[ɡlas]",
        "category": "body"
      },
      {
        "id": "l13v5",
        "ru": "ухо",
        "fa": "گوش",
        "ipa": "[ˈuxə]",
        "category": "body"
      },
      {
        "id": "l13v6",
        "ru": "нос",
        "fa": "بینی",
        "ipa": "[nos]",
        "category": "body"
      },
      {
        "id": "l13v7",
        "ru": "рот",
        "fa": "دهان",
        "ipa": "[rot]",
        "category": "body"
      },
      {
        "id": "l13v8",
        "ru": "сердце",
        "fa": "قلب",
        "ipa": "[ˈsʲɛrtsə]",
        "category": "body"
      }
    ],
    "grammar": {
      "title": "I have — у меня есть",
      "titleFa": "من دارم — у меня есть",
      "explanation": "برای بیان داشتن از ساختار «У меня есть...» استفاده می‌شود که تحت‌اللفظی یعنی «نزد من هست».",
      "examples": [
        {
          "ru": "У меня есть глаз.",
          "fa": "من چشم دارم."
        },
        {
          "ru": "У тебя есть рука.",
          "fa": "تو دست داری."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Что болит?",
          "fa": "چه دردی داری؟"
        },
        {
          "speaker": "Б",
          "ru": "Болит голова.",
          "fa": "سرم درد می‌کند."
        },
        {
          "speaker": "А",
          "ru": "А рука?",
          "fa": "و دستت؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, только голова.",
          "fa": "نه، فقط سر."
        }
      ]
    }
  },
  {
    "id": "a1-u4-l14",
    "title": "Clothing",
    "titleFa": "پوشاک",
    "level": "A1",
    "unit": "u4-self",
    "vocabulary": [
      {
        "id": "l14v1",
        "ru": "одежда",
        "fa": "لباس",
        "ipa": "[ɐˈdʲeʐdə]",
        "category": "clothing"
      },
      {
        "id": "l14v2",
        "ru": "рубашка",
        "fa": "پیراهن",
        "ipa": "[rʊˈbaʂkə]",
        "category": "clothing"
      },
      {
        "id": "l14v3",
        "ru": "брюки",
        "fa": "شلوار",
        "ipa": "[ˈbrʲukʲɪ]",
        "category": "clothing"
      },
      {
        "id": "l14v4",
        "ru": "платье",
        "fa": "پیراهن زنانه",
        "ipa": "[ˈplatʲjə]",
        "category": "clothing"
      },
      {
        "id": "l14v5",
        "ru": "обувь",
        "fa": "کفش",
        "ipa": "[ˈobʊfʲ]",
        "category": "clothing"
      },
      {
        "id": "l14v6",
        "ru": "куртка",
        "fa": "کاپشن",
        "ipa": "[ˈkurtkə]",
        "category": "clothing"
      },
      {
        "id": "l14v7",
        "ru": "шапка",
        "fa": "کلاه",
        "ipa": "[ˈʂapkə]",
        "category": "clothing"
      },
      {
        "id": "l14v8",
        "ru": "надеть",
        "fa": "پوشیدن",
        "ipa": "[nɐˈdʲetʲ]",
        "category": "verbs"
      }
    ],
    "grammar": {
      "title": "I am wearing — я ношу",
      "titleFa": "می‌پوشم — я ношу",
      "explanation": "فعل «носить» (پوشیدن) برای لباس استفاده می‌شود. اسم بعد از آن در حالت مفعولی می‌آید.",
      "examples": [
        {
          "ru": "Я ношу рубашку.",
          "fa": "پیراهن می‌پوشم."
        },
        {
          "ru": "Он носит куртку.",
          "fa": "او کاپشن می‌پوشد."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Что ты носишь?",
          "fa": "چه می‌پوشی؟"
        },
        {
          "speaker": "Б",
          "ru": "Рубашку и брюки.",
          "fa": "پیراهن و شلوار."
        },
        {
          "speaker": "А",
          "ru": "Холодно!",
          "fa": "سرد است!"
        },
        {
          "speaker": "Б",
          "ru": "Да, нужна куртка.",
          "fa": "بله، کاپشن لازم است."
        }
      ]
    }
  },
  {
    "id": "a1-u4-l15",
    "title": "Feelings",
    "titleFa": "احساسات",
    "level": "A1",
    "unit": "u4-self",
    "vocabulary": [
      {
        "id": "l15v1",
        "ru": "хорошо",
        "fa": "خوب",
        "ipa": "[xərɐˈʂo]",
        "category": "feelings"
      },
      {
        "id": "l15v2",
        "ru": "плохо",
        "fa": "بد",
        "ipa": "[ˈploxə]",
        "category": "feelings"
      },
      {
        "id": "l15v3",
        "ru": "радостно",
        "fa": "شاد",
        "ipa": "[ˈradəsnə]",
        "category": "feelings"
      },
      {
        "id": "l15v4",
        "ru": "грустно",
        "fa": "غمگین",
        "ipa": "[ˈɡrusnə]",
        "category": "feelings"
      },
      {
        "id": "l15v5",
        "ru": "устал",
        "fa": "خسته",
        "ipa": "[ʊˈstal]",
        "category": "feelings"
      },
      {
        "id": "l15v6",
        "ru": "голоден",
        "fa": "گرسنه",
        "ipa": "[ˈɡolədʲɪn]",
        "category": "feelings"
      },
      {
        "id": "l15v7",
        "ru": "счастлив",
        "fa": "خوشحال",
        "ipa": "[ɕːɪˈslʲif]",
        "category": "feelings"
      },
      {
        "id": "l15v8",
        "ru": "злой",
        "fa": "عصبانی",
        "ipa": "[zloj]",
        "category": "feelings"
      }
    ],
    "grammar": {
      "title": "How do you feel?",
      "titleFa": "چه حالی داری؟",
      "explanation": "برای پرسیدن حالت می‌گوییم «Как ты?» یا «Как дела?». پاسخ با قید یا صفت کوتاه: хорошо، плохо، я устал.",
      "examples": [
        {
          "ru": "Как ты?",
          "fa": "حالت چطور است؟"
        },
        {
          "ru": "Я устал.",
          "fa": "خسته‌ام."
        },
        {
          "ru": "Мне грустно.",
          "fa": "غمگینم."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Как ты?",
          "fa": "حالت چطور است؟"
        },
        {
          "speaker": "Б",
          "ru": "Я устал.",
          "fa": "خسته‌ام."
        },
        {
          "speaker": "А",
          "ru": "Ты голоден?",
          "fa": "گرسنه‌ای؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, очень.",
          "fa": "بله، خیلی."
        }
      ]
    }
  },
  {
    "id": "a1-u4-l16",
    "title": "Common Verbs",
    "titleFa": "افعال پرکاربرد",
    "level": "A1",
    "unit": "u4-verbs",
    "vocabulary": [
      {
        "id": "l16v1",
        "ru": "быть",
        "fa": "بودن",
        "ipa": "[bɨtʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v2",
        "ru": "иметь",
        "fa": "داشتن",
        "ipa": "[ʲɪˈmʲetʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v3",
        "ru": "делать",
        "fa": "انجام دادن",
        "ipa": "[ˈdʲelətʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v4",
        "ru": "говорить",
        "fa": "گفتن",
        "ipa": "[ɡəvɐˈrʲitʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v5",
        "ru": "читать",
        "fa": "خواندن",
        "ipa": "[tʃɪˈtatʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v6",
        "ru": "писать",
        "fa": "نوشتن",
        "ipa": "[pʲɪˈsatʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v7",
        "ru": "знать",
        "fa": "دانستن",
        "ipa": "[znatʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v8",
        "ru": "понимать",
        "fa": "فهمیدن",
        "ipa": "[pənʲɪˈmatʲ]",
        "category": "verbs"
      }
    ],
    "grammar": {
      "title": "I can — я могу",
      "titleFa": "می‌توانم — я могу",
      "explanation": "فعل «мочь» (توانستن) با مصدر کامل می‌آید: я могу читать (می‌توانم بخوانم). صرف: я могу، ты можешь، он может.",
      "examples": [
        {
          "ru": "Я могу читать.",
          "fa": "می‌توانم بخوانم."
        },
        {
          "ru": "Ты можешь говорить?",
          "fa": "می‌توانی حرف بزنی؟"
        },
        {
          "ru": "Я понимаю.",
          "fa": "می‌فهمم."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Ты понимаешь?",
          "fa": "می‌فهمی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, я понимаю.",
          "fa": "بله، می‌فهمم."
        },
        {
          "speaker": "А",
          "ru": "Ты можешь читать?",
          "fa": "می‌توانی بخوانی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, немного.",
          "fa": "بله، کمی."
        }
      ]
    }
  }
];

const built: Lesson[] = seedList.map((s) => buildLesson(s));

export const allLessons: Lesson[] = [lesson1, ...built];

export const lessons: Record<string, Lesson> = Object.fromEntries(
  allLessons.map((l) => [l.id, l])
);

export const lessonMeta = allLessons.map((l, i) => ({
  id: l.id, titleFa: l.titleFa, title: l.title, level: l.level, available: true, num: i + 1,
}));
