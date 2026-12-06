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
      },
      {
        "id": "l2v9",
        "ru": "возраст",
        "fa": "سن",
        "ipa": "[ˈvozrəst]",
        "category": "introductions"
      },
      {
        "id": "l2v10",
        "ru": "адрес",
        "fa": "آدرس",
        "ipa": "[ˈadrʲɪs]",
        "category": "introductions"
      },
      {
        "id": "l2v11",
        "ru": "телефон",
        "fa": "تلفن",
        "ipa": "[tʲɪlʲɪˈfon]",
        "category": "introductions"
      },
      {
        "id": "l2v12",
        "ru": "звать",
        "fa": "صدا زدن",
        "ipa": "[zvatʲ]",
        "category": "verbs"
      }
    ],
    "grammar": {
      "title": "Where are you from?",
      "titleFa": "اهل کجا هستید؟",
      "explanation": "برای گفتن اهل کجا بودن از ساختار «Я из + نام کشور/شهر» استفاده می‌کنیم. حرف «из» یعنی «از» و اسم بعدش در حالت مفعولی (genitive) می‌آید.",
      "examples": [
        {
          "ru": "Я из Ирана.",
          "fa": "من اهل ایران هستم."
        },
        {
          "ru": "Я из Москвы.",
          "fa": "من اهل مسکو هستم."
        },
        {
          "ru": "Откуда вы?",
          "fa": "اهل کجا هستید؟"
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
          "ru": "Очень приятно! Я из России.",
          "fa": "خیلی خوشحالم! من اهل روسیه هستم."
        },
        {
          "speaker": "Амир",
          "ru": "Кто вы по профессии?",
          "fa": "شغل شما چیست؟"
        },
        {
          "speaker": "Мария",
          "ru": "Я студентка. А вы?",
          "fa": "من دانشجو هستم. شما؟"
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
      },
      {
        "id": "l3v9",
        "ru": "девять",
        "fa": "نه",
        "ipa": "[ˈdʲevʲɪtʲ]",
        "category": "numbers"
      },
      {
        "id": "l3v10",
        "ru": "десять",
        "fa": "ده",
        "ipa": "[ˈdʲesʲɪtʲ]",
        "category": "numbers"
      },
      {
        "id": "l3v11",
        "ru": "ноль",
        "fa": "صفر",
        "ipa": "[nolʲ]",
        "category": "numbers"
      },
      {
        "id": "l3v12",
        "ru": "сто",
        "fa": "صد",
        "ipa": "[sto]",
        "category": "numbers"
      }
    ],
    "grammar": {
      "title": "Numbers 1-10",
      "titleFa": "اعداد ۱ تا ۱۰",
      "explanation": "بعد از «один» اسم مفرد، بعد از «два-четыре» اسم جمع مفعولی، و بعد از «пять» به بالا اسم جمع مفعولی می‌آید.",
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
        },
        {
          "speaker": "А",
          "ru": "Сколько тебе лет?",
          "fa": "چند سالت است؟"
        },
        {
          "speaker": "Б",
          "ru": "Мне двадцать лет.",
          "fa": "بیست سال دارم."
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
        "fa": "پسر",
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
      },
      {
        "id": "l4v9",
        "ru": "бабушка",
        "fa": "مادربزرگ",
        "ipa": "[ˈbabʊʂkə]",
        "category": "family"
      },
      {
        "id": "l4v10",
        "ru": "дедушка",
        "fa": "پدربزرگ",
        "ipa": "[ˈdʲedʊʂkə]",
        "category": "family"
      },
      {
        "id": "l4v11",
        "ru": "муж",
        "fa": "شوهر",
        "ipa": "[muʂ]",
        "category": "family"
      },
      {
        "id": "l4v12",
        "ru": "жена",
        "fa": "همسر (زن)",
        "ipa": "[ʐɨˈna]",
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
        },
        {
          "speaker": "А",
          "ru": "А это твоя мама?",
          "fa": "و این مادرت است؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, это моя мама.",
          "fa": "بله، این مادر من است."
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
        "ru": "серый",
        "fa": "خاکستری",
        "ipa": "[ˈsʲerɨj]",
        "category": "colors"
      },
      {
        "id": "l5v8",
        "ru": "коричневый",
        "fa": "قهوه‌ای",
        "ipa": "[kɐˈrʲitʃnʲɪvɨj]",
        "category": "colors"
      },
      {
        "id": "l5v9",
        "ru": "оранжевый",
        "fa": "نارنجی",
        "ipa": "[ɐˈranʐɨvɨj]",
        "category": "colors"
      },
      {
        "id": "l5v10",
        "ru": "розовый",
        "fa": "صورتی",
        "ipa": "[ˈrozəvɨj]",
        "category": "colors"
      },
      {
        "id": "l5v11",
        "ru": "цвет",
        "fa": "رنگ",
        "ipa": "[tsvʲet]",
        "category": "colors"
      },
      {
        "id": "l5v12",
        "ru": "какой",
        "fa": "کدام",
        "ipa": "[kɐˈkoj]",
        "category": "question"
      }
    ],
    "grammar": {
      "title": "Asking about color",
      "titleFa": "پرسیدن دربارهٔ رنگ",
      "explanation": "برای پرسیدن رنگ چیزی می‌گوییم «Какой цвет?». صفت رنگ با جنسیت اسم هماهنگ می‌شود: красный дом (خانهٔ قرمز)، красная машина (ماشین قرمز).",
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
          "ru": "Зелёная трава.",
          "fa": "علف سبز."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Какого цвета твоя машина?",
          "fa": "ماشینت چه رنگی است؟"
        },
        {
          "speaker": "Б",
          "ru": "Красная.",
          "fa": "قرمز."
        },
        {
          "speaker": "А",
          "ru": "А это что?",
          "fa": "و این چیست؟"
        },
        {
          "speaker": "Б",
          "ru": "Синий дом.",
          "fa": "خانهٔ آبی."
        },
        {
          "speaker": "А",
          "ru": "Тебе нравится?",
          "fa": "دوستش داری؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, мне нравится.",
          "fa": "بله، دوستش دارم."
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
      },
      {
        "id": "l6v9",
        "ru": "сыр",
        "fa": "پنیر",
        "ipa": "[sɨr]",
        "category": "food"
      },
      {
        "id": "l6v10",
        "ru": "суп",
        "fa": "سوپ",
        "ipa": "[sup]",
        "category": "food"
      },
      {
        "id": "l6v11",
        "ru": "сахар",
        "fa": "شکر",
        "ipa": "[ˈsaxər]",
        "category": "food"
      },
      {
        "id": "l6v12",
        "ru": "есть",
        "fa": "خوردن",
        "ipa": "[jestʲ]",
        "category": "verbs"
      }
    ],
    "grammar": {
      "title": "I want — я хочу",
      "titleFa": "می‌خواهم — я хочу",
      "explanation": "فعل «хотеть» بی‌قاعده است: я хочу، ты хочешь، он хочет. اسم بعد از آن در حالت مفعولی می‌آید.",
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
        },
        {
          "speaker": "А",
          "ru": "Ты голоден?",
          "fa": "گرسنه‌ای؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, очень голоден.",
          "fa": "بله، خیلی گرسنه."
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
      },
      {
        "id": "l7v9",
        "ru": "сегодня",
        "fa": "امروز",
        "ipa": "[sʲɪˈvodʲnʲə]",
        "category": "days"
      },
      {
        "id": "l7v10",
        "ru": "завтра",
        "fa": "فردا",
        "ipa": "[ˈzaftrə]",
        "category": "days"
      },
      {
        "id": "l7v11",
        "ru": "вчера",
        "fa": "دیروز",
        "ipa": "[ftʃɪˈra]",
        "category": "days"
      },
      {
        "id": "l7v12",
        "ru": "день",
        "fa": "روز",
        "ipa": "[dʲenʲ]",
        "category": "days"
      }
    ],
    "grammar": {
      "title": "What day is it?",
      "titleFa": "چه روزی است؟",
      "explanation": "برای پرسیدن روز می‌گوییم «Какой сегодня день?». روزها با حرف اضافهٔ «в» می‌آیند: в понедельник (دوشنبه).",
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
        },
        {
          "speaker": "А",
          "ru": "А завтра?",
          "fa": "و فردا؟"
        },
        {
          "speaker": "Б",
          "ru": "Завтра воскресенье.",
          "fa": "فردا یکشنبه است."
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
      },
      {
        "id": "l8v9",
        "ru": "утром",
        "fa": "صبح‌ها",
        "ipa": "[ˈutrəm]",
        "category": "time"
      },
      {
        "id": "l8v10",
        "ru": "вечером",
        "fa": "عصرها",
        "ipa": "[ˈvʲetʃɪrəm]",
        "category": "time"
      },
      {
        "id": "l8v11",
        "ru": "поздно",
        "fa": "دیر",
        "ipa": "[ˈpozdnə]",
        "category": "time"
      },
      {
        "id": "l8v12",
        "ru": "рано",
        "fa": "زود",
        "ipa": "[ˈranə]",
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
        },
        {
          "speaker": "А",
          "ru": "Ты рано встаёшь?",
          "fa": "زود بیدار می‌شوی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, утром в семь.",
          "fa": "بله، صبح ساعت هفت."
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
        "ipa": "[mɐɡɐˈzʲin]",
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
        "ipa": "[bɐlʲˈnʲitsə]",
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
      },
      {
        "id": "l9v9",
        "ru": "центр",
        "fa": "مرکز",
        "ipa": "[tsɛntr]",
        "category": "city"
      },
      {
        "id": "l9v10",
        "ru": "аптека",
        "fa": "داروخانه",
        "ipa": "[ɐpˈtʲekə]",
        "category": "city"
      },
      {
        "id": "l9v11",
        "ru": "банк",
        "fa": "بانک",
        "ipa": "[bank]",
        "category": "city"
      },
      {
        "id": "l9v12",
        "ru": "рядом",
        "fa": "نزدیک",
        "ipa": "[ˈrʲadəm]",
        "category": "city"
      }
    ],
    "grammar": {
      "title": "Where is it? — Где?",
      "titleFa": "کجاست؟ — Где",
      "explanation": "برای پرسیدن مکان می‌گوییم «Где...?». جواب: «Магазин в центре» (فروشگاه در مرکز است). حرف اضافهٔ «в» برای مکان استفاده می‌شود.",
      "examples": [
        {
          "ru": "Где магазин?",
          "fa": "فروشگاه کجاست؟"
        },
        {
          "ru": "Магазин в центре.",
          "fa": "فروشگاه در مرکز است."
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
          "ru": "Извините, где парк?",
          "fa": "ببخشید، پارک کجاست؟"
        },
        {
          "speaker": "Б",
          "ru": "Парк в центре города.",
          "fa": "پارک در مرکز شهر است."
        },
        {
          "speaker": "А",
          "ru": "Это далеко?",
          "fa": "دور است؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, рядом. Пять минут.",
          "fa": "نه، نزدیک است. پنج دقیقه."
        },
        {
          "speaker": "А",
          "ru": "А где аптека?",
          "fa": "و داروخانه کجاست؟"
        },
        {
          "speaker": "Б",
          "ru": "Аптека за углом.",
          "fa": "داروخانه سر نبش است."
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
      },
      {
        "id": "l10v9",
        "ru": "цена",
        "fa": "قیمت",
        "ipa": "[tsɨˈna]",
        "category": "shopping"
      },
      {
        "id": "l10v10",
        "ru": "деньги",
        "fa": "پول",
        "ipa": "[ˈdʲenʲɡʲɪ]",
        "category": "shopping"
      },
      {
        "id": "l10v11",
        "ru": "карта",
        "fa": "کارت",
        "ipa": "[ˈkartə]",
        "category": "shopping"
      },
      {
        "id": "l10v12",
        "ru": "касса",
        "fa": "صندوق",
        "ipa": "[ˈkasːə]",
        "category": "shopping"
      }
    ],
    "grammar": {
      "title": "How much? — Сколько",
      "titleFa": "چقدر؟ — Сколько",
      "explanation": "برای پرسیدن قیمت می‌گوییم «Сколько это стоит?». پاسخ با عدد و واحد پول: «Пять рублей».",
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
          "ru": "Это очень дорого!",
          "fa": "این خیلی گران است!"
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Сколько стоит эта книга?",
          "fa": "قیمت این کتاب چقدر است؟"
        },
        {
          "speaker": "Б",
          "ru": "Сто рублей.",
          "fa": "صد روبل."
        },
        {
          "speaker": "А",
          "ru": "Это дорого.",
          "fa": "این گران است."
        },
        {
          "speaker": "Б",
          "ru": "Есть дешевле.",
          "fa": "ارزان‌تر هم داریم."
        },
        {
          "speaker": "А",
          "ru": "Хорошо, я беру.",
          "fa": "باشه، برمی‌دارم."
        },
        {
          "speaker": "Б",
          "ru": "Платите в кассе.",
          "fa": "در صندوق پرداخت کنید."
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
        "ipa": "[ɐˈftobʊs]",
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
        "ru": "самолёт",
        "fa": "هواپیما",
        "ipa": "[səmɐˈlʲɵt]",
        "category": "transport"
      },
      {
        "id": "l11v9",
        "ru": "ехать",
        "fa": "رفتن (با وسیله)",
        "ipa": "[ˈjexətʲ]",
        "category": "verbs"
      },
      {
        "id": "l11v10",
        "ru": "станция",
        "fa": "ایستگاه (قطار)",
        "ipa": "[ˈstantsɨjə]",
        "category": "transport"
      },
      {
        "id": "l11v11",
        "ru": "водитель",
        "fa": "راننده",
        "ipa": "[vɐˈdʲitʲɪlʲ]",
        "category": "transport"
      },
      {
        "id": "l11v12",
        "ru": "быстро",
        "fa": "سریع",
        "ipa": "[ˈbɨstrə]",
        "category": "adverbs"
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
          "ru": "Как доехать до центра?",
          "fa": "چطور به مرکز بروم؟"
        },
        {
          "speaker": "Б",
          "ru": "На метро, это быстро.",
          "fa": "با مترو، سریع است."
        },
        {
          "speaker": "А",
          "ru": "Где станция метро?",
          "fa": "ایستگاه مترو کجاست؟"
        },
        {
          "speaker": "Б",
          "ru": "Вон там, рядом.",
          "fa": "آن‌جا، نزدیک."
        },
        {
          "speaker": "А",
          "ru": "Сколько стоит билет?",
          "fa": "بلیط چقدر است؟"
        },
        {
          "speaker": "Б",
          "ru": "Пятьдесят рублей.",
          "fa": "پنجاه روبل."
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
      },
      {
        "id": "l12v9",
        "ru": "небо",
        "fa": "آسمان",
        "ipa": "[ˈnʲebə]",
        "category": "weather"
      },
      {
        "id": "l12v10",
        "ru": "облако",
        "fa": "ابر",
        "ipa": "[ˈobləkə]",
        "category": "weather"
      },
      {
        "id": "l12v11",
        "ru": "зима",
        "fa": "زمستان",
        "ipa": "[zʲɪˈma]",
        "category": "seasons"
      },
      {
        "id": "l12v12",
        "ru": "лето",
        "fa": "تابستان",
        "ipa": "[ˈlʲetə]",
        "category": "seasons"
      }
    ],
    "grammar": {
      "title": "What is the weather?",
      "titleFa": "هوا چطور است؟",
      "explanation": "برای پرسیدن هوا می‌گوییم «Какая погода?». حالت هوا معمولاً به‌صورت قید می‌آید: холодно، тепло، жарко.",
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
          "ru": "Какая сегодня погода?",
          "fa": "امروز هوا چطور است؟"
        },
        {
          "speaker": "Б",
          "ru": "Сегодня холодно.",
          "fa": "امروز سرد است."
        },
        {
          "speaker": "А",
          "ru": "Идёт снег?",
          "fa": "برف می‌بارد؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, и сильный ветер.",
          "fa": "بله، و باد شدید."
        },
        {
          "speaker": "А",
          "ru": "А завтра?",
          "fa": "و فردا؟"
        },
        {
          "speaker": "Б",
          "ru": "Завтра будет тепло.",
          "fa": "فردا گرم می‌شود."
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
        "ipa": "[ˈsʲertsə]",
        "category": "body"
      },
      {
        "id": "l13v9",
        "ru": "спина",
        "fa": "کمر",
        "ipa": "[spʲɪˈna]",
        "category": "body"
      },
      {
        "id": "l13v10",
        "ru": "палец",
        "fa": "انگشت",
        "ipa": "[ˈpalʲɪts]",
        "category": "body"
      },
      {
        "id": "l13v11",
        "ru": "волосы",
        "fa": "مو",
        "ipa": "[ˈvoləsɨ]",
        "category": "body"
      },
      {
        "id": "l13v12",
        "ru": "болеть",
        "fa": "درد داشتن",
        "ipa": "[bɐˈlʲetʲ]",
        "category": "body"
      }
    ],
    "grammar": {
      "title": "I have — у меня есть",
      "titleFa": "من دارم — у меня есть",
      "explanation": "برای بیان داشتن از ساختار «У меня есть...» استفاده می‌شود که تحت‌اللفظی یعنی «نزد من هست».",
      "examples": [
        {
          "ru": "У меня болит голова.",
          "fa": "سرم درد می‌کند."
        },
        {
          "ru": "У тебя красивые глаза.",
          "fa": "چشم‌های زیبایی داری."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Что у тебя болит?",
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
        },
        {
          "speaker": "А",
          "ru": "Тебе нужен врач.",
          "fa": "به پزشک نیاز داری."
        },
        {
          "speaker": "Б",
          "ru": "Да, я знаю.",
          "fa": "بله، می‌دانم."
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
        "ru": "носить",
        "fa": "پوشیدن",
        "ipa": "[nɐˈsʲitʲ]",
        "category": "verbs"
      },
      {
        "id": "l14v9",
        "ru": "костюм",
        "fa": "کت‌وشلوار",
        "ipa": "[kɐˈsʲtʲum]",
        "category": "clothing"
      },
      {
        "id": "l14v10",
        "ru": "юбка",
        "fa": "دامن",
        "ipa": "[ˈjupkə]",
        "category": "clothing"
      },
      {
        "id": "l14v11",
        "ru": "носки",
        "fa": "جوراب",
        "ipa": "[nɐˈskʲi]",
        "category": "clothing"
      },
      {
        "id": "l14v12",
        "ru": "размер",
        "fa": "اندازه",
        "ipa": "[rɐzˈmʲer]",
        "category": "clothing"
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
          "ru": "Сейчас холодно!",
          "fa": "الان سرد است!"
        },
        {
          "speaker": "Б",
          "ru": "Да, нужна куртка.",
          "fa": "بله، کاپشن لازم است."
        },
        {
          "speaker": "А",
          "ru": "Какой размер?",
          "fa": "چه اندازه‌ای؟"
        },
        {
          "speaker": "Б",
          "ru": "Средний размер.",
          "fa": "اندازهٔ متوسط."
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
      },
      {
        "id": "l15v9",
        "ru": "страшно",
        "fa": "ترسناک",
        "ipa": "[ˈstraʂnə]",
        "category": "feelings"
      },
      {
        "id": "l15v10",
        "ru": "скучно",
        "fa": "خسته‌کننده",
        "ipa": "[ˈskuʂnə]",
        "category": "feelings"
      },
      {
        "id": "l15v11",
        "ru": "болеть",
        "fa": "درد داشتن",
        "ipa": "[bɐˈlʲetʲ]",
        "category": "feelings"
      },
      {
        "id": "l15v12",
        "ru": "спокойно",
        "fa": "آرام",
        "ipa": "[spɐˈkojnə]",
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
          "ru": "Как ты сегодня?",
          "fa": "امروز حالت چطور است؟"
        },
        {
          "speaker": "Б",
          "ru": "Я устал, но счастлив.",
          "fa": "خسته‌ام، ولی خوشحالم."
        },
        {
          "speaker": "А",
          "ru": "Ты голоден?",
          "fa": "گرسنه‌ای؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, очень голоден.",
          "fa": "بله، خیلی گرسنه."
        },
        {
          "speaker": "А",
          "ru": "Тебе скучно?",
          "fa": "حوصله‌ات سر رفته؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, мне интересно.",
          "fa": "نه، برایم جالب است."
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
      },
      {
        "id": "l16v9",
        "ru": "хотеть",
        "fa": "خواستن",
        "ipa": "[xɐˈtʲetʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v10",
        "ru": "видеть",
        "fa": "دیدن",
        "ipa": "[ˈvʲidʲɪtʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v11",
        "ru": "слушать",
        "fa": "گوش دادن",
        "ipa": "[ˈsluʂətʲ]",
        "category": "verbs"
      },
      {
        "id": "l16v12",
        "ru": "жить",
        "fa": "زندگی کردن",
        "ipa": "[ʐɨtʲ]",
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
          "ru": "Ты понимаешь по-русски?",
          "fa": "روس می‌فهمی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, немного понимаю.",
          "fa": "بله، کمی می‌فهمم."
        },
        {
          "speaker": "А",
          "ru": "Ты можешь читать?",
          "fa": "می‌توانی بخوانی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, я учусь.",
          "fa": "بله، یاد می‌گیرم."
        },
        {
          "speaker": "А",
          "ru": "Ты хочешь говорить?",
          "fa": "می‌خواهی حرف بزنی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, давай!",
          "fa": "بله، بیا!"
        }
      ]
    }
  },
  {
    "id": "a2-u1-l1",
    "title": "Accusative Case",
    "titleFa": "حالت مفعولی (винительный)",
    "level": "A2",
    "unit": "a2-cases",
    "vocabulary": [
      {
        "id": "a2l1v1",
        "ru": "книга",
        "fa": "کتاب",
        "ipa": "[ˈknʲiɡə]",
        "category": "objects"
      },
      {
        "id": "a2l1v2",
        "ru": "стол",
        "fa": "میز",
        "ipa": "[stol]",
        "category": "objects"
      },
      {
        "id": "a2l1v3",
        "ru": "окно",
        "fa": "پنجره",
        "ipa": "[ɐkˈno]",
        "category": "objects"
      },
      {
        "id": "a2l1v4",
        "ru": "вижу",
        "fa": "می‌بینم",
        "ipa": "[ˈvʲiʐʊ]",
        "category": "verbs"
      },
      {
        "id": "a2l1v5",
        "ru": "читаю",
        "fa": "می‌خوانم",
        "ipa": "[tʃɪˈtajʊ]",
        "category": "verbs"
      },
      {
        "id": "a2l1v6",
        "ru": "люблю",
        "fa": "دوست دارم",
        "ipa": "[lʲʊˈblʲu]",
        "category": "verbs"
      },
      {
        "id": "a2l1v7",
        "ru": "покупаю",
        "fa": "می‌خرم",
        "ipa": "[pəkʊˈpajʊ]",
        "category": "verbs"
      },
      {
        "id": "a2l1v8",
        "ru": "пишу",
        "fa": "می‌نویسم",
        "ipa": "[pʲɪˈʂu]",
        "category": "verbs"
      },
      {
        "id": "a2l1v9",
        "ru": "газета",
        "fa": "روزنامه",
        "ipa": "[ɡɐˈzʲetə]",
        "category": "objects"
      },
      {
        "id": "a2l1v10",
        "ru": "письмо",
        "fa": "نامه",
        "ipa": "[pʲɪsʲˈmo]",
        "category": "objects"
      },
      {
        "id": "a2l1v11",
        "ru": "машина",
        "fa": "ماشین",
        "ipa": "[mɐˈʂɨnə]",
        "category": "objects"
      },
      {
        "id": "a2l1v12",
        "ru": "дом",
        "fa": "خانه",
        "ipa": "[dom]",
        "category": "objects"
      },
      {
        "id": "a2l1v13",
        "ru": "фильм",
        "fa": "فیلم",
        "ipa": "[fʲilʲm]",
        "category": "objects"
      },
      {
        "id": "a2l1v14",
        "ru": "музыка",
        "fa": "موسیقی",
        "ipa": "[ˈmuzɨkə]",
        "category": "objects"
      },
      {
        "id": "a2l1v15",
        "ru": "эту",
        "fa": "این را",
        "ipa": "[ˈɛtʊ]",
        "category": "grammar"
      },
      {
        "id": "a2l1v16",
        "ru": "новый",
        "fa": "جدید",
        "ipa": "[ˈnovɨj]",
        "category": "adjectives"
      }
    ],
    "grammar": {
      "title": "Accusative case: object of verb",
      "titleFa": "حالت مفعولی: مفعول فعل",
      "explanation": "مفعول مستقیم (چیزی که فعل روی آن انجام می‌شود) در حالت مفعولی است. اسم مؤنث: -а→-у، -я→-ю. اسم مذکر بی‌جان و خنثی: بدون تغییر.",
      "table": [
        {
          "ru": "книга → книгу",
          "fa": "کتاب (مفعولی)"
        },
        {
          "ru": "газета → газету",
          "fa": "روزنامه (مفعولی)"
        },
        {
          "ru": "стол → стол",
          "fa": "میز (بدون تغییر)"
        },
        {
          "ru": "окно → окно",
          "fa": "پنجره (بدون تغییر)"
        }
      ],
      "examples": [
        {
          "ru": "Я читаю книгу.",
          "fa": "کتاب را می‌خوانم."
        },
        {
          "ru": "Он видит машину.",
          "fa": "او ماشین را می‌بیند."
        },
        {
          "ru": "Мы покупаем хлеб.",
          "fa": "نان می‌خریم."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Что ты читаешь?",
          "fa": "چه می‌خوانی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я читаю книгу.",
          "fa": "کتاب می‌خوانم."
        },
        {
          "speaker": "А",
          "ru": "А что ты пишешь?",
          "fa": "و چه می‌نویسی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я пишу письмо.",
          "fa": "نامه می‌نویسم."
        },
        {
          "speaker": "А",
          "ru": "Ты любишь музыку?",
          "fa": "موسیقی دوست داری؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, очень люблю.",
          "fa": "بله، خیلی دوست دارم."
        },
        {
          "speaker": "А",
          "ru": "Что ты видишь?",
          "fa": "چه می‌بینی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я вижу новый дом.",
          "fa": "خانهٔ جدیدی می‌بینم."
        }
      ]
    }
  },
  {
    "id": "a2-u1-l2",
    "title": "Genitive Case",
    "titleFa": "حالت ملکی (родительный)",
    "level": "A2",
    "unit": "a2-cases",
    "vocabulary": [
      {
        "id": "a2l2v1",
        "ru": "нет",
        "fa": "نیست",
        "ipa": "[nʲet]",
        "category": "grammar"
      },
      {
        "id": "a2l2v2",
        "ru": "много",
        "fa": "زیاد",
        "ipa": "[ˈmnoɡə]",
        "category": "grammar"
      },
      {
        "id": "a2l2v3",
        "ru": "мало",
        "fa": "کم",
        "ipa": "[ˈmalə]",
        "category": "grammar"
      },
      {
        "id": "a2l2v4",
        "ru": "книга",
        "fa": "کتاب",
        "ipa": "[ˈknʲiɡə]",
        "category": "objects"
      },
      {
        "id": "a2l2v5",
        "ru": "друг",
        "fa": "دوست",
        "ipa": "[druk]",
        "category": "people"
      },
      {
        "id": "a2l2v6",
        "ru": "молоко",
        "fa": "شیر",
        "ipa": "[məlɐˈko]",
        "category": "food"
      },
      {
        "id": "a2l2v7",
        "ru": "вода",
        "fa": "آب",
        "ipa": "[vɐˈda]",
        "category": "food"
      },
      {
        "id": "a2l2v8",
        "ru": "стол",
        "fa": "میز",
        "ipa": "[stol]",
        "category": "objects"
      },
      {
        "id": "a2l2v9",
        "ru": "чашка",
        "fa": "فنجان",
        "ipa": "[ˈtʃaʂkə]",
        "category": "objects"
      },
      {
        "id": "a2l2v10",
        "ru": "часть",
        "fa": "بخش",
        "ipa": "[tʃasʲtʲ]",
        "category": "grammar"
      },
      {
        "id": "a2l2v11",
        "ru": "центр",
        "fa": "مرکز",
        "ipa": "[tsɛntr]",
        "category": "city"
      },
      {
        "id": "a2l2v12",
        "ru": "сестра",
        "fa": "خواهر",
        "ipa": "[sʲɪˈstra]",
        "category": "family"
      },
      {
        "id": "a2l2v13",
        "ru": "брат",
        "fa": "برادر",
        "ipa": "[brat]",
        "category": "family"
      },
      {
        "id": "a2l2v14",
        "ru": "магазин",
        "fa": "فروشگاه",
        "ipa": "[mɐɡɐˈzʲin]",
        "category": "city"
      },
      {
        "id": "a2l2v15",
        "ru": "из",
        "fa": "از",
        "ipa": "[ɪz]",
        "category": "grammar"
      },
      {
        "id": "a2l2v16",
        "ru": "у",
        "fa": "نزدِ",
        "ipa": "[u]",
        "category": "grammar"
      }
    ],
    "grammar": {
      "title": "Genitive case: possession & negation",
      "titleFa": "حالت ملکی: مالکیت و نفی",
      "explanation": "حالت ملکی برای مالکیت، بعد از «нет» (نیست)، و بعد از اعداد «много/мало» استفاده می‌شود. مؤنث: -а→-ы، -я→-и. مذکر: +а/-я.",
      "table": [
        {
          "ru": "книга → книги",
          "fa": "کتاب (ملکی)"
        },
        {
          "ru": "друг → друга",
          "fa": "دوست (ملکی)"
        },
        {
          "ru": "молоко → молока",
          "fa": "شیر (ملکی)"
        },
        {
          "ru": "нет книги",
          "fa": "کتابی نیست"
        }
      ],
      "examples": [
        {
          "ru": "У меня нет книги.",
          "fa": "کتابی ندارم."
        },
        {
          "ru": "Много друзей.",
          "fa": "دوستان زیادی."
        },
        {
          "ru": "Чашка чая.",
          "fa": "یک فنجان چای."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "У тебя есть вода?",
          "fa": "آب داری؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, воды нет.",
          "fa": "نه، آبی نیست."
        },
        {
          "speaker": "А",
          "ru": "А молоко?",
          "fa": "و شیر؟"
        },
        {
          "speaker": "Б",
          "ru": "Есть немного.",
          "fa": "کمی هست."
        },
        {
          "speaker": "А",
          "ru": "Сколько у тебя друзей?",
          "fa": "چند دوست داری؟"
        },
        {
          "speaker": "Б",
          "ru": "Много друзей.",
          "fa": "دوستان زیادی."
        },
        {
          "speaker": "А",
          "ru": "Это чашка чая?",
          "fa": "این یک فنجان چای است؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, из Ирана.",
          "fa": "بله، از ایران."
        }
      ]
    }
  },
  {
    "id": "a2-u1-l3",
    "title": "Past Tense",
    "titleFa": "زمان گذشته",
    "level": "A2",
    "unit": "a2-verbs",
    "vocabulary": [
      {
        "id": "a2l3v1",
        "ru": "был",
        "fa": "بود (مذکر)",
        "ipa": "[bɨl]",
        "category": "verbs"
      },
      {
        "id": "a2l3v2",
        "ru": "была",
        "fa": "بود (مؤنث)",
        "ipa": "[bɨˈla]",
        "category": "verbs"
      },
      {
        "id": "a2l3v3",
        "ru": "было",
        "fa": "بود (خنثی)",
        "ipa": "[ˈbɨlə]",
        "category": "verbs"
      },
      {
        "id": "a2l3v4",
        "ru": "были",
        "fa": "بودند",
        "ipa": "[ˈbɨlʲɪ]",
        "category": "verbs"
      },
      {
        "id": "a2l3v5",
        "ru": "вчера",
        "fa": "دیروز",
        "ipa": "[ftʃɪˈra]",
        "category": "time"
      },
      {
        "id": "a2l3v6",
        "ru": "делал",
        "fa": "کرد (مذکر)",
        "ipa": "[ˈdʲeləl]",
        "category": "verbs"
      },
      {
        "id": "a2l3v7",
        "ru": "читал",
        "fa": "خواند",
        "ipa": "[tʃɪˈtal]",
        "category": "verbs"
      },
      {
        "id": "a2l3v8",
        "ru": "писал",
        "fa": "نوشت",
        "ipa": "[pʲɪˈsal]",
        "category": "verbs"
      },
      {
        "id": "a2l3v9",
        "ru": "работал",
        "fa": "کار کرد",
        "ipa": "[rɐˈbotəl]",
        "category": "verbs"
      },
      {
        "id": "a2l3v10",
        "ru": "говорил",
        "fa": "گفت",
        "ipa": "[ɡəvɐˈrʲil]",
        "category": "verbs"
      },
      {
        "id": "a2l3v11",
        "ru": "долго",
        "fa": "مدت طولانی",
        "ipa": "[ˈdolɡə]",
        "category": "adverbs"
      },
      {
        "id": "a2l3v12",
        "ru": "хорошо",
        "fa": "خوب",
        "ipa": "[xərɐˈʂo]",
        "category": "adverbs"
      },
      {
        "id": "a2l3v13",
        "ru": "потому что",
        "fa": "چون",
        "ipa": "[pətɐˈmu ʂto]",
        "category": "grammar"
      },
      {
        "id": "a2l3v14",
        "ru": "но",
        "fa": "اما",
        "ipa": "[no]",
        "category": "grammar"
      },
      {
        "id": "a2l3v15",
        "ru": "когда",
        "fa": "وقتی",
        "ipa": "[kɐɡˈda]",
        "category": "grammar"
      },
      {
        "id": "a2l3v16",
        "ru": "вчера вечером",
        "fa": "دیشب",
        "ipa": "[ftʃɪˈra ˈvʲetʃɪrəm]",
        "category": "time"
      }
    ],
    "grammar": {
      "title": "Past tense: gender agreement",
      "titleFa": "زمان گذشته: مطابقت جنسیت",
      "explanation": "زمان گذشته از ریشهٔ فعل + پایانهٔ جنسیت ساخته می‌شود: -л (مذکر)، -ла (مؤنث)، -ло (خنثی)، -ли (جمع).",
      "table": [
        {
          "ru": "он читал",
          "fa": "او خواند (مذکر)"
        },
        {
          "ru": "она читала",
          "fa": "او خواند (مؤنث)"
        },
        {
          "ru": "оно читало",
          "fa": "آن خواند (خنثی)"
        },
        {
          "ru": "они читали",
          "fa": "آن‌ها خواندند"
        }
      ],
      "examples": [
        {
          "ru": "Вчера я работал долго.",
          "fa": "دیروز مدت طولانی کار کردم."
        },
        {
          "ru": "Она хорошо говорила.",
          "fa": "او خوب صحبت کرد."
        },
        {
          "ru": "Мы были дома.",
          "fa": "ما خانه بودیم."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Что ты делал вчера?",
          "fa": "دیروز چه کار کردی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я работал долго.",
          "fa": "مدت طولانی کار کردم."
        },
        {
          "speaker": "А",
          "ru": "А вечером?",
          "fa": "و عصر؟"
        },
        {
          "speaker": "Б",
          "ru": "Читал книгу.",
          "fa": "کتاب خواندم."
        },
        {
          "speaker": "А",
          "ru": "Ты был дома?",
          "fa": "خانه بودی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, был дома.",
          "fa": "بله، خانه بودم."
        },
        {
          "speaker": "А",
          "ru": "А она?",
          "fa": "و او؟"
        },
        {
          "speaker": "Б",
          "ru": "Она работала, но устала.",
          "fa": "او کار کرد، اما خسته شد."
        }
      ]
    }
  },
  {
    "id": "a2-u1-l4",
    "title": "Verbs of Motion",
    "titleFa": "افعال حرکتی (идти/ехать)",
    "level": "A2",
    "unit": "a2-verbs",
    "vocabulary": [
      {
        "id": "a2l4v1",
        "ru": "идти",
        "fa": "رفتن (پیاده، یک‌بار)",
        "ipa": "[ʲɪˈtʲi]",
        "category": "motion"
      },
      {
        "id": "a2l4v2",
        "ru": "ходить",
        "fa": "رفتن (پیاده، عادت)",
        "ipa": "[xɐˈdʲitʲ]",
        "category": "motion"
      },
      {
        "id": "a2l4v3",
        "ru": "ехать",
        "fa": "رفتن (وسیله، یک‌بار)",
        "ipa": "[ˈjexətʲ]",
        "category": "motion"
      },
      {
        "id": "a2l4v4",
        "ru": "ездить",
        "fa": "رفتن (وسیله، عادت)",
        "ipa": "[ˈjezʲdʲɪtʲ]",
        "category": "motion"
      },
      {
        "id": "a2l4v5",
        "ru": "школа",
        "fa": "مدرسه",
        "ipa": "[ˈʂkolə]",
        "category": "city"
      },
      {
        "id": "a2l4v6",
        "ru": "работа",
        "fa": "کار",
        "ipa": "[rɐˈbotə]",
        "category": "work"
      },
      {
        "id": "a2l4v7",
        "ru": "домой",
        "fa": "به خانه",
        "ipa": "[dɐˈmoj]",
        "category": "motion"
      },
      {
        "id": "a2l4v8",
        "ru": "туда",
        "fa": "به آن‌جا",
        "ipa": "[tʊˈda]",
        "category": "motion"
      },
      {
        "id": "a2l4v9",
        "ru": "сюда",
        "fa": "به این‌جا",
        "ipa": "[sʲʊˈda]",
        "category": "motion"
      },
      {
        "id": "a2l4v10",
        "ru": "пешком",
        "fa": "پیاده",
        "ipa": "[pʲɪˈʂkom]",
        "category": "motion"
      },
      {
        "id": "a2l4v11",
        "ru": "метро",
        "fa": "مترو",
        "ipa": "[mʲɪˈtro]",
        "category": "transport"
      },
      {
        "id": "a2l4v12",
        "ru": "автобус",
        "fa": "اتوبوس",
        "ipa": "[ɐˈftobʊs]",
        "category": "transport"
      },
      {
        "id": "a2l4v13",
        "ru": "каждый день",
        "fa": "هر روز",
        "ipa": "[ˈkaʐdɨj dʲenʲ]",
        "category": "time"
      },
      {
        "id": "a2l4v14",
        "ru": "сейчас",
        "fa": "الان",
        "ipa": "[sʲɪjˈtʃas]",
        "category": "time"
      },
      {
        "id": "a2l4v15",
        "ru": "на",
        "fa": "با/روی",
        "ipa": "[na]",
        "category": "grammar"
      },
      {
        "id": "a2l4v16",
        "ru": "в",
        "fa": "در/به",
        "ipa": "[v]",
        "category": "grammar"
      }
    ],
    "grammar": {
      "title": "Unidirectional vs multidirectional motion",
      "titleFa": "حرکت یک‌جهته در برابر عادتی",
      "explanation": "идти/ехать برای یک حرکت مشخص در یک جهت است. ходить/ездить برای حرکت تکراری یا رفت‌وبرگشت. پیاده ↔ وسیله هم تفکیک دارد.",
      "table": [
        {
          "ru": "Я иду в школу.",
          "fa": "به مدرسه می‌روم (الان، پیاده)"
        },
        {
          "ru": "Я хожу в школу.",
          "fa": "به مدرسه می‌روم (هر روز)"
        },
        {
          "ru": "Я еду на работу.",
          "fa": "به سر کار می‌روم (الان، وسیله)"
        },
        {
          "ru": "Я езжу на метро.",
          "fa": "با مترو می‌روم (عادت)"
        }
      ],
      "examples": [
        {
          "ru": "Сейчас я иду домой.",
          "fa": "الان به خانه می‌روم."
        },
        {
          "ru": "Каждый день я езжу на работу.",
          "fa": "هر روز به سر کار می‌روم."
        },
        {
          "ru": "Он ходит пешком.",
          "fa": "او پیاده می‌رود."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Куда ты идёшь?",
          "fa": "کجا می‌روی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я иду в школу.",
          "fa": "به مدرسه می‌روم."
        },
        {
          "speaker": "А",
          "ru": "Ты ходишь пешком?",
          "fa": "پیاده می‌روی؟"
        },
        {
          "speaker": "Б",
          "ru": "Обычно да, но сегодня нет.",
          "fa": "معمولاً بله، ولی امروز نه."
        },
        {
          "speaker": "А",
          "ru": "Как ты едешь на работу?",
          "fa": "چطور به سر کار می‌روی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я езжу на метро.",
          "fa": "با مترو می‌روم."
        },
        {
          "speaker": "А",
          "ru": "Это быстро?",
          "fa": "سریع است؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, очень быстро.",
          "fa": "بله، خیلی سریع."
        }
      ]
    }
  },
  {
    "id": "a2-u2-l5",
    "title": "Modal Verbs",
    "titleFa": "افعال وجهی",
    "level": "A2",
    "unit": "a2-modal",
    "vocabulary": [
      {
        "id": "a2l5v1",
        "ru": "мочь",
        "fa": "توانستن",
        "ipa": "[motʃʲ]",
        "category": "modal"
      },
      {
        "id": "a2l5v2",
        "ru": "должен",
        "fa": "باید",
        "ipa": "[ˈdolʐɨn]",
        "category": "modal"
      },
      {
        "id": "a2l5v3",
        "ru": "нужно",
        "fa": "لازم است",
        "ipa": "[ˈnuʐnə]",
        "category": "modal"
      },
      {
        "id": "a2l5v4",
        "ru": "надо",
        "fa": "باید",
        "ipa": "[ˈnadə]",
        "category": "modal"
      },
      {
        "id": "a2l5v5",
        "ru": "можно",
        "fa": "می‌توان",
        "ipa": "[ˈmoʐnə]",
        "category": "modal"
      },
      {
        "id": "a2l5v6",
        "ru": "нельзя",
        "fa": "نمی‌توان",
        "ipa": "[nʲɪlʲˈzʲa]",
        "category": "modal"
      },
      {
        "id": "a2l5v7",
        "ru": "хотеть",
        "fa": "خواستن",
        "ipa": "[xɐˈtʲetʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l5v8",
        "ru": "уметь",
        "fa": "بلدن",
        "ipa": "[ʊˈmʲetʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l5v9",
        "ru": "помогать",
        "fa": "کمک کردن",
        "ipa": "[pəmɐˈɡatʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l5v10",
        "ru": "работать",
        "fa": "کار کردن",
        "ipa": "[rɐˈbotətʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l5v11",
        "ru": "говорить",
        "fa": "حرف زدن",
        "ipa": "[ɡəvɐˈrʲitʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l5v12",
        "ru": "курить",
        "fa": "سیگار کشیدن",
        "ipa": "[kʊˈrʲitʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l5v13",
        "ru": "здесь",
        "fa": "اینجا",
        "ipa": "[zdʲesʲ]",
        "category": "adverbs"
      },
      {
        "id": "a2l5v14",
        "ru": "сегодня",
        "fa": "امروز",
        "ipa": "[sʲɪˈvodʲnʲə]",
        "category": "time"
      },
      {
        "id": "a2l5v15",
        "ru": "немного",
        "fa": "کمی",
        "ipa": "[nʲɪˈmnoɡə]",
        "category": "adverbs"
      },
      {
        "id": "a2l5v16",
        "ru": "очень",
        "fa": "خیلی",
        "ipa": "[ˈotʃɪnʲ]",
        "category": "adverbs"
      }
    ],
    "grammar": {
      "title": "Modal verbs + infinitive",
      "titleFa": "افعال وجهی + مصدر",
      "explanation": "افعال وجهی با مصدر فعل اصلی می‌آیند. нужно/надо غیرشخصی‌اند.",
      "table": [
        {
          "ru": "я могу",
          "fa": "می‌توانم"
        },
        {
          "ru": "ты можешь",
          "fa": "می‌توانی"
        },
        {
          "ru": "он может",
          "fa": "او می‌تواند"
        },
        {
          "ru": "нужно + مصدر",
          "fa": "لازم است که"
        }
      ],
      "examples": [
        {
          "ru": "Я могу помочь.",
          "fa": "می‌توانم کمک کنم."
        },
        {
          "ru": "Мне нужно работать.",
          "fa": "باید کار کنم."
        },
        {
          "ru": "Здесь нельзя курить.",
          "fa": "اینجا سیگار ممنوع است."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Ты можешь помочь мне?",
          "fa": "می‌توانی کمکم کنی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, конечно могу.",
          "fa": "بله، البته می‌توانم."
        },
        {
          "speaker": "А",
          "ru": "Мне нужно работать сегодня.",
          "fa": "امروز باید کار کنم."
        },
        {
          "speaker": "Б",
          "ru": "Ты должен отдыхать тоже.",
          "fa": "باید استراحت هم بکنی."
        },
        {
          "speaker": "А",
          "ru": "Можно курить здесь?",
          "fa": "اینجا می‌شود سیگار کشید؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, нельзя.",
          "fa": "نه، نمی‌شود."
        },
        {
          "speaker": "А",
          "ru": "Ты умеешь говорить по-русски?",
          "fa": "می‌توانی روسی صحبت کنی؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, немного.",
          "fa": "بله، کمی."
        }
      ]
    }
  },
  {
    "id": "a2-u2-l6",
    "title": "Imperative",
    "titleFa": "وجه امری",
    "level": "A2",
    "unit": "a2-modal",
    "vocabulary": [
      {
        "id": "a2l6v1",
        "ru": "иди",
        "fa": "برو",
        "ipa": "[ʲɪˈdʲi]",
        "category": "imperative"
      },
      {
        "id": "a2l6v2",
        "ru": "идите",
        "fa": "بروید",
        "ipa": "[ʲɪˈdʲitʲɪ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v3",
        "ru": "дай",
        "fa": "بده",
        "ipa": "[daj]",
        "category": "imperative"
      },
      {
        "id": "a2l6v4",
        "ru": "дайте",
        "fa": "بدهید",
        "ipa": "[ˈdajtʲɪ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v5",
        "ru": "скажи",
        "fa": "بگو",
        "ipa": "[skɐˈʐɨ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v6",
        "ru": "скажите",
        "fa": "بگویید",
        "ipa": "[skɐˈʐɨtʲɪ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v7",
        "ru": "читайте",
        "fa": "بخوانید",
        "ipa": "[tʃɪˈtajtʲɪ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v8",
        "ru": "извините",
        "fa": "ببخشید",
        "ipa": "[ɪzvʲɪˈnʲitʲɪ]",
        "category": "politeness"
      },
      {
        "id": "a2l6v9",
        "ru": "подождите",
        "fa": "صبر کنید",
        "ipa": "[pədɐˈʐdʲitʲɪ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v10",
        "ru": "послушайте",
        "fa": "گوش کنید",
        "ipa": "[pɐˈsluʂəjtʲɪ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v11",
        "ru": "смотрите",
        "fa": "نگاه کنید",
        "ipa": "[smɐˈtrʲitʲɪ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v12",
        "ru": "помогите",
        "fa": "کمک کنید",
        "ipa": "[pəmɐˈɡʲitʲɪ]",
        "category": "imperative"
      },
      {
        "id": "a2l6v13",
        "ru": "пожалуйста",
        "fa": "لطفاً",
        "ipa": "[pɐˈʐalʊjtə]",
        "category": "politeness"
      },
      {
        "id": "a2l6v14",
        "ru": "быстро",
        "fa": "سریع",
        "ipa": "[ˈbɨstrə]",
        "category": "adverbs"
      },
      {
        "id": "a2l6v15",
        "ru": "медленно",
        "fa": "آهسته",
        "ipa": "[ˈmʲedlʲɪnːə]",
        "category": "adverbs"
      },
      {
        "id": "a2l6v16",
        "ru": "внимательно",
        "fa": "دقت‌کنان",
        "ipa": "[vnʲɪˈmatʲɪlʲnə]",
        "category": "adverbs"
      }
    ],
    "grammar": {
      "title": "Imperative",
      "titleFa": "وجه امری",
      "explanation": "وجه امری برای دستور یا درخواست. جمع/رسمی با +те.",
      "table": [
        {
          "ru": "читай / читайте",
          "fa": "بخوان / بخوانید"
        },
        {
          "ru": "пиши / пишите",
          "fa": "بنویس / بنویسید"
        },
        {
          "ru": "иди / идите",
          "fa": "برو / بروید"
        },
        {
          "ru": "дай / дайте",
          "fa": "بده / بدهید"
        }
      ],
      "examples": [
        {
          "ru": "Идите сюда, пожалуйста.",
          "fa": "لطفاً اینجا بیایید."
        },
        {
          "ru": "Подождите минуту.",
          "fa": "یک دقیقه صبر کنید."
        },
        {
          "ru": "Скажите, где метро?",
          "fa": "بگویید، مترو کجاست؟"
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Извините, подождите!",
          "fa": "ببخشید، صبر کنید!"
        },
        {
          "speaker": "Б",
          "ru": "Да, что случилось?",
          "fa": "بله، چه شده؟"
        },
        {
          "speaker": "А",
          "ru": "Скажите, где метро?",
          "fa": "بگویید، مترو کجاست؟"
        },
        {
          "speaker": "Б",
          "ru": "Идите прямо.",
          "fa": "مستقیم بروید."
        },
        {
          "speaker": "А",
          "ru": "Далеко?",
          "fa": "دور است؟"
        },
        {
          "speaker": "Б",
          "ru": "Нет, идите быстро.",
          "fa": "نه، سریع بروید."
        },
        {
          "speaker": "А",
          "ru": "Спасибо!",
          "fa": "متشکرم!"
        },
        {
          "speaker": "Б",
          "ru": "Пожалуйста, будьте осторожны.",
          "fa": "خواهش می‌کنم، مراقب باشید."
        }
      ]
    }
  },
  {
    "id": "a2-u2-l7",
    "title": "Prepositions",
    "titleFa": "حروف اضافه",
    "level": "A2",
    "unit": "a2-prepositions",
    "vocabulary": [
      {
        "id": "a2l7v1",
        "ru": "в",
        "fa": "در",
        "ipa": "[v]",
        "category": "prepositions"
      },
      {
        "id": "a2l7v2",
        "ru": "на",
        "fa": "روی",
        "ipa": "[na]",
        "category": "prepositions"
      },
      {
        "id": "a2l7v3",
        "ru": "с",
        "fa": "با",
        "ipa": "[s]",
        "category": "prepositions"
      },
      {
        "id": "a2l7v4",
        "ru": "к",
        "fa": "به‌سوی",
        "ipa": "[k]",
        "category": "prepositions"
      },
      {
        "id": "a2l7v5",
        "ru": "у",
        "fa": "نزد",
        "ipa": "[u]",
        "category": "prepositions"
      },
      {
        "id": "a2l7v6",
        "ru": "под",
        "fa": "زیر",
        "ipa": "[pot]",
        "category": "prepositions"
      },
      {
        "id": "a2l7v7",
        "ru": "над",
        "fa": "بالای",
        "ipa": "[nat]",
        "category": "prepositions"
      },
      {
        "id": "a2l7v8",
        "ru": "между",
        "fa": "بین",
        "ipa": "[ˈmʲeʐdʊ]",
        "category": "prepositions"
      },
      {
        "id": "a2l7v9",
        "ru": "стол",
        "fa": "میز",
        "ipa": "[stol]",
        "category": "objects"
      },
      {
        "id": "a2l7v10",
        "ru": "дом",
        "fa": "خانه",
        "ipa": "[dom]",
        "category": "city"
      },
      {
        "id": "a2l7v11",
        "ru": "работа",
        "fa": "کار",
        "ipa": "[rɐˈbotə]",
        "category": "work"
      },
      {
        "id": "a2l7v12",
        "ru": "врач",
        "fa": "پزشک",
        "ipa": "[vratʃ]",
        "category": "people"
      },
      {
        "id": "a2l7v13",
        "ru": "друг",
        "fa": "دوست",
        "ipa": "[druk]",
        "category": "people"
      },
      {
        "id": "a2l7v14",
        "ru": "книга",
        "fa": "کتاب",
        "ipa": "[ˈknʲiɡə]",
        "category": "objects"
      },
      {
        "id": "a2l7v15",
        "ru": "парк",
        "fa": "پارک",
        "ipa": "[park]",
        "category": "city"
      },
      {
        "id": "a2l7v16",
        "ru": "школа",
        "fa": "مدرسه",
        "ipa": "[ˈʂkolə]",
        "category": "city"
      }
    ],
    "grammar": {
      "title": "Prepositions + cases",
      "titleFa": "حروف اضافه + حالت‌ها",
      "explanation": "هر حرف اضافه حالت خاص می‌خواهد.",
      "table": [
        {
          "ru": "в доме",
          "fa": "در خانه"
        },
        {
          "ru": "на столе",
          "fa": "روی میز"
        },
        {
          "ru": "к врачу",
          "fa": "به‌سوی پزشک"
        },
        {
          "ru": "с другом",
          "fa": "با دوست"
        }
      ],
      "examples": [
        {
          "ru": "Книга на столе.",
          "fa": "کتاب روی میز است."
        },
        {
          "ru": "Я иду к врачу.",
          "fa": "به‌سوی پزشک می‌روم."
        },
        {
          "ru": "Я с другом.",
          "fa": "من با دوستم."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Где книга?",
          "fa": "کتاب کجاست؟"
        },
        {
          "speaker": "Б",
          "ru": "На столе.",
          "fa": "روی میز."
        },
        {
          "speaker": "А",
          "ru": "Куда ты идёшь?",
          "fa": "کجا می‌روی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я иду к врачу.",
          "fa": "به‌سوی پزشک می‌روم."
        },
        {
          "speaker": "А",
          "ru": "С кем?",
          "fa": "با چه کسی؟"
        },
        {
          "speaker": "Б",
          "ru": "С другом.",
          "fa": "با دوستم."
        },
        {
          "speaker": "А",
          "ru": "А парк рядом?",
          "fa": "پارک نزدیک است؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, в центре.",
          "fa": "بله، در مرکز."
        }
      ]
    }
  },
  {
    "id": "a2-u2-l8",
    "title": "Dative & Instrumental",
    "titleFa": "حالت داتیو و ابلیک",
    "level": "A2",
    "unit": "a2-cases",
    "vocabulary": [
      {
        "id": "a2l8v1",
        "ru": "мне",
        "fa": "به من",
        "ipa": "[mnʲe]",
        "category": "cases"
      },
      {
        "id": "a2l8v2",
        "ru": "тебе",
        "fa": "به تو",
        "ipa": "[tʲɪˈbʲe]",
        "category": "cases"
      },
      {
        "id": "a2l8v3",
        "ru": "ему",
        "fa": "به او",
        "ipa": "[jɪˈmu]",
        "category": "cases"
      },
      {
        "id": "a2l8v4",
        "ru": "ей",
        "fa": "به او (ژ)",
        "ipa": "[jej]",
        "category": "cases"
      },
      {
        "id": "a2l8v5",
        "ru": "нравиться",
        "fa": "دوست داشتن",
        "ipa": "[ˈnravʲɪtsə]",
        "category": "verbs"
      },
      {
        "id": "a2l8v6",
        "ru": "помогать",
        "fa": "کمک کردن",
        "ipa": "[pəmɐˈɡatʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l8v7",
        "ru": "звонить",
        "fa": "زنگ زدن",
        "ipa": "[zvɐˈnʲitʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l8v8",
        "ru": "говорить",
        "fa": "صحبت کردن",
        "ipa": "[ɡəvɐˈrʲitʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l8v9",
        "ru": "с",
        "fa": "با",
        "ipa": "[s]",
        "category": "prepositions"
      },
      {
        "id": "a2l8v10",
        "ru": "друг",
        "fa": "دوست",
        "ipa": "[druk]",
        "category": "people"
      },
      {
        "id": "a2l8v11",
        "ru": "брат",
        "fa": "برادر",
        "ipa": "[brat]",
        "category": "family"
      },
      {
        "id": "a2l8v12",
        "ru": "книга",
        "fa": "کتاب",
        "ipa": "[ˈknʲiɡə]",
        "category": "objects"
      },
      {
        "id": "a2l8v13",
        "ru": "нравиться",
        "fa": "خوش آمدن",
        "ipa": "[ˈnravʲɪtsə]",
        "category": "verbs"
      },
      {
        "id": "a2l8v14",
        "ru": "писать",
        "fa": "نوشتن",
        "ipa": "[pʲɪˈsatʲ]",
        "category": "verbs"
      },
      {
        "id": "a2l8v15",
        "ru": "ручкой",
        "fa": "با خودکار",
        "ipa": "[ˈrutʃkəj]",
        "category": "cases"
      },
      {
        "id": "a2l8v16",
        "ru": "по-русски",
        "fa": "به روسی",
        "ipa": "[pɐ ˈruskʲɪ]",
        "category": "adverbs"
      }
    ],
    "grammar": {
      "title": "Dative & Instrumental",
      "titleFa": "داتیو و ابلیک",
      "explanation": "داتیو برای دریافت‌کننده، ابلیک برای ابزار.",
      "table": [
        {
          "ru": "я → мне",
          "fa": "به من"
        },
        {
          "ru": "он → ему",
          "fa": "به او"
        },
        {
          "ru": "с другом",
          "fa": "با دوست"
        },
        {
          "ru": "писать ручкой",
          "fa": "نوشتن با خودکار"
        }
      ],
      "examples": [
        {
          "ru": "Мне нравится музыка.",
          "fa": "موسیقی را دوست دارم."
        },
        {
          "ru": "Я звоню брату.",
          "fa": "به برادرم زنگ می‌زنم."
        },
        {
          "ru": "Она пишет ручкой.",
          "fa": "او با خودکار می‌نویسد."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Тебе нравится книга?",
          "fa": "کتاب را دوست داری؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, мне очень нравится.",
          "fa": "بله، خیلی دوستش دارم."
        },
        {
          "speaker": "А",
          "ru": "Кому ты звонишь?",
          "fa": "به چه کسی زنگ می‌زنی؟"
        },
        {
          "speaker": "Б",
          "ru": "Я звоню брату.",
          "fa": "به برادرم زنگ می‌زنم."
        },
        {
          "speaker": "А",
          "ru": "Чем ты пишешь?",
          "fa": "با چه چیزی می‌نویسی؟"
        },
        {
          "speaker": "Б",
          "ru": "Пишу ручкой.",
          "fa": "با خودکار می‌نویسم."
        },
        {
          "speaker": "А",
          "ru": "Ты говоришь по-русски?",
          "fa": "روسی صحبت می‌کنی؟"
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
