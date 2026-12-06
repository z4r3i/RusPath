import type { Lesson } from "@/lib/types";
import { lesson1 } from "@/data/lesson1";
import { buildLesson, type LessonSeed } from "@/lib/lessonBuilder";

const seedList: LessonSeed[] =     [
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
    },
    {
      "id": "b1-u1-l1",
      "title": "Verb Aspect",
      "titleFa": "جنبهٔ فعل (совершенный/несовершенный)",
      "level": "B1",
      "unit": "b1-aspect",
      "vocabulary": [
        {
          "id": "b1l1v1",
          "ru": "делать",
          "fa": "انجام دادن (ناتمام)",
          "ipa": "[ˈdʲelətʲ]",
          "category": "aspect"
        },
        {
          "id": "b1l1v2",
          "ru": "сделать",
          "fa": "انجام دادن (تمام)",
          "ipa": "[ˈzdʲelətʲ]",
          "category": "aspect"
        },
        {
          "id": "b1l1v3",
          "ru": "читать",
          "fa": "خواندن (ناتمام)",
          "ipa": "[tʃɪˈtatʲ]",
          "category": "aspect"
        },
        {
          "id": "b1l1v4",
          "ru": "прочитать",
          "fa": "خواندن (تمام)",
          "ipa": "[prətʃɪˈtatʲ]",
          "category": "aspect"
        },
        {
          "id": "b1l1v5",
          "ru": "писать",
          "fa": "نوشتن (ناتمام)",
          "ipa": "[pʲɪˈsatʲ]",
          "category": "aspect"
        },
        {
          "id": "b1l1v6",
          "ru": "написать",
          "fa": "نوشتن (تمام)",
          "ipa": "[nəpʲɪˈsatʲ]",
          "category": "aspect"
        },
        {
          "id": "b1l1v7",
          "ru": "уже",
          "fa": "دیگر/قبلاً",
          "ipa": "[ʊˈʐe]",
          "category": "adverbs"
        },
        {
          "id": "b1l1v8",
          "ru": "ещё",
          "fa": "هنوز",
          "ipa": "[jeɕːɵ]",
          "category": "adverbs"
        },
        {
          "id": "b1l1v9",
          "ru": "только что",
          "fa": "همین الان",
          "ipa": "[ˈtolʲkə ʂto]",
          "category": "adverbs"
        },
        {
          "id": "b1l1v10",
          "ru": "наконец",
          "fa": "سرانجام",
          "ipa": "[nəkɐˈnʲets]",
          "category": "adverbs"
        },
        {
          "id": "b1l1v11",
          "ru": "закончить",
          "fa": "تمام کردن",
          "ipa": "[zɐˈkontʃʲɪtʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l1v12",
          "ru": "начать",
          "fa": "شروع کردن",
          "ipa": "[nɐˈtʃatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l1v13",
          "ru": "письмо",
          "fa": "نامه",
          "ipa": "[pʲɪsʲˈmo]",
          "category": "objects"
        },
        {
          "id": "b1l1v14",
          "ru": "книга",
          "fa": "کتاب",
          "ipa": "[ˈknʲiɡə]",
          "category": "objects"
        },
        {
          "id": "b1l1v15",
          "ru": "работа",
          "fa": "کار",
          "ipa": "[rɐˈbotə]",
          "category": "work"
        },
        {
          "id": "b1l1v16",
          "ru": "вчера",
          "fa": "دیروز",
          "ipa": "[ftʃɪˈra]",
          "category": "time"
        }
      ],
      "grammar": {
        "title": "Perfective vs imperfective",
        "titleFa": "جنبهٔ کامل در برابر ناتمام",
        "explanation": "افعال روسی دو جنبه دارند: ناتمام (فرایند/عادت/تکرار) و کامل (نتیجه/یک‌بار). اغلب جفت‌اند: делать/сделать، читать/прочитать.",
        "table": [
          {
            "ru": "Я читаю книгу.",
            "fa": "دارم کتاب می‌خوانم (ناتمام)"
          },
          {
            "ru": "Я прочитал книгу.",
            "fa": "کتاب را خواندم (تمام)"
          },
          {
            "ru": "Он писал письмо.",
            "fa": "داشت نامه می‌نوشت"
          },
          {
            "ru": "Он написал письмо.",
            "fa": "نامه را نوشت"
          }
        ],
        "examples": [
          {
            "ru": "Я уже сделал работу.",
            "fa": "کار را انجام داده‌ام."
          },
          {
            "ru": "Я ещё не прочитал книгу.",
            "fa": "هنوز کتاب را نخوانده‌ام."
          },
          {
            "ru": "Наконец я закончил!",
            "fa": "سرانجام تمامش کردم!"
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Ты уже прочитал книгу?",
            "fa": "کتاب را خوانده‌ای؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, прочитал вчера.",
            "fa": "بله، دیروز خواندم."
          },
          {
            "speaker": "А",
            "ru": "А письмо написал?",
            "fa": "نامه را نوشتی؟"
          },
          {
            "speaker": "Б",
            "ru": "Нет, ещё пишу.",
            "fa": "نه، هنوز دارم می‌نویسم."
          },
          {
            "speaker": "А",
            "ru": "Когда закончишь?",
            "fa": "کِی تمام می‌کنی؟"
          },
          {
            "speaker": "Б",
            "ru": "Только что начал.",
            "fa": "همین الان شروع کردم."
          },
          {
            "speaker": "А",
            "ru": "Ты долго читал?",
            "fa": "مدت زیادی خواندی؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, читал два часа.",
            "fa": "بله، دو ساعت خواندم."
          }
        ]
      }
    },
    {
      "id": "b1-u1-l2",
      "title": "Future Tense",
      "titleFa": "زمان آینده",
      "level": "B1",
      "unit": "b1-tense",
      "vocabulary": [
        {
          "id": "b1l2v1",
          "ru": "буду",
          "fa": "خواهم (بود)",
          "ipa": "[ˈbudʊ]",
          "category": "future"
        },
        {
          "id": "b1l2v2",
          "ru": "будешь",
          "fa": "خواهی",
          "ipa": "[ˈbudʲɪʂ]",
          "category": "future"
        },
        {
          "id": "b1l2v3",
          "ru": "будет",
          "fa": "خواهد",
          "ipa": "[ˈbudʲɪt]",
          "category": "future"
        },
        {
          "id": "b1l2v4",
          "ru": "завтра",
          "fa": "فردا",
          "ipa": "[ˈzaftrə]",
          "category": "time"
        },
        {
          "id": "b1l2v5",
          "ru": "после",
          "fa": "بعد از",
          "ipa": "[ˈposlʲɪ]",
          "category": "grammar"
        },
        {
          "id": "b1l2v6",
          "ru": "скоро",
          "fa": "به‌زودی",
          "ipa": "[ˈskorə]",
          "category": "adverbs"
        },
        {
          "id": "b1l2v7",
          "ru": "потом",
          "fa": "بعداً",
          "ipa": "[pɐˈtom]",
          "category": "adverbs"
        },
        {
          "id": "b1l2v8",
          "ru": "планировать",
          "fa": "برنامه‌ریزی کردن",
          "ipa": "[plənʲɪˈravətʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l2v9",
          "ru": "собираться",
          "fa": "قصد داشتن",
          "ipa": "[səbʲɪˈratsə]",
          "category": "verbs"
        },
        {
          "id": "b1l2v10",
          "ru": "поехать",
          "fa": "رفتن (آینده، کامل)",
          "ipa": "[pəjˈexətʲ]",
          "category": "motion"
        },
        {
          "id": "b1l2v11",
          "ru": "сделать",
          "fa": "انجام دادن (کامل)",
          "ipa": "[ˈzdʲelətʲ]",
          "category": "aspect"
        },
        {
          "id": "b1l2v12",
          "ru": "встретить",
          "fa": "ملاقات کردن",
          "ipa": "[ˈfstrʲetʲɪtʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l2v13",
          "ru": "компания",
          "fa": "شرکت",
          "ipa": "[kɐmˈpanʲɪjə]",
          "category": "work"
        },
        {
          "id": "b1l2v14",
          "ru": "отпуск",
          "fa": "مرخصی",
          "ipa": "[ˈotpʊsk]",
          "category": "work"
        },
        {
          "id": "b1l2v15",
          "ru": "лето",
          "fa": "تابستان",
          "ipa": "[ˈlʲetə]",
          "category": "seasons"
        },
        {
          "id": "b1l2v16",
          "ru": "через",
          "fa": "بعد از (مدت)",
          "ipa": "[ˈtʃerʲɪz]",
          "category": "grammar"
        }
      ],
      "grammar": {
        "title": "Future: буду + infinitive / perfective present",
        "titleFa": "آینده: буду + مصدر / حال کامل",
        "explanation": "آیندهٔ ناتمام: буду + مصدر (я буду читать). آیندهٔ کامل: صرف حال فعل کامل (я прочитаю - خواهم خواند).",
        "table": [
          {
            "ru": "я буду читать",
            "fa": "خواهم خواند (ناتمام)"
          },
          {
            "ru": "я прочитаю",
            "fa": "خواهم خواند (تمام)"
          },
          {
            "ru": "я буду делать",
            "fa": "انجام خواهم داد"
          },
          {
            "ru": "я сделаю",
            "fa": "انجام خواهم داد (تمام)"
          }
        ],
        "examples": [
          {
            "ru": "Завтра я буду работать.",
            "fa": "فردا کار خواهم کرد."
          },
          {
            "ru": "Скоро я поеду в отпуск.",
            "fa": "به‌زودی به مرخصی می‌روم."
          },
          {
            "ru": "Через неделю я встречу друга.",
            "fa": "بعد از یک هفته دوستم را می‌بینم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Что ты будешь делать завтра?",
            "fa": "فردا چه کار خواهی کرد؟"
          },
          {
            "speaker": "Б",
            "ru": "Я буду работать утром.",
            "fa": "صبح کار خواهم کرد."
          },
          {
            "speaker": "А",
            "ru": "А после обеда?",
            "fa": "و بعد از ناهار؟"
          },
          {
            "speaker": "Б",
            "ru": "Встречу друга.",
            "fa": "دوستم را خواهم دید."
          },
          {
            "speaker": "А",
            "ru": "Ты планируешь отпуск?",
            "fa": "برنامهٔ مرخصی داری؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, летом поеду к морю.",
            "fa": "بله، تابستان به دریا می‌روم."
          },
          {
            "speaker": "А",
            "ru": "Когда?",
            "fa": "چه زمانی؟"
          },
          {
            "speaker": "Б",
            "ru": "Через месяц.",
            "fa": "یک ماه دیگر."
          }
        ]
      }
    },
    {
      "id": "b1-u1-l3",
      "title": "Comparatives",
      "titleFa": "درجهٔ مقایسه (лучше/больше)",
      "level": "B1",
      "unit": "b1-adjective",
      "vocabulary": [
        {
          "id": "b1l3v1",
          "ru": "больше",
          "fa": "بیشتر",
          "ipa": "[ˈbolʲʂɪ]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v2",
          "ru": "меньше",
          "fa": "کمتر",
          "ipa": "[ˈmʲenʲʂɪ]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v3",
          "ru": "лучше",
          "fa": "بهتر",
          "ipa": "[ˈlutʂɪ]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v4",
          "ru": "хуже",
          "fa": "بدتر",
          "ipa": "[ˈxuʐɪ]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v5",
          "ru": "старше",
          "fa": "مسن‌تر",
          "ipa": "[ˈstarʂɪ]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v6",
          "ru": "моложе",
          "fa": "جوان‌تر",
          "ipa": "[mɐˈloʐə]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v7",
          "ru": "быстрее",
          "fa": "سریع‌تر",
          "ipa": "[ˈbɨstrʲɪjə]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v8",
          "ru": "дешевле",
          "fa": "ارزان‌تر",
          "ipa": "[dʲɪˈʂevlʲɪ]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v9",
          "ru": "дороже",
          "fa": "گران‌تر",
          "ipa": "[dɐˈroʐə]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v10",
          "ru": "чем",
          "fa": "از (در مقایسه)",
          "ipa": "[tʃem]",
          "category": "grammar"
        },
        {
          "id": "b1l3v11",
          "ru": "самый",
          "fa": "ترین",
          "ipa": "[ˈsamɨj]",
          "category": "comparatives"
        },
        {
          "id": "b1l3v12",
          "ru": "такой же",
          "fa": "همچنین",
          "ipa": "[tɐˈkoj ʐe]",
          "category": "grammar"
        },
        {
          "id": "b1l3v13",
          "ru": "машина",
          "fa": "ماشین",
          "ipa": "[mɐˈʂɨnə]",
          "category": "transport"
        },
        {
          "id": "b1l3v14",
          "ru": "квартира",
          "fa": "آپارتمان",
          "ipa": "[kvɐrˈtʲirə]",
          "category": "city"
        },
        {
          "id": "b1l3v15",
          "ru": "цена",
          "fa": "قیمت",
          "ipa": "[tsɨˈna]",
          "category": "shopping"
        },
        {
          "id": "b1l3v16",
          "ru": "погода",
          "fa": "هوا",
          "ipa": "[pɐˈɡodə]",
          "category": "weather"
        }
      ],
      "grammar": {
        "title": "Comparative & superlative",
        "titleFa": "مقایسه‌ای و عالی",
        "explanation": "مقایسه‌ای: лучше، больше (یا +ее: быстрее). «از» با «чем» یا حالت ملکی. عالی: самый + صفت.",
        "table": [
          {
            "ru": "быстрый → быстрее",
            "fa": "سریع → سریع‌تر"
          },
          {
            "ru": "большой → больше",
            "fa": "بزرگ → بزرگ‌تر"
          },
          {
            "ru": "хороший → лучше",
            "fa": "خوب → بهتر"
          },
          {
            "ru": "самый быстрый",
            "fa": "سریع‌ترین"
          }
        ],
        "examples": [
          {
            "ru": "Эта машина быстрее.",
            "fa": "این ماشین سریع‌تر است."
          },
          {
            "ru": "Он старше меня.",
            "fa": "او از من مسن‌تر است."
          },
          {
            "ru": "Это самый дорогой магазин.",
            "fa": "این گران‌ترین فروشگاه است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Какая машина лучше?",
            "fa": "کدام ماشین بهتر است؟"
          },
          {
            "speaker": "Б",
            "ru": "Эта быстрее, но дороже.",
            "fa": "این سریع‌تر است ولی گران‌تر."
          },
          {
            "speaker": "А",
            "ru": "А та?",
            "fa": "و آن یکی؟"
          },
          {
            "speaker": "Б",
            "ru": "Та дешевле, но меньше.",
            "fa": "آن ارزان‌تر است ولی کوچک‌تر."
          },
          {
            "speaker": "А",
            "ru": "Ты старше брата?",
            "fa": "تو از برادرت بزرگ‌تری؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, я старше на два года.",
            "fa": "بله، دو سال از او بزرگ‌ترم."
          },
          {
            "speaker": "А",
            "ru": "Какая квартира лучше?",
            "fa": "کدام آپارتمان بهتر است؟"
          },
          {
            "speaker": "Б",
            "ru": "Самая большая.",
            "fa": "بزرگ‌ترین."
          }
        ]
      }
    },
    {
      "id": "b1-u1-l4",
      "title": "Conditional",
      "titleFa": "وجه شرطی (если... бы)",
      "level": "B1",
      "unit": "b1-conditional",
      "vocabulary": [
        {
          "id": "b1l4v1",
          "ru": "если",
          "fa": "اگر",
          "ipa": "[ˈjesʲlʲɪ]",
          "category": "conditional"
        },
        {
          "id": "b1l4v2",
          "ru": "бы",
          "fa": "(نشانهٔ شرطی)",
          "ipa": "[bɨ]",
          "category": "conditional"
        },
        {
          "id": "b1l4v3",
          "ru": "хотел",
          "fa": "می‌خواستم",
          "ipa": "[xɐˈtʲel]",
          "category": "conditional"
        },
        {
          "id": "b1l4v4",
          "ru": "мог",
          "fa": "می‌توانستم",
          "ipa": "[mok]",
          "category": "conditional"
        },
        {
          "id": "b1l4v5",
          "ru": "пошёл",
          "fa": "می‌رفتم",
          "ipa": "[pɐˈʂol]",
          "category": "conditional"
        },
        {
          "id": "b1l4v6",
          "ru": "сделал",
          "fa": "می‌کردم",
          "ipa": "[ˈzdʲeləl]",
          "category": "conditional"
        },
        {
          "id": "b1l4v7",
          "ru": "тогда",
          "fa": "آنگاه",
          "ipa": "[tɐɡˈda]",
          "category": "grammar"
        },
        {
          "id": "b1l4v8",
          "ru": "конечно",
          "fa": "البته",
          "ipa": "[kɐˈnʲeʂnə]",
          "category": "adverbs"
        },
        {
          "id": "b1l4v9",
          "ru": "наверное",
          "fa": "احتمالاً",
          "ipa": "[nɐˈvʲernəjə]",
          "category": "adverbs"
        },
        {
          "id": "b1l4v10",
          "ru": "обязательно",
          "fa": "حتماً",
          "ipa": "[ɐbʲɪˈzatʲɪlʲnə]",
          "category": "adverbs"
        },
        {
          "id": "b1l4v11",
          "ru": "мечта",
          "fa": "آرزو",
          "ipa": "[mʲɪtʃˈta]",
          "category": "abstract"
        },
        {
          "id": "b1l4v12",
          "ru": "путешествие",
          "fa": "سفر",
          "ipa": "[pʊtʲɪˈʂestvʲɪjə]",
          "category": "travel"
        },
        {
          "id": "b1l4v13",
          "ru": "деньги",
          "fa": "پول",
          "ipa": "[ˈdʲenʲɡʲɪ]",
          "category": "shopping"
        },
        {
          "id": "b1l4v14",
          "ru": "время",
          "fa": "زمان",
          "ipa": "[ˈvrʲemʲə]",
          "category": "time"
        },
        {
          "id": "b1l4v15",
          "ru": "возможно",
          "fa": "ممکن است",
          "ipa": "[vɐzˈmoʐnə]",
          "category": "adverbs"
        },
        {
          "id": "b1l4v16",
          "ru": "но",
          "fa": "اما",
          "ipa": "[no]",
          "category": "grammar"
        }
      ],
      "grammar": {
        "title": "Conditional with бы",
        "titleFa": "شرطی با бы",
        "explanation": "شرطی با «бы» ساخته می‌شود: فعل ماضی + бы. «اگر ... می‌کردم، (آنگاه)...».",
        "table": [
          {
            "ru": "я хотел бы",
            "fa": "می‌خواستم"
          },
          {
            "ru": "он сделал бы",
            "fa": "او می‌کرد"
          },
          {
            "ru": "Если бы у меня было время...",
            "fa": "اگر وقت داشتم..."
          },
          {
            "ru": "я пошёл бы",
            "fa": "می‌رفتم"
          }
        ],
        "examples": [
          {
            "ru": "Если бы у меня были деньги, я поехал бы в Россию.",
            "fa": "اگر پول داشتم، به روسیه می‌رفتم."
          },
          {
            "ru": "Я хотел бы путешествовать.",
            "fa": "می‌خواستم سفر کنم."
          },
          {
            "ru": "Конечно, я сделал бы это.",
            "fa": "البته که این کار را می‌کردم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Что бы ты сделал?",
            "fa": "چه می‌کردی؟"
          },
          {
            "speaker": "Б",
            "ru": "Если бы у меня были деньги, я поехал бы в Россию.",
            "fa": "اگر پول داشتم، به روسیه می‌رفتم."
          },
          {
            "speaker": "А",
            "ru": "Это твоя мечта?",
            "fa": "این آرزویت است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, конечно.",
            "fa": "بله، البته."
          },
          {
            "speaker": "А",
            "ru": "А если много времени?",
            "fa": "و اگر وقت زیاد داشتی؟"
          },
          {
            "speaker": "Б",
            "ru": "Я пошёл бы в музей.",
            "fa": "به موزه می‌رفتم."
          },
          {
            "speaker": "А",
            "ru": "Ты сможешь?",
            "fa": "می‌توانی؟"
          },
          {
            "speaker": "Б",
            "ru": "Наверное, да.",
            "fa": "احتمالاً بله."
          }
        ]
      }
    },
    {
      "id": "b1-u2-l5",
      "title": "Reported Speech",
      "titleFa": "نقل قول غیرمستقیم",
      "level": "B1",
      "unit": "b1-speech",
      "vocabulary": [
        {
          "id": "b1l5v1",
          "ru": "говорить",
          "fa": "گفتن",
          "ipa": "[ɡəvɐˈrʲitʲ]",
          "category": "speech"
        },
        {
          "id": "b1l5v2",
          "ru": "сказать",
          "fa": "گفتن (یک‌بار)",
          "ipa": "[skɐˈzatʲ]",
          "category": "speech"
        },
        {
          "id": "b1l5v3",
          "ru": "что",
          "fa": "که",
          "ipa": "[ʂto]",
          "category": "grammar"
        },
        {
          "id": "b1l5v4",
          "ru": "он сказал",
          "fa": "او گفت",
          "ipa": "[on skɐˈzal]",
          "category": "speech"
        },
        {
          "id": "b1l5v5",
          "ru": "спросить",
          "fa": "پرسیدن",
          "ipa": "[sprɐˈsʲitʲ]",
          "category": "speech"
        },
        {
          "id": "b1l5v6",
          "ru": "ответить",
          "fa": "پاسخ دادن",
          "ipa": "[ɐtˈvʲetʲɪtʲ]",
          "category": "speech"
        },
        {
          "id": "b1l5v7",
          "ru": "объяснить",
          "fa": "توضیح دادن",
          "ipa": "[ɐbjɪsʲˈnʲitʲ]",
          "category": "speech"
        },
        {
          "id": "b1l5v8",
          "ru": "будто",
          "fa": "گویا",
          "ipa": "[ˈbudtə]",
          "category": "grammar"
        },
        {
          "id": "b1l5v9",
          "ru": "якобы",
          "fa": "ادعا",
          "ipa": "[ˈjakəbɨ]",
          "category": "grammar"
        },
        {
          "id": "b1l5v10",
          "ru": "правда",
          "fa": "حقیقت",
          "ipa": "[ˈpravdə]",
          "category": "abstract"
        },
        {
          "id": "b1l5v11",
          "ru": "ложь",
          "fa": "دروغ",
          "ipa": "[loʂ]",
          "category": "abstract"
        },
        {
          "id": "b1l5v12",
          "ru": "мнение",
          "fa": "نظر",
          "ipa": "[ˈmnʲenʲɪjə]",
          "category": "abstract"
        },
        {
          "id": "b1l5v13",
          "ru": "согласен",
          "fa": "موافق",
          "ipa": "[sɐˈɡlasʲɪn]",
          "category": "adjectives"
        },
        {
          "id": "b1l5v14",
          "ru": "думать",
          "fa": "فکر کردن",
          "ipa": "[ˈdumətʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l5v15",
          "ru": "считать",
          "fa": "به‌نظر داشتن",
          "ipa": "[ɕːɪˈtatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l5v16",
          "ru": "важно",
          "fa": "مهم",
          "ipa": "[ˈvaʐnə]",
          "category": "adverbs"
        }
      ],
      "grammar": {
        "title": "Reported speech",
        "titleFa": "نقل قول غیرمستقیم",
        "explanation": "نقل قول با «что» (که) می‌آید. زمان‌ها معمولاً تغییر نمی‌کنند: «Он сказал, что...».",
        "table": [
          {
            "ru": "Он сказал, что...",
            "fa": "او گفت که..."
          },
          {
            "ru": "Она спросила, где...",
            "fa": "او پرسید کجا..."
          },
          {
            "ru": "Я думаю, что...",
            "fa": "فکر می‌کنم که..."
          },
          {
            "ru": "Он ответил, что...",
            "fa": "او پاسخ داد که..."
          }
        ],
        "examples": [
          {
            "ru": "Он сказал, что придёт.",
            "fa": "او گفت که خواهد آمد."
          },
          {
            "ru": "Я думаю, что это правда.",
            "fa": "فکر می‌کنم که درست است."
          },
          {
            "ru": "Она объяснила, что важно.",
            "fa": "او توضیح داد که چه مهم است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Что он сказал?",
            "fa": "او چه گفت؟"
          },
          {
            "speaker": "Б",
            "ru": "Он сказал, что придёт.",
            "fa": "گفت که خواهد آمد."
          },
          {
            "speaker": "А",
            "ru": "Ты думаешь, это правда?",
            "fa": "فکر می‌کنی درست است؟"
          },
          {
            "speaker": "Б",
            "ru": "Я думаю, что да.",
            "fa": "فکر می‌کنم بله."
          },
          {
            "speaker": "А",
            "ru": "Ты согласен с ним?",
            "fa": "با او موافقی؟"
          },
          {
            "speaker": "Б",
            "ru": "Не совсем. Моё мнение другое.",
            "fa": "نه کاملاً. نظر من فرق دارد."
          },
          {
            "speaker": "А",
            "ru": "Почему?",
            "fa": "چرا؟"
          },
          {
            "speaker": "Б",
            "ru": "Потому что это ложь.",
            "fa": "چون این دروغ است."
          }
        ]
      }
    },
    {
      "id": "b1-u2-l6",
      "title": "Participles",
      "titleFa": "وجه وصفی (причастие)",
      "level": "B1",
      "unit": "b1-participle",
      "vocabulary": [
        {
          "id": "b1l6v1",
          "ru": "читающий",
          "fa": "خواننده (حال)",
          "ipa": "[tʃɪˈtajʉɕːɪj]",
          "category": "participle"
        },
        {
          "id": "b1l6v2",
          "ru": "прочитавший",
          "fa": "خوانده (گذشته)",
          "ipa": "[prətʃɪˈtafʂɨj]",
          "category": "participle"
        },
        {
          "id": "b1l6v3",
          "ru": "написанный",
          "fa": "نوشته‌شده",
          "ipa": "[nɐˈpʲisənːɨj]",
          "category": "participle"
        },
        {
          "id": "b1l6v4",
          "ru": "сделанный",
          "fa": "انجام‌شده",
          "ipa": "[ˈzdʲelənːɨj]",
          "category": "participle"
        },
        {
          "id": "b1l6v5",
          "ru": "мальчик",
          "fa": "پسر",
          "ipa": "[ˈmalʲtʃʲɪk]",
          "category": "people"
        },
        {
          "id": "b1l6v6",
          "ru": "человек",
          "fa": "انسان",
          "ipa": "[tʃɪlɐˈvʲek]",
          "category": "people"
        },
        {
          "id": "b1l6v7",
          "ru": "студент",
          "fa": "دانشجو",
          "ipa": "[stʊˈdʲent]",
          "category": "education"
        },
        {
          "id": "b1l6v8",
          "ru": "книга",
          "fa": "کتاب",
          "ipa": "[ˈknʲiɡə]",
          "category": "objects"
        },
        {
          "id": "b1l6v9",
          "ru": "письмо",
          "fa": "نامه",
          "ipa": "[pʲɪsʲˈmo]",
          "category": "objects"
        },
        {
          "id": "b1l6v10",
          "ru": "работа",
          "fa": "کار",
          "ipa": "[rɐˈbotə]",
          "category": "work"
        },
        {
          "id": "b1l6v11",
          "ru": "дом",
          "fa": "خانه",
          "ipa": "[dom]",
          "category": "city"
        },
        {
          "id": "b1l6v12",
          "ru": "который",
          "fa": "که/کدام",
          "ipa": "[kɐˈtorɨj]",
          "category": "grammar"
        },
        {
          "id": "b1l6v13",
          "ru": "уже",
          "fa": "قبلاً",
          "ipa": "[ʊˈʐe]",
          "category": "adverbs"
        },
        {
          "id": "b1l6v14",
          "ru": "очень",
          "fa": "خیلی",
          "ipa": "[ˈotʃɪnʲ]",
          "category": "adverbs"
        },
        {
          "id": "b1l6v15",
          "ru": "интересный",
          "fa": "جالب",
          "ipa": "[ɪntʲɪˈresnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l6v16",
          "ru": "готовый",
          "fa": "آماده",
          "ipa": "[ɡɐˈtovɨj]",
          "category": "adjectives"
        }
      ],
      "grammar": {
        "title": "Participles as adjectives",
        "titleFa": "وجه وصفی به‌عنوان صفت",
        "explanation": "وجه وصفی فعال/مجهول مثل صفت عمل می‌کند: читающий (خواننده)، прочитанный (خوانده‌شده). با «который» (که) می‌توان جمله را باز کرد.",
        "table": [
          {
            "ru": "читающий мальчик",
            "fa": "پسری که می‌خواند"
          },
          {
            "ru": "прочитанная книга",
            "fa": "کتاب خوانده‌شده"
          },
          {
            "ru": "написанное письмо",
            "fa": "نامهٔ نوشته‌شده"
          },
          {
            "ru": "сделанная работа",
            "fa": "کار انجام‌شده"
          }
        ],
        "examples": [
          {
            "ru": "Это интересная прочитанная книга.",
            "fa": "این کتاب جالبِ خوانده‌شده است."
          },
          {
            "ru": "Студент, читающий книгу, умный.",
            "fa": "دانشجویی که کتاب می‌خواند باهوش است."
          },
          {
            "ru": "Работа уже сделана.",
            "fa": "کار انجام شده است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Что это за книга?",
            "fa": "این چه کتابی است؟"
          },
          {
            "speaker": "Б",
            "ru": "Это прочитанная мной книга.",
            "fa": "کتابی است که من خوانده‌ام."
          },
          {
            "speaker": "А",
            "ru": "Она интересная?",
            "fa": "جالب است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, очень интересная.",
            "fa": "بله، خیلی جالب."
          },
          {
            "speaker": "А",
            "ru": "Кто этот человек?",
            "fa": "این شخص کیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Студент, читающий книгу.",
            "fa": "دانشجویی که کتاب می‌خواند."
          },
          {
            "speaker": "А",
            "ru": "Работа готова?",
            "fa": "کار آماده است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, уже сделана.",
            "fa": "بله، انجام شده."
          }
        ]
      }
    },
    {
      "id": "b1-u2-l7",
      "title": "Idioms & Expressions",
      "titleFa": "اصطلاحات پرکاربرد",
      "level": "B1",
      "unit": "b1-idioms",
      "vocabulary": [
        {
          "id": "b1l7v1",
          "ru": "как дела",
          "fa": "چطور هستی",
          "ipa": "[kak dʲɪˈla]",
          "category": "idioms"
        },
        {
          "id": "b1l7v2",
          "ru": "ничего",
          "fa": "چیزی نیست",
          "ipa": "[nʲɪtʃɪˈvo]",
          "category": "idioms"
        },
        {
          "id": "b1l7v3",
          "ru": "конечно",
          "fa": "البته",
          "ipa": "[kɐˈnʲeʂnə]",
          "category": "idioms"
        },
        {
          "id": "b1l7v4",
          "ru": "может быть",
          "fa": "شاید",
          "ipa": "[ˈmoʐɨt bɨtʲ]",
          "category": "idioms"
        },
        {
          "id": "b1l7v5",
          "ru": "ни в коем случае",
          "fa": "به هیچ وجه",
          "ipa": "[nʲɪ v kɐˈjem slʉtʃəjə]",
          "category": "idioms"
        },
        {
          "id": "b1l7v6",
          "ru": "с удовольствием",
          "fa": "با کمال میل",
          "ipa": "[sʊdɐˈvolʲstvʲɪjəm]",
          "category": "idioms"
        },
        {
          "id": "b1l7v7",
          "ru": "к сожалению",
          "fa": "متأسفانه",
          "ipa": "[k səʐɐˈlʲenʲɪjʉ]",
          "category": "idioms"
        },
        {
          "id": "b1l7v8",
          "ru": "наверное",
          "fa": "احتمالاً",
          "ipa": "[nɐˈvʲernəjə]",
          "category": "idioms"
        },
        {
          "id": "b1l7v9",
          "ru": "в конце концов",
          "fa": "در نهایت",
          "ipa": "[f kɐnˈtsʲe kɐnˈtsof]",
          "category": "idioms"
        },
        {
          "id": "b1l7v10",
          "ru": "с ума сойти",
          "fa": "دیوانه شدن",
          "ipa": "[s ʊˈma sɐjˈtʲi]",
          "category": "idioms"
        },
        {
          "id": "b1l7v11",
          "ru": "всё равно",
          "fa": "همه‌جور",
          "ipa": "[fsʲɵ rɐvˈno]",
          "category": "idioms"
        },
        {
          "id": "b1l7v12",
          "ru": "ни за что",
          "fa": "هرگز",
          "ipa": "[nʲɪ zɐ ˈʂto]",
          "category": "idioms"
        },
        {
          "id": "b1l7v13",
          "ru": "шутка",
          "fa": "شوخی",
          "ipa": "[ˈʂutkə]",
          "category": "abstract"
        },
        {
          "id": "b1l7v14",
          "ru": "серьёзно",
          "fa": "جدی",
          "ipa": "[sʲɪrˈjɵznə]",
          "category": "adverbs"
        },
        {
          "id": "b1l7v15",
          "ru": "спасибо",
          "fa": "ممنون",
          "ipa": "[spɐˈsʲibə]",
          "category": "politeness"
        },
        {
          "id": "b1l7v16",
          "ru": "пожалуйста",
          "fa": "لطفاً",
          "ipa": "[pɐˈʐalʊjtə]",
          "category": "politeness"
        }
      ],
      "grammar": {
        "title": "Common idiomatic expressions",
        "titleFa": "عبارت‌های اصطلاحی رایج",
        "explanation": "برخی اصطلاحات در گفتار روزمره فراوان‌اند و ترجمهٔ تحت‌اللفظی ندارند: ничего (مهم نیست)، как дела (چه خبر)، с ума сойти (دیوانه شد)!",
        "table": [
          {
            "ru": "Ничего страшного.",
            "fa": "چیز مهمی نیست."
          },
          {
            "ru": "Может быть.",
            "fa": "شاید."
          },
          {
            "ru": "С удовольствием!",
            "fa": "با کمال میل!"
          },
          {
            "ru": "К сожалению, нет.",
            "fa": "متأسفانه نه."
          }
        ],
        "examples": [
          {
            "ru": "Как дела? — Ничего, хорошо.",
            "fa": "چه خبر؟ — چیزی نیست، خوبم."
          },
          {
            "ru": "Может быть, завтра?",
            "fa": "شاید فردا؟"
          },
          {
            "ru": "С удовольствием помогу!",
            "fa": "با کمال میل کمک می‌کنم!"
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Привет! Как дела?",
            "fa": "سلام! چه خبر؟"
          },
          {
            "speaker": "Б",
            "ru": "Ничего, хорошо.",
            "fa": "چیزی نیست، خوبم."
          },
          {
            "speaker": "А",
            "ru": "Пойдём в кино?",
            "fa": "بریم سینما؟"
          },
          {
            "speaker": "Б",
            "ru": "С удовольствием!",
            "fa": "با کمال میل!"
          },
          {
            "speaker": "А",
            "ru": "Может быть, вечером?",
            "fa": "شاید عصر؟"
          },
          {
            "speaker": "Б",
            "ru": "К сожалению, нет. Я занят.",
            "fa": "متأسفانه نه. سرم شلوغ است."
          },
          {
            "speaker": "А",
            "ru": "А завтра?",
            "fa": "و فردا؟"
          },
          {
            "speaker": "Б",
            "ru": "Завтра — конечно!",
            "fa": "فردا — البته!"
          }
        ]
      }
    },
    {
      "id": "b1-u2-l8",
      "title": "Expressing Opinion",
      "titleFa": "بیان نظر و بحث",
      "level": "B1",
      "unit": "b1-opinion",
      "vocabulary": [
        {
          "id": "b1l8v1",
          "ru": "думаю",
          "fa": "فکر می‌کنم",
          "ipa": "[ˈduməjʊ]",
          "category": "opinion"
        },
        {
          "id": "b1l8v2",
          "ru": "считаю",
          "fa": "معتقدم",
          "ipa": "[ɕːɪˈtajʊ]",
          "category": "opinion"
        },
        {
          "id": "b1l8v3",
          "ru": "по-моему",
          "fa": "به نظر من",
          "ipa": "[pɐ ˈmojemʊ]",
          "category": "opinion"
        },
        {
          "id": "b1l8v4",
          "ru": "по-твоему",
          "fa": "به نظر تو",
          "ipa": "[pɐ ˈtvojemʊ]",
          "category": "opinion"
        },
        {
          "id": "b1l8v5",
          "ru": "согласен",
          "fa": "موافقم",
          "ipa": "[sɐˈɡlasʲɪn]",
          "category": "opinion"
        },
        {
          "id": "b1l8v6",
          "ru": "не согласен",
          "fa": "موافق نیستم",
          "ipa": "[nʲɪ sɐˈɡlasʲɪn]",
          "category": "opinion"
        },
        {
          "id": "b1l8v7",
          "ru": "прав",
          "fa": "حق داری",
          "ipa": "[praf]",
          "category": "opinion"
        },
        {
          "id": "b1l8v8",
          "ru": "неправ",
          "fa": "حق نداری",
          "ipa": "[nʲɪˈpraf]",
          "category": "opinion"
        },
        {
          "id": "b1l8v9",
          "ru": "однако",
          "fa": "با این حال",
          "ipa": "[ɐdˈnakə]",
          "category": "grammar"
        },
        {
          "id": "b1l8v10",
          "ru": "потому что",
          "fa": "چون",
          "ipa": "[pətɐˈmu ʂto]",
          "category": "grammar"
        },
        {
          "id": "b1l8v11",
          "ru": "поэтому",
          "fa": "به‌همین دلیل",
          "ipa": "[pɐˈɛtəmʊ]",
          "category": "grammar"
        },
        {
          "id": "b1l8v12",
          "ru": "во-первых",
          "fa": "اولاً",
          "ipa": "[vɐ ˈpʲervɨx]",
          "category": "grammar"
        },
        {
          "id": "b1l8v13",
          "ru": "во-вторых",
          "fa": "ثانیاً",
          "ipa": "[vɐ fˈtorɨx]",
          "category": "grammar"
        },
        {
          "id": "b1l8v14",
          "ru": "спор",
          "fa": "بحث",
          "ipa": "[spor]",
          "category": "abstract"
        },
        {
          "id": "b1l8v15",
          "ru": "тема",
          "fa": "موضوع",
          "ipa": "[ˈtʲemə]",
          "category": "abstract"
        },
        {
          "id": "b1l8v16",
          "ru": "проблема",
          "fa": "مشکل",
          "ipa": "[prɐˈblʲemə]",
          "category": "abstract"
        }
      ],
      "grammar": {
        "title": "Stating and debating opinions",
        "titleFa": "بیان و دفاع از نظر",
        "explanation": "برای بیان نظر: по-моему، я думаю، я считаю. برای مخالفت مؤدبانه: не согласен، однако. ساختار استدلال: во-первых... во-вторых...",
        "table": [
          {
            "ru": "По-моему, это хорошо.",
            "fa": "به نظر من خوب است."
          },
          {
            "ru": "Я согласен с тобой.",
            "fa": "با تو موافقم."
          },
          {
            "ru": "Ты прав.",
            "fa": "حق داری."
          },
          {
            "ru": "Во-первых... во-вторых...",
            "fa": "اولاً... ثانیاً..."
          }
        ],
        "examples": [
          {
            "ru": "По-моему, это проблема.",
            "fa": "به نظر من این یک مشکل است."
          },
          {
            "ru": "Я не согласен, однако ты прав.",
            "fa": "موافق نیستم، با این حال حق داری."
          },
          {
            "ru": "Во-первых, это важно.",
            "fa": "اولاً، این مهم است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Что ты думаешь о проблеме?",
            "fa": "دربارهٔ مشکل چه فکر می‌کنی؟"
          },
          {
            "speaker": "Б",
            "ru": "По-моему, это серьёзно.",
            "fa": "به نظر من جدی است."
          },
          {
            "speaker": "А",
            "ru": "Я согласен.",
            "fa": "موافقم."
          },
          {
            "speaker": "Б",
            "ru": "Во-первых, это дорого.",
            "fa": "اولاً، گران است."
          },
          {
            "speaker": "А",
            "ru": "Однако есть решение.",
            "fa": "با این حال راه‌حلی هست."
          },
          {
            "speaker": "Б",
            "ru": "Я не согласен.",
            "fa": "موافق نیستم."
          },
          {
            "speaker": "А",
            "ru": "Потому что время есть.",
            "fa": "چون وقت داریم."
          },
          {
            "speaker": "Б",
            "ru": "Ты прав. Давай попробуем.",
            "fa": "حق داری. بیا امتحان کنیم."
          }
        ]
      }
    },
    {
      "id": "b2-u1-l1",
      "title": "Passive Voice",
      "titleFa": "وجه مجهول (страдательный)",
      "level": "B2",
      "unit": "b2-advanced",
      "vocabulary": [
        {
          "id": "b2l1v1",
          "ru": "быть",
          "fa": "بودن",
          "ipa": "[bɨtʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l1v2",
          "ru": "построен",
          "fa": "ساخته‌شده",
          "ipa": "[pɐˈstrojen]",
          "category": "passive"
        },
        {
          "id": "b2l1v3",
          "ru": "написан",
          "fa": "نوشته‌شده",
          "ipa": "[nɐˈpʲisən]",
          "category": "passive"
        },
        {
          "id": "b2l1v4",
          "ru": "сделан",
          "fa": "انجام‌شده",
          "ipa": "[ˈzdʲelən]",
          "category": "passive"
        },
        {
          "id": "b2l1v5",
          "ru": "открыт",
          "fa": "باز‌شده",
          "ipa": "[ɐtˈkrɨt]",
          "category": "passive"
        },
        {
          "id": "b2l1v6",
          "ru": "закрыт",
          "fa": "بسته‌شده",
          "ipa": "[zɐˈkrɨt]",
          "category": "passive"
        },
        {
          "id": "b2l1v7",
          "ru": "документ",
          "fa": "سند",
          "ipa": "[dəkʊˈmʲent]",
          "category": "abstract"
        },
        {
          "id": "b2l1v8",
          "ru": "здание",
          "fa": "ساختمان",
          "ipa": "[ˈzdanʲɪjə]",
          "category": "city"
        },
        {
          "id": "b2l1v9",
          "ru": "проект",
          "fa": "پروژه",
          "ipa": "[prɐˈɛkt]",
          "category": "work"
        },
        {
          "id": "b2l1v10",
          "ru": "исследование",
          "fa": "پژوهش",
          "ipa": "[ɪslʲˈedəvənʲɪjə]",
          "category": "education"
        },
        {
          "id": "b2l1v11",
          "ru": "кем",
          "fa": "توسط چه کس",
          "ipa": "[kʲem]",
          "category": "grammar"
        },
        {
          "id": "b2l1v12",
          "ru": "чем",
          "fa": "با چه چیزی",
          "ipa": "[tʃem]",
          "category": "grammar"
        },
        {
          "id": "b2l1v13",
          "ru": "результат",
          "fa": "نتیجه",
          "ipa": "[rʲɪzʊlʲˈtat]",
          "category": "abstract"
        },
        {
          "id": "b2l1v14",
          "ru": "важный",
          "fa": "مهم",
          "ipa": "[ˈvaʐnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l1v15",
          "ru": "известный",
          "fa": "مشهور",
          "ipa": "[ɪzˈvʲesnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l1v16",
          "ru": "создать",
          "fa": "خلق کردن",
          "ipa": "[sɐzˈdatʲ]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Passive voice",
        "titleFa": "وجه مجهول",
        "explanation": "مجهول با «быть + وجه وصفی مجهول» یا صفت کوتاه ساخته می‌شود: Дом был построен (خانه ساخته شد). فاعل با «кем» (توسط چه کس).",
        "table": [
          {
            "ru": "Дом построен.",
            "fa": "خانه ساخته شده است."
          },
          {
            "ru": "Книга написана.",
            "fa": "کتاب نوشته شده است."
          },
          {
            "ru": "Проект был создан.",
            "fa": "پروژه خلق شد."
          },
          {
            "ru": "Сделано кем?",
            "fa": "توسط چه کسی انجام شد؟"
          }
        ],
        "examples": [
          {
            "ru": "Этот дом был построен в 1990.",
            "fa": "این خانه در ۱۹۹۰ ساخته شد."
          },
          {
            "ru": "Документ написан известным автором.",
            "fa": "سند توسط نویسنده‌ای مشهور نوشته شد."
          },
          {
            "ru": "Результат уже известен.",
            "fa": "نتیجه از قبل معلوم است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Когда построено это здание?",
            "fa": "این ساختمان کِی ساخته شد؟"
          },
          {
            "speaker": "Б",
            "ru": "Оно было построено давно.",
            "fa": "مدت‌ها پیش ساخته شد."
          },
          {
            "speaker": "А",
            "ru": "Кем написано исследование?",
            "fa": "پژوهش توسط چه کسی نوشته شد؟"
          },
          {
            "speaker": "Б",
            "ru": "Известным учёным.",
            "fa": "توسط دانشمندی مشهور."
          },
          {
            "speaker": "А",
            "ru": "Проект готов?",
            "fa": "پروژه آماده است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, он уже сделан.",
            "fa": "بله، انجام شده."
          },
          {
            "speaker": "А",
            "ru": "Результат важный?",
            "fa": "نتیجه مهم است؟"
          },
          {
            "speaker": "Б",
            "ru": "Очень важный.",
            "fa": "خیلی مهم."
          }
        ]
      }
    },
    {
      "id": "b2-u1-l2",
      "title": "Gerunds",
      "titleFa": "اسم فعل (деепричастие)",
      "level": "B2",
      "unit": "b2-advanced",
      "vocabulary": [
        {
          "id": "b2l2v1",
          "ru": "читая",
          "fa": "در حین خواندن",
          "ipa": "[tʃɪˈtajə]",
          "category": "gerund"
        },
        {
          "id": "b2l2v2",
          "ru": "прочитав",
          "fa": "پس از خواندن",
          "ipa": "[prətʃɪˈtaf]",
          "category": "gerund"
        },
        {
          "id": "b2l2v3",
          "ru": "говоря",
          "fa": "در حین گفتن",
          "ipa": "[ɡəvɐˈrʲa]",
          "category": "gerund"
        },
        {
          "id": "b2l2v4",
          "ru": "сказав",
          "fa": "پس از گفتن",
          "ipa": "[skɐˈzaf]",
          "category": "gerund"
        },
        {
          "id": "b2l2v5",
          "ru": "делая",
          "fa": "در حین انجام",
          "ipa": "[ˈdʲeləjə]",
          "category": "gerund"
        },
        {
          "id": "b2l2v6",
          "ru": "сделав",
          "fa": "پس از انجام",
          "ipa": "[ˈzdʲeləf]",
          "category": "gerund"
        },
        {
          "id": "b2l2v7",
          "ru": "думая",
          "fa": "در حین فکر",
          "ipa": "[ˈduməjə]",
          "category": "gerund"
        },
        {
          "id": "b2l2v8",
          "ru": "улыбаясь",
          "fa": "با لبخند",
          "ipa": "[ʊlɨˈbajəsʲ]",
          "category": "gerund"
        },
        {
          "id": "b2l2v9",
          "ru": "одновременно",
          "fa": "همزمان",
          "ipa": "[ɐdnəvrʲɪˈmʲenːə]",
          "category": "adverbs"
        },
        {
          "id": "b2l2v10",
          "ru": "после",
          "fa": "پس از",
          "ipa": "[ˈposlʲɪ]",
          "category": "grammar"
        },
        {
          "id": "b2l2v11",
          "ru": "во время",
          "fa": "در طول",
          "ipa": "[vɐ ˈvrʲemʲə]",
          "category": "grammar"
        },
        {
          "id": "b2l2v12",
          "ru": "ситуация",
          "fa": "موقعیت",
          "ipa": "[sʲɪtʊˈatsɨjə]",
          "category": "abstract"
        },
        {
          "id": "b2l2v13",
          "ru": "действие",
          "fa": "عمل",
          "ipa": "[ˈdʲejstvʲɪjə]",
          "category": "abstract"
        },
        {
          "id": "b2l2v14",
          "ru": "пример",
          "fa": "مثال",
          "ipa": "[prʲɪˈmʲer]",
          "category": "education"
        },
        {
          "id": "b2l2v15",
          "ru": "сложный",
          "fa": "پیچیده",
          "ipa": "[ˈsloʐnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l2v16",
          "ru": "правильно",
          "fa": "درست",
          "ipa": "[ˈpravʲɪlʲnə]",
          "category": "adverbs"
        }
      ],
      "grammar": {
        "title": "Gerunds (деепричастие)",
        "titleFa": "اسم فعل (деепричастие)",
        "explanation": "اسم فعل عمل همزمان یا مقدم را بیان می‌کند: читая (در حال خواندن)، прочитав (پس از خواندن). فاعل هر دو جمله یکی است.",
        "table": [
          {
            "ru": "Читая, я учусь.",
            "fa": "در حین خواندن یاد می‌گیرم."
          },
          {
            "ru": "Прочитав книгу, он уснул.",
            "fa": "پس از خواندن کتاب خوابید."
          },
          {
            "ru": "Говоря по-русски...",
            "fa": "در حین صحبت روسی..."
          },
          {
            "ru": "Думая о будущем...",
            "fa": "در حال فکر کردن به آینده..."
          }
        ],
        "examples": [
          {
            "ru": "Читая книгу, я пью чай.",
            "fa": "در حال خواندن کتاب چای می‌نوشم."
          },
          {
            "ru": "Сделав работу, он ушёл.",
            "fa": "پس از انجام کار رفت."
          },
          {
            "ru": "Улыбаясь, она сказала: привет!",
            "fa": "با لبخند گفت: سلام!"
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Что ты делаешь?",
            "fa": "چه کار می‌کنی؟"
          },
          {
            "speaker": "Б",
            "ru": "Читая книгу, я слушаю музыку.",
            "fa": "در حال خواندن کتاب موسیقی گوش می‌دهم."
          },
          {
            "speaker": "А",
            "ru": "Одновременно?",
            "fa": "همزمان؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, это возможно.",
            "fa": "بله، ممکن است."
          },
          {
            "speaker": "А",
            "ru": "А после?",
            "fa": "و بعد؟"
          },
          {
            "speaker": "Б",
            "ru": "Прочитав, я пойду гулять.",
            "fa": "پس از خواندن به قدم زدن می‌روم."
          },
          {
            "speaker": "А",
            "ru": "Это сложная ситуация.",
            "fa": "این موقعیت پیچیده‌ای است."
          },
          {
            "speaker": "Б",
            "ru": "Но я делаю всё правильно.",
            "fa": "ولی همه چیز را درست انجام می‌دهم."
          }
        ]
      }
    },
    {
      "id": "b2-u1-l3",
      "title": "Subjunctive",
      "titleFa": "وجه تمنایی (бы / чтобы)",
      "level": "B2",
      "unit": "b2-advanced",
      "vocabulary": [
        {
          "id": "b2l3v1",
          "ru": "чтобы",
          "fa": "تا اینکه/که",
          "ipa": "[ˈʂtobɨ]",
          "category": "subjunctive"
        },
        {
          "id": "b2l3v2",
          "ru": "хотел бы",
          "fa": "می‌خواستم",
          "ipa": "[xɐˈtʲel bɨ]",
          "category": "subjunctive"
        },
        {
          "id": "b2l3v3",
          "ru": "желать",
          "fa": "آرزو کردن",
          "ipa": "[ʐɪˈlatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l3v4",
          "ru": "требовать",
          "fa": "خواستن/مطالبه",
          "ipa": "[ˈtrʲebəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l3v5",
          "ru": "советовать",
          "fa": "توصیه کردن",
          "ipa": "[sɐˈvʲetəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l3v6",
          "ru": "просить",
          "fa": "درخواست کردن",
          "ipa": "[prɐˈsʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l3v7",
          "ru": "возможно",
          "fa": "ممکن",
          "ipa": "[vɐzˈmoʐnə]",
          "category": "adverbs"
        },
        {
          "id": "b2l3v8",
          "ru": "необходимо",
          "fa": "ضروری",
          "ipa": "[nʲɪɐpˈxodʲɪmə]",
          "category": "adverbs"
        },
        {
          "id": "b2l3v9",
          "ru": "важно",
          "fa": "مهم",
          "ipa": "[ˈvaʐnə]",
          "category": "adverbs"
        },
        {
          "id": "b2l3v10",
          "ru": "надеяться",
          "fa": "امیدوار بودن",
          "ipa": "[nɐˈdʲejətsə]",
          "category": "verbs"
        },
        {
          "id": "b2l3v11",
          "ru": "мечтать",
          "fa": "آرزو داشتن",
          "ipa": "[mʲɪtʃˈtatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l3v12",
          "ru": "цель",
          "fa": "هدف",
          "ipa": "[tsɛlʲ]",
          "category": "abstract"
        },
        {
          "id": "b2l3v13",
          "ru": "решение",
          "fa": "تصمیم",
          "ipa": "[rʲɪˈʂenʲɪjə]",
          "category": "abstract"
        },
        {
          "id": "b2l3v14",
          "ru": "будущее",
          "fa": "آینده",
          "ipa": "[ˈbudʊɕːɪjə]",
          "category": "abstract"
        },
        {
          "id": "b2l3v15",
          "ru": "важно отметить",
          "fa": "مهم است که اشاره شود",
          "ipa": "[ˈvaʐnə ɐtmʲɪˈtʲitʲ]",
          "category": "abstract"
        },
        {
          "id": "b2l3v16",
          "ru": "думать",
          "fa": "فکر کردن",
          "ipa": "[ˈdumətʲ]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Subjunctive with чтобы",
        "titleFa": "وجه تمنایی با чтобы",
        "explanation": "برای بیان هدف/آرزو/دستور غیرمستقیم از «чтобы + فعل ماضی» استفاده می‌شود. بعد از «хотеть чтобы» فاعل‌ها متفاوت‌اند.",
        "table": [
          {
            "ru": "Я хочу, чтобы ты пришёл.",
            "fa": "می‌خواهم که بیایی."
          },
          {
            "ru": "Важно, чтобы...",
            "fa": "مهم است که..."
          },
          {
            "ru": "Он просил, чтобы...",
            "fa": "او درخواست کرد که..."
          },
          {
            "ru": "Чтобы решить проблему...",
            "fa": "برای حل مشکل..."
          }
        ],
        "examples": [
          {
            "ru": "Я хочу, чтобы ты был счастлив.",
            "fa": "می‌خواهم که خوشحال باشی."
          },
          {
            "ru": "Необходимо, чтобы все знали.",
            "fa": "ضروری است که همه بدانند."
          },
          {
            "ru": "Он посоветовал мне, чтобы я отдохнул.",
            "fa": "توصیه کرد که استراحت کنم."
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
            "ru": "Я хочу, чтобы ты пришёл.",
            "fa": "می‌خواهم که بیایی."
          },
          {
            "speaker": "А",
            "ru": "Это возможно?",
            "fa": "ممکن است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, необходимо, чтобы мы встретились.",
            "fa": "بله، ضروری است که همدیگر را ببینیم."
          },
          {
            "speaker": "А",
            "ru": "Какая твоя цель?",
            "fa": "هدفت چیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Чтобы решить проблему.",
            "fa": "تا مشکل را حل کنیم."
          },
          {
            "speaker": "А",
            "ru": "Ты надеешься?",
            "fa": "امیدوار هستی؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, я мечтаю о будущем.",
            "fa": "بله، به آینده امید دارم."
          }
        ]
      }
    },
    {
      "id": "b2-u1-l4",
      "title": "Formal Writing",
      "titleFa": "نوشتار رسمی",
      "level": "B2",
      "unit": "b2-writing",
      "vocabulary": [
        {
          "id": "b2l4v1",
          "ru": "уважаемый",
          "fa": "محترم",
          "ipa": "[ʊvɐˈʐajɪmɨj]",
          "category": "formal"
        },
        {
          "id": "b2l4v2",
          "ru": "обращение",
          "fa": "خطاب",
          "ipa": "[ɐbrɐˈɕːenʲɪjə]",
          "category": "formal"
        },
        {
          "id": "b2l4v3",
          "ru": "сообщаю",
          "fa": "اطلاع می‌دهم",
          "ipa": "[səɐpˈɕːajʊ]",
          "category": "formal"
        },
        {
          "id": "b2l4v4",
          "ru": "подтверждать",
          "fa": "تأیید کردن",
          "ipa": "[pətvʲɪrʐˈdatʲ]",
          "category": "formal"
        },
        {
          "id": "b2l4v5",
          "ru": "заявление",
          "fa": "درخواست کتبی",
          "ipa": "[zəjɪvˈlʲenʲɪjə]",
          "category": "formal"
        },
        {
          "id": "b2l4v6",
          "ru": "документ",
          "fa": "سند",
          "ipa": "[dəkʊˈmʲent]",
          "category": "formal"
        },
        {
          "id": "b2l4v7",
          "ru": "по поводу",
          "fa": "به‌ mengenai",
          "ipa": "[pɐ ˈpovədʊ]",
          "category": "grammar"
        },
        {
          "id": "b2l4v8",
          "ru": "в связи с",
          "fa": "در ارتباط با",
          "ipa": "[f svʲɪˈzʲi s]",
          "category": "grammar"
        },
        {
          "id": "b2l4v9",
          "ru": "согласно",
          "fa": "طبق",
          "ipa": "[sɐˈɡlasnə]",
          "category": "grammar"
        },
        {
          "id": "b2l4v10",
          "ru": "несмотря на",
          "fa": "با وجود",
          "ipa": "[nʲɪsmɐˈtrʲa na]",
          "category": "grammar"
        },
        {
          "id": "b2l4v11",
          "ru": "вышеуказанный",
          "fa": "مذکور بالا",
          "ipa": "[vɨʂɪʊˈkazənːɨj]",
          "category": "formal"
        },
        {
          "id": "b2l4v12",
          "ru": "предоставить",
          "fa": "ارائه دادن",
          "ipa": "[prʲɪdɐˈstavʲɪtʲ]",
          "category": "formal"
        },
        {
          "id": "b2l4v13",
          "ru": "срок",
          "fa": "مهلت",
          "ipa": "[srok]",
          "category": "formal"
        },
        {
          "id": "b2l4v14",
          "ru": "подпись",
          "fa": "امضا",
          "ipa": "[ˈpodpʲɪsʲ]",
          "category": "formal"
        },
        {
          "id": "b2l4v15",
          "ru": "с уважением",
          "fa": "با احترام",
          "ipa": "[s ʊvɐˈʐenʲɪjəm]",
          "category": "formal"
        },
        {
          "id": "b2l4v16",
          "ru": "прошу",
          "fa": "خواهش می‌کنم",
          "ipa": "[prɐˈʂu]",
          "category": "formal"
        }
      ],
      "grammar": {
        "title": "Formal letters & documents",
        "titleFa": "نامه‌ها و اسناد رسمی",
        "explanation": "نوشتار رسمی از ساختارهای خاص استفاده می‌کند: обращение (خطاب)، сообщаю (اطلاع می‌دهم)، согласно (طبق)، в связи с (در ارتباط با).",
        "table": [
          {
            "ru": "Уважаемый Иван!",
            "fa": "محترم ایوان!"
          },
          {
            "ru": "Сообщаю, что...",
            "fa": "اطلاع می‌دهم که..."
          },
          {
            "ru": "Согласно документу...",
            "fa": "طبق سند..."
          },
          {
            "ru": "С уважением, ...",
            "fa": "با احترام، ..."
          }
        ],
        "examples": [
          {
            "ru": "Уважаемый господин!",
            "fa": "آقای محترم!"
          },
          {
            "ru": "В связи с этим сообщаю...",
            "fa": "در این رابطه اطلاع می‌دهم..."
          },
          {
            "ru": "Согласно срока, прошу ответить.",
            "fa": "طبق مهلت، خواهش می‌کنم پاسخ دهید."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Вы получили документ?",
            "fa": "سند را دریافت کردید؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, подтверждаю.",
            "fa": "بله، تأیید می‌کنم."
          },
          {
            "speaker": "А",
            "ru": "В связи с чем заявление?",
            "fa": "درخواست به چه دلیل است؟"
          },
          {
            "speaker": "Б",
            "ru": "По поводу проекта.",
            "fa": "در رابطه با پروژه."
          },
          {
            "speaker": "А",
            "ru": "Согласно срока?",
            "fa": "طبق مهلت؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, несмотря на трудности.",
            "fa": "بله، با وجود دشواری‌ها."
          },
          {
            "speaker": "А",
            "ru": "Нужна подпись?",
            "fa": "امضا لازم است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, с уважением.",
            "fa": "بله، با احترام."
          }
        ]
      }
    },
    {
      "id": "b2-u2-l5",
      "title": "Complex Sentences",
      "titleFa": "جملات مرکب",
      "level": "B2",
      "unit": "b2-syntax",
      "vocabulary": [
        {
          "id": "b2l5v1",
          "ru": "который",
          "fa": "که",
          "ipa": "[kɐˈtorɨj]",
          "category": "syntax"
        },
        {
          "id": "b2l5v2",
          "ru": "потому что",
          "fa": "زیرا",
          "ipa": "[pətɐˈmu ʂto]",
          "category": "syntax"
        },
        {
          "id": "b2l5v3",
          "ru": "если",
          "fa": "اگر",
          "ipa": "[ˈjesʲlʲɪ]",
          "category": "syntax"
        },
        {
          "id": "b2l5v4",
          "ru": "хотя",
          "fa": "هرچند",
          "ipa": "[xɐˈtʲa]",
          "category": "syntax"
        },
        {
          "id": "b2l5v5",
          "ru": "чтобы",
          "fa": "تا اینکه",
          "ipa": "[ˈʂtobɨ]",
          "category": "syntax"
        },
        {
          "id": "b2l5v6",
          "ru": "поскольку",
          "fa": "از آنجا که",
          "ipa": "[pɐˈskolʲkʊ]",
          "category": "syntax"
        },
        {
          "id": "b2l5v7",
          "ru": "однако",
          "fa": "با این حال",
          "ipa": "[ɐdˈnakə]",
          "category": "syntax"
        },
        {
          "id": "b2l5v8",
          "ru": "тогда как",
          "fa": "در حالی که",
          "ipa": "[tɐɡˈda kak]",
          "category": "syntax"
        },
        {
          "id": "b2l5v9",
          "ru": "в то время как",
          "fa": "در همان زمان که",
          "ipa": "[f tɐ ˈvrʲemʲə kak]",
          "category": "syntax"
        },
        {
          "id": "b2l5v10",
          "ru": "следовательно",
          "fa": "در نتیجه",
          "ipa": "[ˈslʲedəvətʲɪlʲnə]",
          "category": "syntax"
        },
        {
          "id": "b2l5v11",
          "ru": "таким образом",
          "fa": "به این ترتیب",
          "ipa": "[tɐˈkʲim ˈobrəzəm]",
          "category": "syntax"
        },
        {
          "id": "b2l5v12",
          "ru": "кроме того",
          "fa": "علاوه بر این",
          "ipa": "[ˈkromʲɪ tɐvˈo]",
          "category": "syntax"
        },
        {
          "id": "b2l5v13",
          "ru": "вследствие",
          "fa": "در نتیجهٔ",
          "ipa": "[ˈfslʲetstvʲɪjə]",
          "category": "syntax"
        },
        {
          "id": "b2l5v14",
          "ru": "обусловленный",
          "fa": "مشروط",
          "ipa": "[ɐbʊˈslovlʲɪnːɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l5v15",
          "ru": "следствие",
          "fa": "نتیجه",
          "ipa": "[ˈslʲetstvʲɪjə]",
          "category": "abstract"
        },
        {
          "id": "b2l5v16",
          "ru": "причина",
          "fa": "علت",
          "ipa": "[prʲɪˈtʃʲinə]",
          "category": "abstract"
        }
      ],
      "grammar": {
        "title": "Complex & compound sentences",
        "titleFa": "جملات مرکب و پیچیده",
        "explanation": "جملات مرکب با حروف ربط ساخته می‌شوند: который (که)، потому что (زیرا)، хотя (هرچند)، если (اگر). ساختار استدلال رسمی: следовательно، таким образом.",
        "table": [
          {
            "ru": "Дом, который стоит здесь...",
            "fa": "خانه‌ای که اینجاست..."
          },
          {
            "ru": "Хотя было поздно, ...",
            "fa": "هرچند دیر بود، ..."
          },
          {
            "ru": "Если пойдёт дождь, ...",
            "fa": "اگر باران بیاید، ..."
          },
          {
            "ru": "Следовательно, это верно.",
            "fa": "در نتیجه، این درست است."
          }
        ],
        "examples": [
          {
            "ru": "Я знаю человека, который живёт здесь.",
            "fa": "کسی را می‌شناسم که اینجا زندگی می‌کند."
          },
          {
            "ru": "Хотя было трудно, мы закончили.",
            "fa": "هرچند دشوار بود، تمام کردیم."
          },
          {
            "ru": "Таким образом, проблема решена.",
            "fa": "به این ترتیب مشکل حل شد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Кто этот человек?",
            "fa": "این شخص کیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Это тот, который живёт здесь.",
            "fa": "این همان کسی است که اینجا زندگی می‌کند."
          },
          {
            "speaker": "А",
            "ru": "Почему он здесь?",
            "fa": "چرا او اینجاست؟"
          },
          {
            "speaker": "Б",
            "ru": "Потому что он работает здесь.",
            "fa": "چون اینجا کار می‌کند."
          },
          {
            "speaker": "А",
            "ru": "Хотя это трудно?",
            "fa": "هرچند سخت است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, однако он справляется.",
            "fa": "بله، با این حال از عهده برمی‌آید."
          },
          {
            "speaker": "А",
            "ru": "Какой вывод?",
            "fa": "چه نتیجه‌ای؟"
          },
          {
            "speaker": "Б",
            "ru": "Таким образом, всё хорошо.",
            "fa": "به این ترتیب همه چیز خوب است."
          }
        ]
      }
    },
    {
      "id": "b2-u2-l6",
      "title": "Academic Russian",
      "titleFa": "زبان آکادمیک",
      "level": "B2",
      "unit": "b2-academic",
      "vocabulary": [
        {
          "id": "b2l6v1",
          "ru": "исследование",
          "fa": "پژوهش",
          "ipa": "[ɪslʲˈedəvənʲɪjə]",
          "category": "academic"
        },
        {
          "id": "b2l6v2",
          "ru": "гипотеза",
          "fa": "فرضیه",
          "ipa": "[ɡʲɪˈpotʲɪzə]",
          "category": "academic"
        },
        {
          "id": "b2l6v3",
          "ru": "теория",
          "fa": "نظریه",
          "ipa": "[tʲɪˈorʲɪjə]",
          "category": "academic"
        },
        {
          "id": "b2l6v4",
          "ru": "анализ",
          "fa": "تحلیل",
          "ipa": "[ɐˈnalʲɪs]",
          "category": "academic"
        },
        {
          "id": "b2l6v5",
          "ru": "вывод",
          "fa": "نتیجه‌گیری",
          "ipa": "[ˈvɨvət]",
          "category": "academic"
        },
        {
          "id": "b2l6v6",
          "ru": "доказательство",
          "fa": "مدرک",
          "ipa": "[dəkɐˈzatʲɪlʲstvə]",
          "category": "academic"
        },
        {
          "id": "b2l6v7",
          "ru": "метод",
          "fa": "روش",
          "ipa": "[ˈmʲetət]",
          "category": "academic"
        },
        {
          "id": "b2l6v8",
          "ru": "данные",
          "fa": "داده‌ها",
          "ipa": "[ˈdanːɨjə]",
          "category": "academic"
        },
        {
          "id": "b2l6v9",
          "ru": "результат",
          "fa": "نتیجه",
          "ipa": "[rʲɪzʊlʲˈtat]",
          "category": "academic"
        },
        {
          "id": "b2l6v10",
          "ru": "источник",
          "fa": "منبع",
          "ipa": "[ɪˈtotʃʲnʲɪk]",
          "category": "academic"
        },
        {
          "id": "b2l6v11",
          "ru": "объект",
          "fa": "موضوع",
          "ipa": "[ɐbˈjekt]",
          "category": "academic"
        },
        {
          "id": "b2l6v12",
          "ru": "субъект",
          "fa": "فاعل",
          "ipa": "[sʊbˈjekt]",
          "category": "academic"
        },
        {
          "id": "b2l6v13",
          "ru": "критерий",
          "fa": "معیار",
          "ipa": "[krʲɪˈtʲerʲɪj]",
          "category": "academic"
        },
        {
          "id": "b2l6v14",
          "ru": "контекст",
          "fa": "زمینه",
          "ipa": "[ˈkontʲekst]",
          "category": "academic"
        },
        {
          "id": "b2l6v15",
          "ru": "обосновать",
          "fa": "توجیه کردن",
          "ipa": "[ɐbəsnɐˈvatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l6v16",
          "ru": "исследовать",
          "fa": "بررسی کردن",
          "ipa": "[ɪslʲˈedəvətʲ]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Academic register",
        "titleFa": "سبک آکادمیک",
        "explanation": "زبان آکادمیک از اصطلاحات دقیق و ساختارهای غیرشخصی استفاده می‌کند: «В результате анализа...» (در نتیجهٔ تحلیل...)، «Следует отметить...» (باید اشاره کرد...).",
        "table": [
          {
            "ru": "Следует отметить, что...",
            "fa": "باید اشاره کرد که..."
          },
          {
            "ru": "В результате анализа...",
            "fa": "در نتیجهٔ تحلیل..."
          },
          {
            "ru": "На основании данных...",
            "fa": "بر اساس داده‌ها..."
          },
          {
            "ru": "Данное исследование показывает...",
            "fa": "این پژوهش نشان می‌دهد..."
          }
        ],
        "examples": [
          {
            "ru": "Данное исследование показывает важность метода.",
            "fa": "این پژوهش اهمیت روش را نشان می‌دهد."
          },
          {
            "ru": "На основании анализа можно сделать вывод.",
            "fa": "بر اساس تحلیل می‌توان نتیجه گرفت."
          },
          {
            "ru": "Гипотеза требует доказательства.",
            "fa": "فرضیه نیاز به مدرک دارد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Какова тема исследования?",
            "fa": "موضوع پژوهش چیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Анализ данных.",
            "fa": "تحلیل داده‌ها."
          },
          {
            "speaker": "А",
            "ru": "Какова гипотеза?",
            "fa": "فرضیه چیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Нужно обосновать теорию.",
            "fa": "باید نظریه را توجیه کنیم."
          },
          {
            "speaker": "А",
            "ru": "Есть доказательства?",
            "fa": "مدرکی هست؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, из надёжного источника.",
            "fa": "بله، از منبعی معتبر."
          },
          {
            "speaker": "А",
            "ru": "Какой вывод?",
            "fa": "چه نتیجه‌ای؟"
          },
          {
            "speaker": "Б",
            "ru": "Следует отметить важный результат.",
            "fa": "باید به نتیجهٔ مهمی اشاره کرد."
          }
        ]
      }
    },
    {
      "id": "b2-u2-l7",
      "title": "Literature & Style",
      "titleFa": "ادبیات و سبک",
      "level": "B2",
      "unit": "b2-style",
      "vocabulary": [
        {
          "id": "b2l7v1",
          "ru": "роман",
          "fa": "رمان",
          "ipa": "[rɐˈman]",
          "category": "literature"
        },
        {
          "id": "b2l7v2",
          "ru": "поэт",
          "fa": "شاعر",
          "ipa": "[pɐˈɛt]",
          "category": "literature"
        },
        {
          "id": "b2l7v3",
          "ru": "стих",
          "fa": "شعر/بیت",
          "ipa": "[stʲix]",
          "category": "literature"
        },
        {
          "id": "b2l7v4",
          "ru": "рассказ",
          "fa": "داستان کوتاه",
          "ipa": "[rɐˈskas]",
          "category": "literature"
        },
        {
          "id": "b2l7v5",
          "ru": "герой",
          "fa": "قهرمان",
          "ipa": "[ɡʲɪˈroj]",
          "category": "literature"
        },
        {
          "id": "b2l7v6",
          "ru": "сюжет",
          "fa": "طرح داستان",
          "ipa": "[sʲʊˈʐet]",
          "category": "literature"
        },
        {
          "id": "b2l7v7",
          "ru": "образ",
          "fa": "تصویر/شخصیت",
          "ipa": "[ˈobrəz]",
          "category": "literature"
        },
        {
          "id": "b2l7v8",
          "ru": "стиль",
          "fa": "سبک",
          "ipa": "[stʲilʲ]",
          "category": "literature"
        },
        {
          "id": "b2l7v9",
          "ru": "метафора",
          "fa": "استعاره",
          "ipa": "[mʲɪˈtafərə]",
          "category": "literature"
        },
        {
          "id": "b2l7v10",
          "ru": "смысл",
          "fa": "معنا",
          "ipa": "[smɨsl]",
          "category": "literature"
        },
        {
          "id": "b2l7v11",
          "ru": "автор",
          "fa": "نویسنده",
          "ipa": "[ˈaftər]",
          "category": "literature"
        },
        {
          "id": "b2l7v12",
          "ru": "перевод",
          "fa": "ترجمه",
          "ipa": "[pʲɪrʲɪˈvot]",
          "category": "literature"
        },
        {
          "id": "b2l7v13",
          "ru": "произведение",
          "fa": "اثر",
          "ipa": "[prəɪzvʲɪˈdʲenʲɪjə]",
          "category": "literature"
        },
        {
          "id": "b2l7v14",
          "ru": "глубокий",
          "fa": "عمیق",
          "ipa": "[ɡlʊˈbokʲɪj]",
          "category": "adjectives"
        },
        {
          "id": "b2l7v15",
          "ru": "трогательный",
          "fa": "تأثیرگذار",
          "ipa": "[ˈtroɡətʲɪlʲnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l7v16",
          "ru": "талантливый",
          "fa": "با استعداد",
          "ipa": "[təlɐnˈtlʲivɨj]",
          "category": "adjectives"
        }
      ],
      "grammar": {
        "title": "Literary analysis",
        "titleFa": "تحلیل ادبی",
        "explanation": "برای بحث دربارهٔ ادبیات: образ (شخصیت/تصویر)، сюжет (طرح)، смысл (معنا). جمله‌های توصیفی: «Этот роман глубокий» (این رمان عمیق است).",
        "table": [
          {
            "ru": "главный герой",
            "fa": "قهرمان اصلی"
          },
          {
            "ru": "сюжет романа",
            "fa": "طرح رمان"
          },
          {
            "ru": "смысл произведения",
            "fa": "معنای اثر"
          },
          {
            "ru": "талантливый автор",
            "fa": "نویسندهٔ با استعداد"
          }
        ],
        "examples": [
          {
            "ru": "Этот роман очень глубокий.",
            "fa": "این رمان خیلی عمیق است."
          },
          {
            "ru": "Главный герой — талантливый человек.",
            "fa": "قهرمان اصلی فردی با استعداد است."
          },
          {
            "ru": "Смысл произведения трогательный.",
            "fa": "معنای اثر تأثیرگذار است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Ты читал этот роман?",
            "fa": "این رمان را خوانده‌ای؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, это глубокое произведение.",
            "fa": "بله، اثر عمیقی است."
          },
          {
            "speaker": "А",
            "ru": "Кто главный герой?",
            "fa": "قهرمان اصلی کیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Талантливый поэт.",
            "fa": "شاعری با استعداد."
          },
          {
            "speaker": "А",
            "ru": "Какой сюжет?",
            "fa": "طرح داستان چیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Очень трогательный.",
            "fa": "خیلی تأثیرگذار."
          },
          {
            "speaker": "А",
            "ru": "А стиль?",
            "fa": "و سبک؟"
          },
          {
            "speaker": "Б",
            "ru": "Много метафор.",
            "fa": "پر از استعاره."
          }
        ]
      }
    },
    {
      "id": "b2-u2-l8",
      "title": "Debate & Argument",
      "titleFa": "مناظره و استدلال",
      "level": "B2",
      "unit": "b2-debate",
      "vocabulary": [
        {
          "id": "b2l8v1",
          "ru": "аргумент",
          "fa": "استدلال",
          "ipa": "[ɐrɡʊˈmʲent]",
          "category": "debate"
        },
        {
          "id": "b2l8v2",
          "ru": "точка зрения",
          "fa": "دیدگاه",
          "ipa": "[ˈtotʃkə ˈzrʲenʲɪjə]",
          "category": "debate"
        },
        {
          "id": "b2l8v3",
          "ru": "позиция",
          "fa": "موضع",
          "ipa": "[pɐˈzʲitsɨjə]",
          "category": "debate"
        },
        {
          "id": "b2l8v4",
          "ru": "возражение",
          "fa": "اعتراض",
          "ipa": "[vəzrɐˈʐenʲɪjə]",
          "category": "debate"
        },
        {
          "id": "b2l8v5",
          "ru": "согласие",
          "fa": "توافق",
          "ipa": "[sɐˈɡlasʲɪjə]",
          "category": "debate"
        },
        {
          "id": "b2l8v6",
          "ru": "компромисс",
          "fa": "سازش",
          "ipa": "[kəmprɐˈmʲis]",
          "category": "debate"
        },
        {
          "id": "b2l8v7",
          "ru": "обсуждение",
          "fa": "بحث",
          "ipa": "[ɐbsʊʐˈdʲenʲɪjə]",
          "category": "debate"
        },
        {
          "id": "b2l8v8",
          "ru": "предложение",
          "fa": "پیشنهاد",
          "ipa": "[prʲɪdlɐˈʐenʲɪjə]",
          "category": "debate"
        },
        {
          "id": "b2l8v9",
          "ru": "возразить",
          "fa": "اعتراض کردن",
          "ipa": "[vəzrɐˈzʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l8v10",
          "ru": "доказать",
          "fa": "اثبات کردن",
          "ipa": "[dəkɐˈzatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l8v11",
          "ru": "убедить",
          "fa": "متقاعد کردن",
          "ipa": "[ʊbʲɪˈdʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l8v12",
          "ru": "признать",
          "fa": "پذیرفتن",
          "ipa": "[prʲɪzˈnatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l8v13",
          "ru": "справедливый",
          "fa": "منصفانه",
          "ipa": "[sprəvʲɪdˈlʲivɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l8v14",
          "ru": "объективный",
          "fa": "عینی",
          "ipa": "[ɐbjɪkˈtʲivnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l8v15",
          "ru": "субъективный",
          "fa": "ذهنی",
          "ipa": "[sʊbjɪkˈtʲivnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l8v16",
          "ru": "решительный",
          "fa": "قاطع",
          "ipa": "[rʲɪˈʂɨtʲɪlʲnɨj]",
          "category": "adjectives"
        }
      ],
      "grammar": {
        "title": "Debating & persuading",
        "titleFa": "مناظره و متقاعدسازی",
        "explanation": "در مناظره: аргумент (استدلال)، точка зрения (دیدگاه)، возразить (اعتراض). افعال مهم: доказать (اثبات)، убедить (متقاعد)، признать (پذیرفتن).",
        "table": [
          {
            "ru": "с моей точки зрения",
            "fa": "از دیدگاه من"
          },
          {
            "ru": "хочу возразить",
            "fa": "می‌خواهم اعتراض کنم"
          },
          {
            "ru": "это справедливо",
            "fa": "این منصفانه است"
          },
          {
            "ru": "объективный аргумент",
            "fa": "استدلال عینی"
          }
        ],
        "examples": [
          {
            "ru": "С моей точки зрения, это справедливо.",
            "fa": "از دیدگاه من، این منصفانه است."
          },
          {
            "ru": "Я хочу возразить.",
            "fa": "می‌خواهم اعتراض کنم."
          },
          {
            "ru": "Это объективный аргумент.",
            "fa": "این یک استدلال عینی است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Какова ваша позиция?",
            "fa": "موضع شما چیست؟"
          },
          {
            "speaker": "Б",
            "ru": "С моей точки зрения, это справедливо.",
            "fa": "از دیدگاه من منصفانه است."
          },
          {
            "speaker": "А",
            "ru": "У меня возражение.",
            "fa": "من اعتراض دارم."
          },
          {
            "speaker": "Б",
            "ru": "Можете доказать?",
            "fa": "می‌توانید اثبات کنید؟"
          },
          {
            "speaker": "А",
            "ru": "Да, это объективно.",
            "fa": "بله، این عینی است."
          },
          {
            "speaker": "Б",
            "ru": "Может, компромисс?",
            "fa": "شاید سازش؟"
          },
          {
            "speaker": "А",
            "ru": "Согласие возможно.",
            "fa": "توافق ممکن است."
          },
          {
            "speaker": "Б",
            "ru": "Отличное предложение!",
            "fa": "پیشنهاد عالی!"
          }
        ]
      }
    },
    {
      "id": "c1l1",
      "title": "Participles in Action",
      "titleFa": "صفت‌های فعلی (Причастия)",
      "level": "C1",
      "unit": "c1-syntax",
      "vocabulary": [
        {
          "id": "c1l1v1",
          "ru": "участвовать",
          "fa": "شرکت کردن",
          "ipa": "[ʊˈtʃastvəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l1v2",
          "ru": "интересующийся",
          "fa": "علاقه‌مند",
          "ipa": "[ɪntʲɪrʲɪˈsujʉɕːɪjsʲə]",
          "category": "participles"
        },
        {
          "id": "c1l1v3",
          "ru": "написанный",
          "fa": "نوشته‌شده",
          "ipa": "[nɐˈpʲisənːɨj]",
          "category": "participles"
        },
        {
          "id": "c1l1v4",
          "ru": "прочитанный",
          "fa": "خوانده‌شده",
          "ipa": "[prɐˈtʃitənːɨj]",
          "category": "participles"
        },
        {
          "id": "c1l1v5",
          "ru": "сделанный",
          "fa": "انجام‌شده",
          "ipa": "[ˈzdʲelənːɨj]",
          "category": "participles"
        },
        {
          "id": "c1l1v6",
          "ru": "открывающий",
          "fa": "بازکننده",
          "ipa": "[ɐtkrɨˈvajʉɕːɪj]",
          "category": "participles"
        },
        {
          "id": "c1l1v7",
          "ru": "закрытый",
          "fa": "بسته",
          "ipa": "[zɐˈkrɨtɨj]",
          "category": "participles"
        },
        {
          "id": "c1l1v8",
          "ru": "ведущий",
          "fa": "پیشرو، رهبر",
          "ipa": "[vʲɪˈduɕːɪj]",
          "category": "participles"
        },
        {
          "id": "c1l1v9",
          "ru": "подходящий",
          "fa": "مناسب",
          "ipa": "[pədxɐˈdʲæɕːɪj]",
          "category": "adjectives"
        },
        {
          "id": "c1l1v10",
          "ru": "выдающийся",
          "fa": "برجسته",
          "ipa": "[vɨdɐˈjʉɕːɪjsʲə]",
          "category": "adjectives"
        },
        {
          "id": "c1l1v11",
          "ru": "зависящий",
          "fa": "وابسته",
          "ipa": "[zɐˈvʲisʲɪɕːɪj]",
          "category": "participles"
        },
        {
          "id": "c1l1v12",
          "ru": "сложившийся",
          "fa": "شکل‌گرفته",
          "ipa": "[slɐˈʐɨfʂɨjsʲə]",
          "category": "participles"
        },
        {
          "id": "c1l1v13",
          "ru": "соответствующий",
          "fa": "مطابق، شایسته",
          "ipa": "[sɐɐtˈvʲetstvujʉɕːɪj]",
          "category": "adjectives"
        },
        {
          "id": "c1l1v14",
          "ru": "предстоящий",
          "fa": "پیش‌رو",
          "ipa": "[prʲɪtstɐˈjæɕːɪj]",
          "category": "adjectives"
        },
        {
          "id": "c1l1v15",
          "ru": "движущий",
          "fa": "محرک",
          "ipa": "[ˈdvʲiʐʉɕːɪj]",
          "category": "participles"
        },
        {
          "id": "c1l1v16",
          "ru": "мыслящий",
          "fa": "اندیشمند",
          "ipa": "[ˈmɨslʲɪɕːɪj]",
          "category": "adjectives"
        }
      ],
      "grammar": {
        "title": "Active and passive participles",
        "titleFa": "صفت‌های فعلی فعال و مفعولی",
        "explanation": "Причастие (صفت فعلی) صفتی است که از فعل ساخته می‌شود و مثل صفت صرف می‌شود. فعال حال: پایهٔ فعل + -ущ-/-ющ- (مثل читающий). مفعولی گذشته: -нн- یا -т- (مثل написанный، закрытый). در فارسی معادل «که ... می‌کند» یا «که ... شده» است.",
        "table": [
          {
            "ru": "читающий студент",
            "fa": "دانشجویی که در حال خواندن است"
          },
          {
            "ru": "написанная статья",
            "fa": "مقاله‌ای که نوشته شده است"
          },
          {
            "ru": "сделанная работа",
            "fa": "کاری که انجام شده است"
          },
          {
            "ru": "подходящий момент",
            "fa": "لحظهٔ مناسب"
          }
        ],
        "examples": [
          {
            "ru": "Студент, читающий книгу, сидит у окна.",
            "fa": "دانشجویی که کتاب می‌خواند کنار پنجره نشسته است."
          },
          {
            "ru": "Статья, написанная вчера, очень интересна.",
            "fa": "مقاله‌ای که دیروز نوشته شد بسیار جالب است."
          },
          {
            "ru": "Это выдающееся событие.",
            "fa": "این رویداد برجسته‌ای است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Ты видел статью, написанную нашим коллегой?",
            "fa": "مقاله‌ای را که همکارمان نوشته دیدی؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, это выдающаяся работа.",
            "fa": "بله، این کار برجسته‌ای است."
          },
          {
            "speaker": "А",
            "ru": "Меня интересует подход, применённый в исследовании.",
            "fa": "رویکردی که در پژوهش به کار رفته برایم جالب است."
          },
          {
            "speaker": "Б",
            "ru": "Он очень подходящий для этой темы.",
            "fa": "برای این موضوع بسیار مناسب است."
          },
          {
            "speaker": "А",
            "ru": "Согласен, мыслящий автор сразу заметен.",
            "fa": "موافقم، نویسندهٔ اندیشمند فوراً دیده می‌شود."
          },
          {
            "speaker": "Б",
            "ru": "К тому же тема соответствует требованиям.",
            "fa": "علاوه بر این، موضوع با الزامات مطابقت دارد."
          },
          {
            "speaker": "А",
            "ru": "Предстоящая конференция тоже важна.",
            "fa": "کنفرانس پیش‌رو هم مهم است."
          },
          {
            "speaker": "Б",
            "ru": "Тогда обсудим сложившиеся выводы.",
            "fa": "پس نتیجه‌گیری‌های شکل‌گرفته را بحث کنیم."
          }
        ]
      }
    },
    {
      "id": "c1l2",
      "title": "Gerunds and Simultaneity",
      "titleFa": "قیدهای فعلی (Деепричастия)",
      "level": "C1",
      "unit": "c1-syntax",
      "vocabulary": [
        {
          "id": "c1l2v1",
          "ru": "деепричастие",
          "fa": "قید فعلی",
          "ipa": "[dʲɪjɪprʲɪˈtʃastʲɪjə]",
          "category": "grammar"
        },
        {
          "id": "c1l2v2",
          "ru": "одновременно",
          "fa": "همزمان",
          "ipa": "[ədnəvrʲɪˈmʲenːə]",
          "category": "adverbs"
        },
        {
          "id": "c1l2v3",
          "ru": "предварительно",
          "fa": "قبلاً، مقدمتاً",
          "ipa": "[prʲɪdvɐˈrʲitʲɪlʲnə]",
          "category": "adverbs"
        },
        {
          "id": "c1l2v4",
          "ru": "обдумывая",
          "fa": "در حال اندیشیدن",
          "ipa": "[ɐbˈdumɨvəjə]",
          "category": "gerunds"
        },
        {
          "id": "c1l2v5",
          "ru": "осознав",
          "fa": "پس از درک کردن",
          "ipa": "[əsɐzˈnaf]",
          "category": "gerunds"
        },
        {
          "id": "c1l2v6",
          "ru": "выслушав",
          "fa": "پس از گوش دادن",
          "ipa": "[ˈvɨslʊʂəf]",
          "category": "gerunds"
        },
        {
          "id": "c1l2v7",
          "ru": "настаивая",
          "fa": "در حال پافشاری",
          "ipa": "[nəstɐˈivəjə]",
          "category": "gerunds"
        },
        {
          "id": "c1l2v8",
          "ru": "учитывая",
          "fa": "با در نظر گرفتن",
          "ipa": "[ʊˈtʃitɨvəjə]",
          "category": "gerunds"
        },
        {
          "id": "c1l2v9",
          "ru": "несмотря на",
          "fa": "با وجود",
          "ipa": "[nʲɪsmɐˈtrʲa nə]",
          "category": "prepositions"
        },
        {
          "id": "c1l2v10",
          "ru": "исходя из",
          "fa": "بر اساس",
          "ipa": "[ɪsxɐˈdʲa iz]",
          "category": "prepositions"
        },
        {
          "id": "c1l2v11",
          "ru": "судя по",
          "fa": "با توجه به",
          "ipa": "[sʊˈdʲa pə]",
          "category": "prepositions"
        },
        {
          "id": "c1l2v12",
          "ru": "противореча",
          "fa": "در حال تناقض",
          "ipa": "[prətʲɪvɐˈrʲetʃə]",
          "category": "gerunds"
        },
        {
          "id": "c1l2v13",
          "ru": "соответственно",
          "fa": "بر این اساس",
          "ipa": "[sɐɐtˈvʲetstvʲɪnːə]",
          "category": "adverbs"
        },
        {
          "id": "c1l2v14",
          "ru": "последовательно",
          "fa": "به‌طور پیوسته",
          "ipa": "[pɐsʲˈlʲedəvətʲɪlʲnə]",
          "category": "adverbs"
        },
        {
          "id": "c1l2v15",
          "ru": "принимая во внимание",
          "fa": "با توجه به",
          "ipa": "[prʲɪnʲɪˈmajə vɐ vnʲɪˈmanʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c1l2v16",
          "ru": "доверять",
          "fa": "اعتماد کردن",
          "ipa": "[dəvʲɪˈrʲatʲ]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Imperfective and perfective gerunds",
        "titleFa": "قید فعلی ناقص و تام",
        "explanation": "Деепричастие (قید فعلی) همزمانی یا تقدم عمل را بیان می‌کند. ناقص با -а/-я (обдумывая، учитывая) = همزمانی. تام با -в/-вши (осознав، выслушав) = عمل مقدم. نکته: فاعل هر دو عمل یکی است و نباید قید را با فاعل متفاوت به کار برد.",
        "table": [
          {
            "ru": "обдумывая решение",
            "fa": "در حال اندیشیدن به تصمیم"
          },
          {
            "ru": "осознав ошибку",
            "fa": "پس از درک اشتباه"
          },
          {
            "ru": "несмотря на трудности",
            "fa": "با وجود دشواری‌ها"
          },
          {
            "ru": "исходя из данных",
            "fa": "بر اساس داده‌ها"
          }
        ],
        "examples": [
          {
            "ru": "Обдумывая вопрос, он молчал.",
            "fa": "در حال اندیشیدن به موضوع، سکوت کرد."
          },
          {
            "ru": "Выслушав меня, она согласилась.",
            "fa": "پس از گوش دادن به من، او موافقت کرد."
          },
          {
            "ru": "Несмотря на дождь, мы пошли гулять.",
            "fa": "با وجود باران، به قدم زدن رفتیم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Учитывая обстоятельства, мы должны подождать.",
            "fa": "با در نظر گرفتن شرایط، باید صبر کنیم."
          },
          {
            "speaker": "Б",
            "ru": "Исходя из данных, риск слишком велик.",
            "fa": "بر اساس داده‌ها، ریسک بیش از حد بالاست."
          },
          {
            "speaker": "А",
            "ru": "Настаивая на своём, ты противоречишь себе.",
            "fa": "با پافشاری بر حرف خودت، با خودت تناقض داری."
          },
          {
            "speaker": "Б",
            "ru": "Осознав это, я изменил решение.",
            "fa": "پس از درک این موضوع، تصمیمم را عوض کردم."
          },
          {
            "speaker": "А",
            "ru": "Судя по всему, ситуация улучшилась.",
            "fa": "با توجه به همه چیز، وضعیت بهتر شده است."
          },
          {
            "speaker": "Б",
            "ru": "Да, действуя последовательно, мы добились успеха.",
            "fa": "بله، با عمل پیوسته به موفقیت رسیدیم."
          },
          {
            "speaker": "А",
            "ru": "Предварительно обдумав всё, начинай работу.",
            "fa": "پس از اندیشیدن مقدماتی به همه چیز، کار را شروع کن."
          },
          {
            "speaker": "Б",
            "ru": "Хорошо, начну завтра, одновременно готовя отчёт.",
            "fa": "باشه، فردا شروع می‌کنم و همزمان گزارش را آماده می‌کنم."
          }
        ]
      }
    },
    {
      "id": "c1l3",
      "title": "Conditionals & Concessives",
      "titleFa": "شرط و تسهیل (حتی اگر، با وجود)",
      "level": "C1",
      "unit": "c1-syntax",
      "vocabulary": [
        {
          "id": "c1l3v1",
          "ru": "условие",
          "fa": "شرط",
          "ipa": "[ʊˈslovʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l3v2",
          "ru": "предположение",
          "fa": "فرض، گمان",
          "ipa": "[prʲɪtpəlɐˈʐenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l3v3",
          "ru": "гипотеза",
          "fa": "فرضیه",
          "ipa": "[ɡʲɪˈpotʲɪzə]",
          "category": "nouns"
        },
        {
          "id": "c1l3v4",
          "ru": "допускать",
          "fa": "فرض کردن، مجاز دانستن",
          "ipa": "[dəpʊˈskatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l3v5",
          "ru": "если бы",
          "fa": "اگر (شرط خیالی)",
          "ipa": "[jɪsʲˈlʲi bɨ]",
          "category": "conjunctions"
        },
        {
          "id": "c1l3v6",
          "ru": "при условии",
          "fa": "به شرط",
          "ipa": "[prʲɪ ʊˈslovʲɪjɪ]",
          "category": "conjunctions"
        },
        {
          "id": "c1l3v7",
          "ru": "только если",
          "fa": "فقط اگر",
          "ipa": "[ˈtolʲkə jɪsʲˈlʲi]",
          "category": "conjunctions"
        },
        {
          "id": "c1l3v8",
          "ru": "даже если",
          "fa": "حتی اگر",
          "ipa": "[ˈdaʐɨ jɪsʲˈlʲi]",
          "category": "conjunctions"
        },
        {
          "id": "c1l3v9",
          "ru": "несмотря на",
          "fa": "با وجود",
          "ipa": "[nʲɪsmɐˈtrʲa nə]",
          "category": "prepositions"
        },
        {
          "id": "c1l3v10",
          "ru": "вопреки",
          "fa": "برخلاف",
          "ipa": "[vɐˈprʲekʲɪ]",
          "category": "prepositions"
        },
        {
          "id": "c1l3v11",
          "ru": "разве",
          "fa": "مگر (کاربرد پرسشی)",
          "ipa": "[rɐzˈvʲe]",
          "category": "particles"
        },
        {
          "id": "c1l3v12",
          "ru": "ведь",
          "fa": "چون، در واقع",
          "ipa": "[vʲetʲ]",
          "category": "particles"
        },
        {
          "id": "c1l3v13",
          "ru": "иначе",
          "fa": "وگرنه، در غیر این صورت",
          "ipa": "[ɪˈnat͡ɕɨ]",
          "category": "adverbs"
        },
        {
          "id": "c1l3v14",
          "ru": "последствие",
          "fa": "پیامد",
          "ipa": "[pəslʲˈet͡sːtːvʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l3v15",
          "ru": "неизбежный",
          "fa": "اجتناب‌ناپذیر",
          "ipa": "[nʲɪɪzbʲɪˈʐnɨj]",
          "category": "adjectives"
        },
        {
          "id": "c1l3v16",
          "ru": "сомневаться",
          "fa": "تردید داشتن",
          "ipa": "[səmnʲɪˈvat͡sə]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Real and unreal conditions",
        "titleFa": "شرط واقعی و خیالی",
        "explanation": "شرط واقعی با «если + настоящее/будущее» می‌سازیم: Если будет время, позвони. شرط خیالی با «если бы + прошедшее» و «бы» در جملهٔ اصلی: Если бы я знал, я бы пришёл. تسهیل می‌گوییم «даже если» و «несмотря на + им. падеж».",
        "table": [
          {
            "ru": "если будет время",
            "fa": "اگر وقت باشد"
          },
          {
            "ru": "если бы я знал",
            "fa": "اگر می‌دانستم"
          },
          {
            "ru": "даже если трудно",
            "fa": "حتی اگر سخت باشد"
          },
          {
            "ru": "вопреки ожиданиям",
            "fa": "برخلاف انتظارات"
          }
        ],
        "examples": [
          {
            "ru": "Если будет время, мы обсудим это.",
            "fa": "اگر وقت باشد، دربارهٔ آن بحث می‌کنیم."
          },
          {
            "ru": "Если бы я знал, я бы пришёл раньше.",
            "fa": "اگر می‌دانستم، زودتر می‌آمدم."
          },
          {
            "ru": "Не давление, а обстоятельство решило вопрос.",
            "fa": "فشار نبود؛ خود شرایط مسئله را روشن کرد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Если оставить вопрос открытым, мы потеряем время.",
            "fa": "اگر موضوع را باز بگذاریم، وقت از دست می‌دهیم."
          },
          {
            "speaker": "Б",
            "ru": "Если бы мы знали заранее, нашли бы решение.",
            "fa": "اگر از قبل می‌دانستیم، راه‌حل پیدا می‌کردیم."
          },
          {
            "speaker": "А",
            "ru": "Только если потерпим, результат будет ценен.",
            "fa": "فقط اگر صبر کنیم، نتیجه ارزشمند خواهد بود."
          },
          {
            "speaker": "Б",
            "ru": "Даже если устанем, закончим проект.",
            "fa": "حتی اگر خسته شویم، پروژه را کامل می‌کنیم."
          },
          {
            "speaker": "А",
            "ru": "Несмотря на риск, стоит попробовать.",
            "fa": "با وجود ریسک، ارزش امتحان کردن را دارد."
          },
          {
            "speaker": "Б",
            "ru": "Вопреки сомнениям, команда согласна.",
            "fa": "برخلاف تردیدها، تیم موافق است."
          },
          {
            "speaker": "А",
            "ru": "Разве это не очевидно?",
            "fa": "مگر این واضح نیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Ведь последствия неизбежны, иначе будет поздно.",
            "fa": "آخر پیامدها اجتناب‌ناپذیرند، وگرنه دیر می‌شود."
          }
        ]
      }
    },
    {
      "id": "c1l4",
      "title": "Passive Voice & Agentless Style",
      "titleFa": "وجه مجهول و سبک بی‌فاعل",
      "level": "C1",
      "unit": "c1-syntax",
      "vocabulary": [
        {
          "id": "c1l4v1",
          "ru": "страдательный залог",
          "fa": "وجه مجهول",
          "ipa": "[strɐˈdatʲɪlʲnɨj zɐˈlok]",
          "category": "grammar"
        },
        {
          "id": "c1l4v2",
          "ru": "строиться",
          "fa": "ساخته شدن",
          "ipa": "[strɐˈit͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v3",
          "ru": "разрабатываться",
          "fa": "توسعه داده شدن",
          "ipa": "[rəzrɐˈbatɨvət͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v4",
          "ru": "исследоваться",
          "fa": "بررسی شدن",
          "ipa": "[ɪsʲˈlʲedəvət͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v5",
          "ru": "рассматриваться",
          "fa": "بررسی شدن، ملاحظه شدن",
          "ipa": "[rəsːˈmatrʲɪvət͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v6",
          "ru": "упоминаться",
          "fa": "ذکر شدن",
          "ipa": "[ʊpʲɪmʲɪˈnat͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v7",
          "ru": "осуществляться",
          "fa": "تحقق یافتن، انجام شدن",
          "ipa": "[əsʊɕːɪstˈvlʲat͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v8",
          "ru": "внедряться",
          "fa": "پیاده‌سازی شدن",
          "ipa": "[vnʲɪˈdrʲat͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v9",
          "ru": "подчёркиваться",
          "fa": "تأکید شدن",
          "ipa": "[pɐtˈtɕɵrkʲɪvət͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v10",
          "ru": "находиться",
          "fa": "قرار داشتن",
          "ipa": "[nəxɐˈdʲit͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v11",
          "ru": "возводиться",
          "fa": "بنا شدن",
          "ipa": "[vəzvɐˈdʲit͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v12",
          "ru": "управляться",
          "fa": "اداره شدن",
          "ipa": "[ʊprɐˈvlʲat͡sːə]",
          "category": "verbs"
        },
        {
          "id": "c1l4v13",
          "ru": "опубликованный",
          "fa": "منتشرشده",
          "ipa": "[əpʊblʲɪˈkovənːɨj]",
          "category": "participles"
        },
        {
          "id": "c1l4v14",
          "ru": "проведённый",
          "fa": "انجام‌شده",
          "ipa": "[prəvʲɪˈdʲɵnːɨj]",
          "category": "participles"
        },
        {
          "id": "c1l4v15",
          "ru": "заказчик",
          "fa": "سفارش‌دهنده",
          "ipa": "[zɐˈkast͡ɕɪk]",
          "category": "nouns"
        },
        {
          "id": "c1l4v16",
          "ru": "исполнитель",
          "fa": "مجری",
          "ipa": "[ɪspɐlˈnʲitʲɪlʲ]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Passive with -ся and short participles",
        "titleFa": "مجهول با -ся و صفت‌های کوتاه",
        "explanation": "مجهول ناقص با افعال -ся ساخته می‌شود: Дом строится (خانه ساخته می‌شود). مجهول تام: быть + صفت مفعولی کوتاه: Статья была написана. در سبک رسمی صفت کوتاه رایج است: Результаты опубликованы، Проект разработан. فاعل با творительный می‌آید: написана учёным.",
        "table": [
          {
            "ru": "дом строится",
            "fa": "خانه ساخته می‌شود"
          },
          {
            "ru": "статья была написана",
            "fa": "مقاله نوشته شد"
          },
          {
            "ru": "проблема рассматривается",
            "fa": "مسئله بررسی می‌شود"
          },
          {
            "ru": "результаты опубликованы",
            "fa": "نتایج منتشر شده‌اند"
          }
        ],
        "examples": [
          {
            "ru": "Статья написана известным учёным.",
            "fa": "مقاله توسط دانشمند مشهوری نوشته شده است."
          },
          {
            "ru": "Данные исследуются уже год.",
            "fa": "داده‌ها یک سال است که بررسی می‌شوند."
          },
          {
            "ru": "Решение было принято вовремя.",
            "fa": "تصمیم به‌موقع گرفته شد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Когда отчёт будет опубликован?",
            "fa": "گزارش کِی منتشر می‌شود؟"
          },
          {
            "speaker": "Б",
            "ru": "Отчёт уже готов, его проверяют.",
            "fa": "گزارش آماده است و بازبینی می‌شود."
          },
          {
            "speaker": "А",
            "ru": "Кем проводятся испытания?",
            "fa": "آزمایش‌ها توسط چه کسی انجام می‌شود؟"
          },
          {
            "speaker": "Б",
            "ru": "Испытания проводятся лабораторией.",
            "fa": "آزمایش‌ها توسط آزمایشگاه انجام می‌شوند."
          },
          {
            "speaker": "А",
            "ru": "Где внедряется новая система?",
            "fa": "سیستم جدید کجا پیاده می‌شود؟"
          },
          {
            "speaker": "Б",
            "ru": "Система внедряется на всех заводах.",
            "fa": "سیستم در همهٔ کارخانه‌ها پیاده‌سازی می‌شود."
          },
          {
            "speaker": "А",
            "ru": "Это подчёркивается в докладе?",
            "fa": "این در گزارش تأکید شده است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, значимость подчёркивается отдельно.",
            "fa": "بله، اهمیت آن جداگانه تأکید می‌شود."
          }
        ]
      }
    },
    {
      "id": "c1l5",
      "title": "Punctuation in Complex Sentences",
      "titleFa": "نشانه‌گذاری در جمله‌های پیچیده",
      "level": "C1",
      "unit": "c1-style",
      "vocabulary": [
        {
          "id": "c1l5v1",
          "ru": "запятая",
          "fa": "ویرگول",
          "ipa": "[zəpʲɪˈtajə]",
          "category": "punctuation"
        },
        {
          "id": "c1l5v2",
          "ru": "точка",
          "fa": "نقطه",
          "ipa": "[ˈtot͡ɕkə]",
          "category": "punctuation"
        },
        {
          "id": "c1l5v3",
          "ru": "точка с запятой",
          "fa": "نقطه‌ویرگول",
          "ipa": "[ˈtot͡ɕkə z zəpʲɪˈtoj]",
          "category": "punctuation"
        },
        {
          "id": "c1l5v4",
          "ru": "двоеточие",
          "fa": "دو نقطه",
          "ipa": "[dvəjɪˈtot͡ɕɪjə]",
          "category": "punctuation"
        },
        {
          "id": "c1l5v5",
          "ru": "тире",
          "fa": "خط تیره",
          "ipa": "[tʲɪˈrɛ]",
          "category": "punctuation"
        },
        {
          "id": "c1l5v6",
          "ru": "кавычки",
          "fa": "گیومه",
          "ipa": "[kɐˈvɨt͡ɕkʲɪ]",
          "category": "punctuation"
        },
        {
          "id": "c1l5v7",
          "ru": "скобки",
          "fa": "پرانتز",
          "ipa": "[ˈskopkʲɪ]",
          "category": "punctuation"
        },
        {
          "id": "c1l5v8",
          "ru": "придаточное",
          "fa": "جملهٔ پیرو",
          "ipa": "[prʲɪˈdatət͡ɕnəjə]",
          "category": "grammar"
        },
        {
          "id": "c1l5v9",
          "ru": "вставка",
          "fa": "درجِ کوتاه در جمله (واژه یا عبارت)",
          "ipa": "[ˈvʲɪstkə]",
          "category": "grammar"
        },
        {
          "id": "c1l5v10",
          "ru": "перенос строки",
          "fa": "ادامهٔ جمله در خط بعد",
          "ipa": "[pʲɪrʲɪˈnos ˈstrəkʲɪ]",
          "category": "grammar"
        },
        {
          "id": "c1l5v11",
          "ru": "чистота",
          "fa": "شفافیت",
          "ipa": "[tɕɪˈstotə]",
          "category": "nouns"
        },
        {
          "id": "c1l5v12",
          "ru": "свободное чтение",
          "fa": "خوانش روان و خوش‌ساخت",
          "ipa": "[sfɐˈbɐdːnəjə ˈt͡ɕːitənʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c1l5v13",
          "ru": "выразительность",
          "fa": "بیانگری، اثر گذاشتن",
          "ipa": "[vɨˈrazʲɪtʲɪlʲnəsʲtʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l5v14",
          "ru": "отсутствие двусмысленности",
          "fa": "تفاهم، عدم ابهام",
          "ipa": "[ɐtsənstvʲɪnʲɪja dvʊsˈmɨsnʲɪsʲtʲɪ]",
          "category": "phrases"
        },
        {
          "id": "c1l5v15",
          "ru": "ссылка на источник",
          "fa": "ارجاع به منبع",
          "ipa": "[sːlʲʲɪkə na ˈistoɕːnʲɪk]",
          "category": "phrases"
        },
        {
          "id": "c1l5v16",
          "ru": "уважение к читателю",
          "fa": "احترام به خواننده",
          "ipa": "[ʊvɐˈʐenʲɪjə k tɕɪˈtatʲɪlʲʊ]",
          "category": "phrases"
        }
      ],
      "grammar": {
        "title": "Dashes, colons and abbreviations",
        "titleFa": "تیره، دو نقطه و کوتاه‌نمایی",
        "explanation": "خط تیره (—) در جملهٔ دوم می‌آید: «Он ушёл — работа осталась». دو نقطه پیش از توضیح یا برشمردن می‌آید: «Причина одна: усталость». در متن آکادمیک کوتاه‌نمایی را در نخستین کاربرد کامل بنویسید: т. е. (то есть), прим. (примечание).",
        "table": [
          {
            "ru": "безусловно — в таком случае",
            "fa": "بی‌گمان — در این صورت"
          },
          {
            "ru": "по-видимому: сорок процентов",
            "fa": "ظاهراً: چهل درصد"
          },
          {
            "ru": "т. е. в отличие от",
            "fa": "یعنی، در برابر"
          },
          {
            "ru": "прим.: два варианта",
            "fa": "نمونه: دو گزینه"
          }
        ],
        "examples": [
          {
            "ru": "Не помогла — надо пойти к врачу.",
            "fa": "به درد نخورد؛ باید به دکتر مراجعه کرد."
          },
          {
            "ru": "Окончательно: после собрания всё ясно.",
            "fa": "وضعیت نهایی: بعد از جلسه همه‌چیز روشن است."
          },
          {
            "ru": "Он ушёл — нам оставалась работа.",
            "fa": "او رفت — کار مانده بود."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Наш текст слишком длинный — надо что-то сократить.",
            "fa": "متن ما خیلی طولانی است؛ باید جایی را کوتاه کنیم."
          },
          {
            "speaker": "Б",
            "ru": "Но не режь главное — оставь основную мысль.",
            "fa": "اما بخش اصلی را حذف نکن؛ ایدهٔ محوری را نگه دار."
          },
          {
            "speaker": "А",
            "ru": "В трёх абзацах не хватает точки с запятой.",
            "fa": "در سه پاراگراف نقطه‌ویرگول کم است."
          },
          {
            "speaker": "Б",
            "ru": "И следи: тире и двоеточие — разные знаки.",
            "fa": "و دقت کن: خط تیره و دو نقطه دو نشانهٔ متفاوت‌اند."
          },
          {
            "speaker": "А",
            "ru": "Подчеркну, что первый абзац — главный.",
            "fa": "تأکید می‌کنم که پاراگراف اول اصلی است."
          },
          {
            "speaker": "Б",
            "ru": "А объём отчёта не должен превышать десять страниц.",
            "fa": "و حجم گزارش نباید از ده صفحه بیشتر شود."
          },
          {
            "speaker": "А",
            "ru": "Если так — остальное уместим в приложение.",
            "fa": "اگر این‌طور است، بقیه را در پیوست جا می‌دهیم."
          },
          {
            "speaker": "Б",
            "ru": "Хорошо: тогда текст станет чище и понятнее.",
            "fa": "خوب است؛ آن‌گاه متن شفاف‌تر و خواناتر می‌شود."
          }
        ]
      }
    },
    {
      "id": "c1l6",
      "title": "Academic Vocabulary & Register",
      "titleFa": "واژگان آکادمیک و سطح زبان",
      "level": "C1",
      "unit": "c1-academic",
      "vocabulary": [
        {
          "id": "c1l6v1",
          "ru": "явление",
          "fa": "پدیده",
          "ipa": "[jɪˈvlʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l6v2",
          "ru": "закономерность",
          "fa": "قاعده/الگوی منظم",
          "ipa": "[zənəmʲɪrnəsʲtʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l6v3",
          "ru": "гипотеза",
          "fa": "فرضیه",
          "ipa": "[ɡʲɪˈpotʲɪzə]",
          "category": "nouns"
        },
        {
          "id": "c1l6v4",
          "ru": "аргументировать",
          "fa": "استدلال کردن",
          "ipa": "[ərɡʊmʲɪntʲɪˈrovətʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l6v5",
          "ru": "подтверждать",
          "fa": "تأیید کردن",
          "ipa": "[pətvʲɪrʐˈdatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l6v6",
          "ru": "опровергать",
          "fa": "رد کردن",
          "ipa": "[əprəvʲɪrɡˈgatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l6v7",
          "ru": "интерпретировать",
          "fa": "تفسیر کردن",
          "ipa": "[ʲɪntʲɪrprʲɪtʲɪˈrovətʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l6v8",
          "ru": "сопоставлять",
          "fa": "مقایسه کردن",
          "ipa": "[səpəstɐˈvlʲatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l6v9",
          "ru": "обосновывать",
          "fa": "مستدل کردن",
          "ipa": "[əbəsnəvɨvətʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l6v10",
          "ru": "выявлять",
          "fa": "آشکار کردن",
          "ipa": "[vɨˈjɪvlʲatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l6v11",
          "ru": "существенный",
          "fa": "مهم، اساسی",
          "ipa": "[sʊʃːɪstʲvʲɪnːɨj]",
          "category": "adjectives"
        },
        {
          "id": "c1l6v12",
          "ru": "достоверный",
          "fa": "قابل‌اعتماد",
          "ipa": "[dəstɐˈvʲɪrnɨj]",
          "category": "adjectives"
        },
        {
          "id": "c1l6v13",
          "ru": "спорный",
          "fa": "بحث‌برانگیز",
          "ipa": "[ˈspornɨj]",
          "category": "adjectives"
        },
        {
          "id": "c1l6v14",
          "ru": "в частности",
          "fa": "به‌ویژه",
          "ipa": "[f tɕɪˈsnəsʲtʲɪ]",
          "category": "phrases"
        },
        {
          "id": "c1l6v15",
          "ru": "в свою очередь",
          "fa": "به‌نوبهٔ خود",
          "ipa": "[f svəjʊ ˈt͡ɕerʲɪdʲ]",
          "category": "phrases"
        },
        {
          "id": "c1l6v16",
          "ru": "тем не менее",
          "fa": "با این حال",
          "ipa": "[tʲɪm nʲɪ ˈmʲenʲɪjə]",
          "category": "phrases"
        }
      ],
      "grammar": {
        "title": "Hedging and academic connectors",
        "titleFa": "احتیاط در بیان و پیوندهای آکادمیک",
        "explanation": "در نوشتار آکادمیک به‌جای قطعیت مطلق از عبارات احتیاطی استفاده کنید: по-видимому، можно предположить, скорее всего, в известной степени. پیوندهای آکадمیک: тем не менее (با این حال), в свою очередь (به‌نوبهٔ خود), в частности (به‌ویژه), таким образом (بدین‌ترتیب).",
        "table": [
          {
            "ru": "по-видимому",
            "fa": "ظاهراً"
          },
          {
            "ru": "можно предположить",
            "fa": "می‌توان فرض کرد"
          },
          {
            "ru": "таким образом",
            "fa": "بدین‌ترتیب"
          },
          {
            "ru": "в известной степени",
            "fa": "تا حدی، تا اندازه‌ای"
          }
        ],
        "examples": [
          {
            "ru": "По-видимому, данная закономерность носит универсальный характер.",
            "fa": "ظاهراً این الگوی منظم ماهیتی جهانی دارد."
          },
          {
            "ru": "Можно предположить, что гипотеза верна.",
            "fa": "می‌توان فرض کرد که فرضیه درست است."
          },
          {
            "ru": "Таким образом, результаты подтверждают вывод.",
            "fa": "بدین‌ترتیب، نتایج نتیجه‌گیری را تأیید می‌کنند."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Как аргументировать основную гипотезу?",
            "fa": "چگونه فرضیهٔ اصلی را مستدل کنیم؟"
          },
          {
            "speaker": "Б",
            "ru": "Сопоставим данные и выявим закономерность.",
            "fa": "داده‌ها را مقایسه می‌کنیم و الگو را آشکار می‌سازیم."
          },
          {
            "speaker": "А",
            "ru": "Достоверны ли источники?",
            "fa": "آیا منابع قابل‌اعتمادند؟"
          },
          {
            "speaker": "Б",
            "ru": "В частности, две работы считаются спорными.",
            "fa": "به‌ویژه دو پژوهش بحث‌برانگیز شمرده می‌شوند."
          },
          {
            "speaker": "А",
            "ru": "Тем не менее основную мысль можно подтвердить.",
            "fa": "با این حال ایدهٔ اصلی را می‌توان تأیید کرد."
          },
          {
            "speaker": "Б",
            "ru": "В свою очередь, это обоснует выводы.",
            "fa": "این به‌نوبهٔ خود نتیجه‌گیری‌ها را مستدل می‌کند."
          },
          {
            "speaker": "А",
            "ru": "Интерпретируй результаты осторожно.",
            "fa": "نتایج را با احتیاط تفسیر کن."
          },
          {
            "speaker": "Б",
            "ru": "Согласен: лучше сказать «по-видимому», чем утверждать.",
            "fa": "موافقم؛ بهتر است بگوییم «ظاهراً» تا این‌که قطعی بگوییم."
          }
        ]
      }
    },
    {
      "id": "c1l7",
      "title": "Relative Clauses & Participial Phrases",
      "titleFa": "جمله‌های پیرو و عبارت‌های وصفی",
      "level": "C1",
      "unit": "c1-style",
      "vocabulary": [
        {
          "id": "c1l7v1",
          "ru": "который",
          "fa": "که (ضمیر موصولی)",
          "ipa": "[kɐˈtorɨj]",
          "category": "grammar"
        },
        {
          "id": "c1l7v2",
          "ru": "которая",
          "fa": "که (مؤنث)",
          "ipa": "[kɐˈtorəjə]",
          "category": "grammar"
        },
        {
          "id": "c1l7v3",
          "ru": "которое",
          "fa": "که (خنثی)",
          "ipa": "[kɐˈtorəjə]",
          "category": "grammar"
        },
        {
          "id": "c1l7v4",
          "ru": "какой",
          "fa": "کدام / چه",
          "ipa": "[kɐˈkoj]",
          "category": "grammar"
        },
        {
          "id": "c1l7v5",
          "ru": "причастный оборот",
          "fa": "عبارت وصفی (با صفت فعلی)",
          "ipa": "[prʲɪˈtɕastnɨj ɐbɐˈrot]",
          "category": "grammar"
        },
        {
          "id": "c1l7v6",
          "ru": "пояснение",
          "fa": "توضیح",
          "ipa": "[pəjɪsʲnʲɪˈnʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l7v7",
          "ru": "уточнение",
          "fa": "دقیق‌سازی",
          "ipa": "[ʊtɐtɕˈnʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l7v8",
          "ru": "упомянутый",
          "fa": "یادشده",
          "ipa": "[ʊpɐˈmʲanʊtɨj]",
          "category": "participles"
        },
        {
          "id": "c1l7v9",
          "ru": "определение",
          "fa": "تعریف، صفت وابسته",
          "ipa": "[əprʲɪdʲɪˈlʲenʲɪjə]",
          "category": "grammar"
        },
        {
          "id": "c1l7v10",
          "ru": "союзное слово",
          "fa": "واژهٔ ربطی",
          "ipa": "[sɐˈjuznəjə ˈslovə]",
          "category": "grammar"
        },
        {
          "id": "c1l7v11",
          "ru": "запятая",
          "fa": "ویرگول",
          "ipa": "[zəpʲɪˈtajə]",
          "category": "punctuation"
        },
        {
          "id": "c1l7v12",
          "ru": "распространять",
          "fa": "گستردن، بسط دادن",
          "ipa": "[rəsprəstrɐˈnʲatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l7v13",
          "ru": "уточнять",
          "fa": "دقیق‌تر کردن",
          "ipa": "[ʊtɐtɕˈnʲatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l7v14",
          "ru": "выделять",
          "fa": "جدا کردن، برجسته کردن",
          "ipa": "[vɨdʲɪˈlʲatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l7v15",
          "ru": "запятая не ставится",
          "fa": "ویرگول گذاشته نمی‌شود",
          "ipa": "[zəpʲɪˈtajə nʲɪ ˈstavʲɪt͡sːə]",
          "category": "phrases"
        },
        {
          "id": "c1l7v16",
          "ru": "главное предложение",
          "fa": "جملهٔ اصلی",
          "ipa": "[ˈɡlavnəjə prʲɪdlɐˈʐenʲɪjə]",
          "category": "grammar"
        }
      ],
      "grammar": {
        "title": "который vs какой; appositive participles",
        "titleFa": "که» وصفی در برابر «کدام»؛ صفت فعلی وصفی",
        "explanation": "برای وصل کردن جملهٔ پیرو به اسمِ مشخص از который استفاده می‌کنیم و صرف آن با اسم پیشین هماهنگ است: книга, которую я читал. «какой» وقتی است که از میان چند گزینه انتخاب می‌کنیم: какой вариант? عبارت وصفی (причастный оборот) جای «که ...» می‌نشیند: статья, написанная вчера = مقاله‌ای که دیروز نوشته شد. در نوشتار رسمی، عبارت وصفی فشرده‌تر و شایسته‌تر است.",
        "table": [
          {
            "ru": "книга, которую я читал",
            "fa": "کتابی که می‌خواندم"
          },
          {
            "ru": "вопрос, который остался",
            "fa": "پرسشی که باقی ماند"
          },
          {
            "ru": "какой вариант выбрать?",
            "fa": "کدام گزینه را انتخاب کنیم؟"
          },
          {
            "ru": "статья, написанная вчера",
            "fa": "مقاله‌ای که دیروز نوشته شد"
          }
        ],
        "examples": [
          {
            "ru": "Этот подход, который предложили коллеги, кажется убедительным.",
            "fa": "این روشی که همکاران پیشنهاد کردند، متقاعدکننده به نظر می‌رسد."
          },
          {
            "ru": "В статье, опубликованной вчера, есть важный вывод.",
            "fa": "در مقاله‌ای که دیروز منتشر شد، نتیجه‌گیری مهمی هست."
          },
          {
            "ru": "Какой вариант выбрать — вопрос спорный.",
            "fa": "کدام گزینه را انتخاب کنیم، موضوعی بحث‌برانگیز است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Какой из предложенных подходов лучше?",
            "fa": "کدام‌یک از روش‌های پیشنهادی بهتر است؟"
          },
          {
            "speaker": "Б",
            "ru": "Тот, который больше соответствует цели.",
            "fa": "همان که با هدف بیشتر هماهنگ است."
          },
          {
            "speaker": "А",
            "ru": "Статья, упомянутая в отчёте, уже вышла?",
            "fa": "مقاله‌ای که در گزارش ذکر شد، منتشر شده است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, статья, написанная нашим коллегой, вышла вчера.",
            "fa": "بله، مقاله‌ای که همکارمان نوشته، دیروز منتشر شد."
          },
          {
            "speaker": "А",
            "ru": "Нужно уточнение: какой именно раздел главный?",
            "fa": "به دقیق‌سازی نیاز داریم: کدام بخش دقیقاً اصلی است؟"
          },
          {
            "speaker": "Б",
            "ru": "Раздел, который содержит выводы, — главный.",
            "fa": "بخشی که نتیجه‌گیری‌ها را دارد، اصلی است."
          },
          {
            "speaker": "А",
            "ru": "Значит, пояснение добавим в приложение?",
            "fa": "پس توضیح را در پیوست اضافه می‌کنیم؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, там оно уместнее, чем в основном тексте.",
            "fa": "بله، آنجا مناسب‌تر از متن اصلی است."
          }
        ]
      }
    },
    {
      "id": "c1l8",
      "title": "Irony, Implicature & Tone",
      "titleFa": "طنز، نکت و نیت ضمنی",
      "level": "C1",
      "unit": "c1-pragmatics",
      "vocabulary": [
        {
          "id": "c1l8v1",
          "ru": "ирония",
          "fa": "کنایه",
          "ipa": "[ɪrɐˈnʲijə]",
          "category": "nouns"
        },
        {
          "id": "c1l8v2",
          "ru": "сарказм",
          "fa": "طعنه",
          "ipa": "[sɐrˈkazm]",
          "category": "nouns"
        },
        {
          "id": "c1l8v3",
          "ru": "в шутку",
          "fa": "به‌شوخی",
          "ipa": "[f ˈʂutkʊ]",
          "category": "phrases"
        },
        {
          "id": "c1l8v4",
          "ru": "всерьёз",
          "fa": "جدی، از ته دل",
          "ipa": "[fsʲɪˈrʲjɵs]",
          "category": "adverbs"
        },
        {
          "id": "c1l8v5",
          "ru": "намёк",
          "fa": "اشارهٔ ضمنی",
          "ipa": "[nɐˈmʲɵk]",
          "category": "nouns"
        },
        {
          "id": "c1l8v6",
          "ru": "подтекст",
          "fa": "متن پنهان، نیت ضمنی",
          "ipa": "[pɐˈtɛkst]",
          "category": "nouns"
        },
        {
          "id": "c1l8v7",
          "ru": "двусмысленно",
          "fa": "دوپهلو",
          "ipa": "[dvʊsˈmɨslʲɪnːə]",
          "category": "adverbs"
        },
        {
          "id": "c1l8v8",
          "ru": "намёком",
          "fa": "به‌طور غیرمستقیم",
          "ipa": "[nɐˈmʲɵkəm]",
          "category": "adverbs"
        },
        {
          "id": "c1l8v9",
          "ru": "неловко",
          "fa": "معذب، ناخوشایند",
          "ipa": "[nʲɪˈɫofkə]",
          "category": "adjectives"
        },
        {
          "id": "c1l8v10",
          "ru": "намекать",
          "fa": "اشاره کردن (غیرمستقیم)",
          "ipa": "[nəmʲɪˈkatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l8v11",
          "ru": "скрытый смысл",
          "fa": "معنای پنهان",
          "ipa": "[ˈskrɨtɨj smɨsɫ]",
          "category": "phrases"
        },
        {
          "id": "c1l8v12",
          "ru": "иронично",
          "fa": "طعنه‌آمیز",
          "ipa": "[ɪrɐˈnʲit͡ɕnə]",
          "category": "adverbs"
        },
        {
          "id": "c1l8v13",
          "ru": "похвала",
          "fa": "ستایش",
          "ipa": "[pɐxˈvaɫə]",
          "category": "nouns"
        },
        {
          "id": "c1l8v14",
          "ru": "неуместный",
          "fa": "بی‌جا، نامناسب",
          "ipa": "[nʲɪʊˈmʲestnɨj]",
          "category": "adjectives"
        },
        {
          "id": "c1l8v15",
          "ru": "недопонимание",
          "fa": "سوءتفاهم",
          "ipa": "[nʲɪdəpənʲɪˈmanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l8v16",
          "ru": "прямота",
          "fa": "رو‌راستی",
          "ipa": "[prʲɪmɐˈta]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Ways to say «between the lines»",
        "titleFa": "بخشید کلمات؛ بیان نیت ضمنی",
        "explanation": "برای بیان نیت ضمنی و طنز از ابزارهایی استفاده می‌کنیم: (۱) تقلیل قطعیت با «впрочем»، «кажется»، «пожалуй»؛ (۲) ستایش ظاهری که طعنه را حمل می‌کند: «прекрасно выглядишь — как всегда»؛ (۳) نام بردن صریح نیت: «это намёк?». توجه: در مکالمهٔ رسمی، «подтекст» و «скрытый смысл» را می‌توان صریح کرد، اما در مکالمهٔ غیررسمی معمولاً فهمیده می‌شود.",
        "table": [
          {
            "ru": "это намёк?",
            "fa": "این اشاره‌ای ضمنی است؟"
          },
          {
            "ru": "говорю серьёзно",
            "fa": "جدی می‌گویم"
          },
          {
            "ru": "скрытый смысл",
            "fa": "معنای پنهان"
          },
          {
            "ru": "прямота лучше намёка",
            "fa": "رو‌راستی بهتر از اشاره است"
          }
        ],
        "examples": [
          {
            "ru": "Прекрасно выглядишь — впрочем, как всегда.",
            "fa": "عالی به نظر می‌رسی — البته مثل همیشه."
          },
          {
            "ru": "Иногда похвала звучит иронично.",
            "fa": "گاهی ستایش طعنه‌آمیز به گوش می‌رسد."
          },
          {
            "ru": "Прямота иногда лучше намёка.",
            "fa": "رو‌راستی گاهی بهتر از اشاره است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Ты сегодня прекрасно выглядишь — впрочем, как всегда.",
            "fa": "امروز عالی به نظر می‌رسی — البته مثل همیشه."
          },
          {
            "speaker": "Б",
            "ru": "Спасибо, но это, кажется, намёк?",
            "fa": "ممنون، اما این ظاهراً یک اشارهٔ ضمنی است؟"
          },
          {
            "speaker": "А",
            "ru": "Вовсе нет, я говорю серьёзно.",
            "fa": "اصلاً نه، جدی می‌گویم."
          },
          {
            "speaker": "Б",
            "ru": "Иногда похвала звучит иронично.",
            "fa": "گاهی ستایش طعنه‌آمیز به گوش می‌رسد."
          },
          {
            "speaker": "А",
            "ru": "В этом есть скрытый смысл, согласен.",
            "fa": "در این یک معنای پنهان هست، قبول دارم."
          },
          {
            "speaker": "Б",
            "ru": "Главное — не обижаться на подтекст.",
            "fa": "مهم این است که از نیت ضمنی دلخور نشویم."
          },
          {
            "speaker": "А",
            "ru": "Иначе получится недопонимание.",
            "fa": "وگرنه سوءتفاهم پیش می‌آید."
          },
          {
            "speaker": "Б",
            "ru": "Да, прямота иногда лучше намёка.",
            "fa": "بله، رو‌راستی گاهی بهتر از اشاره است."
          }
        ]
      }
    },
    {
    "id": "c2l1",
    "title": "Literary Genres & Imagery",
    "titleFa": "ژانرهای ادبی و تصویرسازی",
    "level": "C2",
    "unit": "c2-literature",
    "vocabulary": [
      {
        "id": "c2l1v1",
        "ru": "жанр",
        "fa": "ژانر",
        "ipa": "[ʐanr]",
        "category": "nouns"
      },
      {
        "id": "c2l1v2",
        "ru": "повесть",
        "fa": "داستان بلند",
        "ipa": "[pɐˈvʲesʲtʲ]",
        "category": "nouns"
      },
      {
        "id": "c2l1v3",
        "ru": "роман",
        "fa": "رمان",
        "ipa": "[rɐˈman]",
        "category": "nouns"
      },
      {
        "id": "c2l1v4",
        "ru": "рассказ",
        "fa": "داستان کوتاه",
        "ipa": "[rɐˈskask]",
        "category": "nouns"
      },
      {
        "id": "c2l1v5",
        "ru": "эссе",
        "fa": "جستار",
        "ipa": "[ɛˈsːe]",
        "category": "nouns"
      },
      {
        "id": "c2l1v6",
        "ru": "лирика",
        "fa": "شعر غنایی",
        "ipa": "[ˈlʲirʲɪkə]",
        "category": "nouns"
      },
      {
        "id": "c2l1v7",
        "ru": "эпиграф",
        "fa": "سرلوحه",
        "ipa": "[ˌɛpʲɪˈɡraf]",
        "category": "nouns"
      },
      {
        "id": "c2l1v8",
        "ru": "метафора",
        "fa": "استعاره",
        "ipa": "[mʲɪtəˈforə]",
        "category": "nouns"
      },
      {
        "id": "c2l1v9",
        "ru": "аллегория",
        "fa": "تمثیل",
        "ipa": "[əlʲɪˈɡorʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l1v10",
        "ru": "символ",
        "fa": "نماد",
        "ipa": "[ˈsɨmvəl]",
        "category": "nouns"
      },
      {
        "id": "c2l1v11",
        "ru": "мотив",
        "fa": "مضمون تکرارشونده",
        "ipa": "[mɐˈtʲif]",
        "category": "nouns"
      },
      {
        "id": "c2l1v12",
        "ru": "персонаж",
        "fa": "شخصیت",
        "ipa": "[pʲɪrsɐˈnaʐ]",
        "category": "nouns"
      },
      {
        "id": "c2l1v13",
        "ru": "сюжет",
        "fa": "طرح داستان",
        "ipa": "[sʲʊˈʐet]",
        "category": "nouns"
      },
      {
        "id": "c2l1v14",
        "ru": "стержень сюжета",
        "fa": "محور طرح",
        "ipa": "[ˈstɛrʐənʲ sʊˈʐetə]",
        "category": "phrases"
      },
      {
        "id": "c2l1v15",
        "ru": "вымышленный",
        "fa": "تخیلی",
        "ipa": "[ˈvɨmɨʃlʲɪnːɨj]",
        "category": "adjectives"
      },
      {
        "id": "c2l1v16",
        "ru": "глубокий",
        "fa": "ژرف",
        "ipa": "[ɡlʊˈbokʲɪj]",
        "category": "adjectives"
      }
    ],
    "grammar": {
      "title": "Literary devices and how they frame meaning",
      "titleFa": "شیوه‌های تصویرسازی و کارکردشان در معنا",
      "explanation": "در نقد ادبی، ابزار تصویرسازی (метафора، аллегория، символ) را می‌توان با فعل‌های «работает как»، «создаёт эффект»، «подчёркивает» معرفی کرد. ژانر را با «относится к жанру» یا «написано в жанре» بیان می‌کنیم. برای ارزیابی عمق اثر از «глубокий», «многослойный», «тонкий» استفاده می‌شود.",
      "table": [
        {
          "ru": "это роман в жанре …",
          "fa": "این رمانی در ژانر … است"
        },
        {
          "ru": "метафора работает как …",
          "fa": "استعاره مانند … عمل می‌کند"
        },
        {
          "ru": "создаёт эффект …",
          "fa": "حالتی … ایجاد می‌کند"
        },
        {
          "ru": "многослойный смысл",
          "fa": "معنای چندلایه"
        }
      ],
      "examples": [
        {
          "ru": "Это повесть, в которой символ работает как ключ к смыслу.",
          "fa": "این داستانی است که در آن نماد مانند کلیدی به معنا عمل می‌کند."
        },
        {
          "ru": "Автор использует метафору, чтобы создать эффект одиночества.",
          "fa": "نویسنده از استعاره برای ایجاد حالت تنهایی استفاده می‌کند."
        },
        {
          "ru": "Сюжет многослойный и включает несколько мотивов.",
          "fa": "طرح داستان چندلایه است و چند مضمون را در خود دارد."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "К какому жанру относится это произведение?",
          "fa": "این اثر به چه ژانری تعلق دارد؟"
        },
        {
          "speaker": "Б",
          "ru": "Это повесть с элементами лирики.",
          "fa": "این داستان بلندی با عناصر غنایی است."
        },
        {
          "speaker": "А",
          "ru": "Какой образ несёт главный смысл?",
          "fa": "کدام تصویر معنای اصلی را حمل می‌کند؟"
        },
        {
          "speaker": "Б",
          "ru": "Символ окна — он аллегория свободы.",
          "fa": "نماد پنجره — تمثیلی از آزادی است."
        },
        {
          "speaker": "А",
          "ru": "Сюжет глубокий, много мотивов переплетено.",
          "fa": "طرح ژرف است؛ چند مضمون در هم تنیده‌اند."
        },
        {
          "speaker": "Б",
          "ru": "Персонажи тоже вымышленные, но убедительные.",
          "fa": "شخصیت‌ها هم تخیلی‌اند، اما متقاعدکننده."
        },
        {
          "speaker": "А",
          "ru": "Эпиграф задаёт тон всему тексту.",
          "fa": "سرلوحه لحن کل متن را تعیین می‌کند."
        },
        {
          "speaker": "Б",
          "ru": "Да, это стержень сюжета и его метафора.",
          "fa": "بله، این محور طرح و استعارهٔ آن است."
        }
      ]
    }
  },
    {
    "id": "c2l2",
    "title": "Idioms & Phraseological Units",
    "titleFa": "اصطلاحات و واحدهای عبارتی",
    "level": "C2",
    "unit": "c2-idioms",
    "vocabulary": [
      {
        "id": "c2l2v1",
        "ru": "фразеологизм",
        "fa": "واحد اصطلاحی",
        "ipa": "[frəzʲɪɐlɐˈɡʲizm]",
        "category": "nouns"
      },
      {
        "id": "c2l2v2",
        "ru": "бить баклуши",
        "fa": "وقت تلف کردن",
        "ipa": "[bʲitʲ bɐˈkɫuʂɨ]",
        "category": "idioms"
      },
      {
        "id": "c2l2v3",
        "ru": "водить за нос",
        "fa": "سر کار گذاشتن",
        "ipa": "[vɐˈdʲitʲ zə nos]",
        "category": "idioms"
      },
      {
        "id": "c2l2v4",
        "ru": "как две капли воды",
        "fa": "مثل دو قطره آب (شبیه)",
        "ipa": "[kak dvʲe ˈkablʲɪ vɐˈdɨ]",
        "category": "idioms"
      },
      {
        "id": "c2l2v5",
        "ru": "держать слово",
        "fa": "به قول پای‌بند بودن",
        "ipa": "[dʲɪrˈʐatʲ ˈsɫovə]",
        "category": "idioms"
      },
      {
        "id": "c2l2v6",
        "ru": "на скорую руку",
        "fa": "سرِ دستی",
        "ipa": "[nə skɐˈrujʊ ˈrukʊ]",
        "category": "idioms"
      },
      {
        "id": "c2l2v7",
        "ru": "с глазу на глаз",
        "fa": "چهارچشمی",
        "ipa": "[s ˈɡɫazu nɐ ˈɡɫas]",
        "category": "idioms"
      },
      {
        "id": "c2l2v8",
        "ru": "зарубить на носу",
        "fa": "در خاطر نگه داشتن",
        "ipa": "[zərʊˈbʲitʲ nə nɐˈsu]",
        "category": "idioms"
      },
      {
        "id": "c2l2v9",
        "ru": "прийтись по вкусу",
        "fa": "به سلیقه خوش آمدن",
        "ipa": "[prʲɪjˈtʲisʲ pɐ ˈvkusʊ]",
        "category": "idioms"
      },
      {
        "id": "c2l2v10",
        "ru": "вверх дном",
        "fa": "وارونه، به‌هم‌ریخته",
        "ipa": "[vʲːerx dnom]",
        "category": "idioms"
      },
      {
        "id": "c2l2v11",
        "ru": "из первых уст",
        "fa": "از منبع دست‌اول",
        "ipa": "[ɪz ˈpʲervɨx ust]",
        "category": "idioms"
      },
      {
        "id": "c2l2v12",
        "ru": "в двух словах",
        "fa": "به‌اختصار",
        "ipa": "[v dvux sɫɐˈvax]",
        "category": "phrases"
      },
      {
        "id": "c2l2v13",
        "ru": "иметь в виду",
        "fa": "در نظر داشتن",
        "ipa": "[ɪˈmʲetʲ v vʲɪˈdu]",
        "category": "phrases"
      },
      {
        "id": "c2l2v14",
        "ru": "не в своей тарелке",
        "fa": "معذب، ناخوشایند",
        "ipa": "[nʲɪ f svɐˈjej tərʲɪˈɫkʲe]",
        "category": "idioms"
      },
      {
        "id": "c2l2v15",
        "ru": "ставить точку",
        "fa": "پایان دادن",
        "ipa": "[ˈstavʲɪtʲ ˈtot͡ɕkʊ]",
        "category": "phrases"
      },
      {
        "id": "c2l2v16",
        "ru": "через час по чайной ложке",
        "fa": "خیلی آهسته",
        "ipa": "[ˈt͡ɕerʲɪs t͡ɕas pɐ ˈt͡ɕajnəj ˈɫoʂkʲe]",
        "category": "idioms"
      }
    ],
    "grammar": {
      "title": "Idioms and argumentative register",
      "titleFa": "اصطلاحات و سبک استدلال",
      "explanation": "اصطلاحات را در گفتار رسمی نمی‌توان کلمه‌به‌کلمه ترجمه کرد؛ هر اصطلاح یک واحد معنایی است: «водить за нос» (سر کار گذاشتن) را نمی‌توان با «کشیدن بینی» ترجمه کرد. در نگارش، اصطلاح را در قالبی روشن قرار دهید: «Как говорят, …» یا «Выражение «…» означает…». برای نقل قول مستقیم از «из первых уст» و برای جمع‌بندی از «в двух словах» استفاده کنید.",
      "table": [
        {
          "ru": "бить баклуши",
          "fa": "وقت تلف کردن"
        },
        {
          "ru": "водить за нос",
          "fa": "سر کار گذاشتن"
        },
        {
          "ru": "в двух словах",
          "fa": "به‌اختصار"
        },
        {
          "ru": "рисовать словами",
          "fa": "با کلمات تصویرسازی کردن"
        }
      ],
      "examples": [
        {
          "ru": "В двух словах, проект провалился.",
          "fa": "به‌اختصار، پروژه شکست خورد."
        },
        {
          "ru": "Он держит слово: обещал — сделал.",
          "fa": "او به قولش پای‌بند است: گفت — کرد."
        },
        {
          "ru": "Не стоит бить баклуши перед дедлайном.",
          "fa": "پیش از موعد تحویل ارزش ندارد وقت تلف کنیم."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Говорят, он водил за нос всю команду.",
          "fa": "می‌گویند او تمام تیم را سر کار گذاشته بود."
        },
        {
          "speaker": "Б",
          "ru": "Я слышал об этом из первых уст.",
          "fa": "این را از منبع دست‌اول شنیدم."
        },
        {
          "speaker": "А",
          "ru": "В двух словах — что случилось?",
          "fa": "به‌اختصار — چه شد؟"
        },
        {
          "speaker": "Б",
          "ru": "Сорвал сроки и не держал слово.",
          "fa": "موعدها را عقب انداخت و به قولش پای‌بند نبود."
        },
        {
          "speaker": "А",
          "ru": "Хорошо, что ты всё изложил напрямую.",
          "fa": "خوب است که همه‌چیز را صریح گفتی."
        },
        {
          "speaker": "Б",
          "ru": "Да, эту правду надо запомнить.",
          "fa": "بله، این حقیقت را باید در خاطر نگه داشت."
        },
        {
          "speaker": "А",
          "ru": "Больше не будем бить баклуши.",
          "fa": "دیگر وقت تلف نمی‌کنیم."
        },
        {
          "speaker": "Б",
          "ru": "Согласен, ставим точку в этом деле.",
          "fa": "موافقم؛ در این کار نقطهٔ پایان می‌گذاریم."
        }
      ]
    }
  },
    {
    "id": "c2l3",
    "title": "Formal Correspondence & Legal Register",
    "titleFa": "مکاتبات رسمی و زبان حقوقی",
    "level": "C2",
    "unit": "c2-register",
    "vocabulary": [
      {
        "id": "c2l3v1",
        "ru": "заявление",
        "fa": "درخواست کتبی",
        "ipa": "[zəjɪˈvlʲenʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l3v2",
        "ru": "ходатайство",
        "fa": "استشهاد، تقاضای رسمی",
        "ipa": "[xədɐˈtajstvə]",
        "category": "nouns"
      },
      {
        "id": "c2l3v3",
        "ru": "уведомление",
        "fa": "اطلاعیه",
        "ipa": "[ʊvʲɪdɐmˈlʲenʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l3v4",
        "ru": "предписание",
        "fa": "دستور کتبی",
        "ipa": "[prʲɪtpʲɪˈsanʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l3v5",
        "ru": "постановление",
        "fa": "مصوبه",
        "ipa": "[pəstənɐvˈlʲenʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l3v6",
        "ru": "в соответствии с",
        "fa": "مطابق با",
        "ipa": "[f sɐɐtˈvʲetstvʲɪjɪ s]",
        "category": "prepositions"
      },
      {
        "id": "c2l3v7",
        "ru": "на основании",
        "fa": "بر پایهٔ",
        "ipa": "[nə əsnɐˈvanʲɪjɪ]",
        "category": "prepositions"
      },
      {
        "id": "c2l3v8",
        "ru": "в целях",
        "fa": "به‌منظور",
        "ipa": "[v ˈt͡sɛlʲəx]",
        "category": "prepositions"
      },
      {
        "id": "c2l3v9",
        "ru": "во исполнение",
        "fa": "در اجرای",
        "ipa": "[və ɪspɐlˈnʲenʲɪjə]",
        "category": "prepositions"
      },
      {
        "id": "c2l3v10",
        "ru": "надлежащий",
        "fa": "مقتضی، شایسته",
        "ipa": "[nədlʲɪˈʐaɕːɪj]",
        "category": "adjectives"
      },
      {
        "id": "c2l3v11",
        "ru": "уполномоченный",
        "fa": "دارای اختیار",
        "ipa": "[ʊpəɫnɐˈmot͡ɕɪnːɨj]",
        "category": "adjectives"
      },
      {
        "id": "c2l3v12",
        "ru": "недействительный",
        "fa": "باطل",
        "ipa": "[nʲɪdʲɪjˈstvʲitʲɪlʲnɨj]",
        "category": "adjectives"
      },
      {
        "id": "c2l3v13",
        "ru": "обязательство",
        "fa": "تعهد",
        "ipa": "[əbʲɪˈzatʲɪlʲstvə]",
        "category": "nouns"
      },
      {
        "id": "c2l3v14",
        "ru": "соблюдение",
        "fa": "رعایت",
        "ipa": "[səblʲʊˈdʲenʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l3v15",
        "ru": "расторжение договора",
        "fa": "فسخ قرارداد",
        "ipa": "[rəstərˈʐenʲɪjə dəɡɐˈvorə]",
        "category": "phrases"
      },
      {
        "id": "c2l3v16",
        "ru": "вступать в силу",
        "fa": "لازم‌الاجرا شدن",
        "ipa": "[fstʊˈpatʲ f ˈsʲiɫʊ]",
        "category": "phrases"
      }
    ],
    "grammar": {
      "title": "Nominal style and passive obligations",
      "titleFa": "سبک اسمی و تعهدات مجهول",
      "explanation": "در زبان حقوقی، فعل‌ها به اسم‌های مصدری تبدیل می‌شوند: «осуществлять контроль» → «осуществление контроля». ساخت‌های رایج: «в соответствии с + тв.», «на основании + род.», «в целях + род.», «во исполнение + род.». تعهد با «обязан/обязанность» و مجهولِ بایدی: «должно быть исполнено» بیان می‌شود.",
      "table": [
        {
          "ru": "в соответствии с договором",
          "fa": "مطابق قرارداد"
        },
        {
          "ru": "на основании закона",
          "fa": "بر پایهٔ قانون"
        },
        {
          "ru": "в целях безопасности",
          "fa": "به‌منظور ایمنی"
        },
        {
          "ru": "вступает в силу",
          "fa": "لازم‌الاجرا می‌شود"
        }
      ],
      "examples": [
        {
          "ru": "В соответствии с договором, оплата производится ежемесячно.",
          "fa": "مطابق قرارداد، پرداخت ماهانه انجام می‌شود."
        },
        {
          "ru": "На основании закона решение вступает в силу завтра.",
          "fa": "بر پایهٔ قانون، تصمیم فردا لازم‌الاجرا می‌شود."
        },
        {
          "ru": "Соблюдение сроков обязательно для обеих сторон.",
          "fa": "رعایت موعدها برای هر دو طرف الزامی است."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Мы получили уведомление о расторжении договора.",
          "fa": "ما اطلاعیهٔ فسخ قرارداد را دریافت کردیم."
        },
        {
          "speaker": "Б",
          "ru": "На каком основании оно направлено?",
          "fa": "بر چه پایه‌ای ارسال شده است؟"
        },
        {
          "speaker": "А",
          "ru": "В соответствии с пунктом пять договора.",
          "fa": "مطابق بند پنج قرارداد."
        },
        {
          "speaker": "Б",
          "ru": "Тогда требуется надлежащее оформление.",
          "fa": "در این صورت تشریفات مقتضی لازم است."
        },
        {
          "speaker": "А",
          "ru": "Мы подготовим ходатайство в срок.",
          "fa": "ما استشهاد را به‌موقع آماده می‌کنیم."
        },
        {
          "speaker": "Б",
          "ru": "Соблюдение сроков обязательно.",
          "fa": "رعایت موعدها الزامی است."
        },
        {
          "speaker": "А",
          "ru": "Решение вступает в силу после подписания.",
          "fa": "تصمیم پس از امضا لازم‌الاجرا می‌شود."
        },
        {
          "speaker": "Б",
          "ru": "Без подписи оно недействительно.",
          "fa": "بدون امضا باطل است."
        }
      ]
    }
  },
    {
    "id": "c2l4",
    "title": "Nuance: Particles & Emotional Modality",
    "titleFa": "نوانس: ذرات و وجه‌نمایی احساسی",
    "level": "C2",
    "unit": "c2-nuance",
    "vocabulary": [
      {
        "id": "c2l4v1",
        "ru": "ведь",
        "fa": "آخر، در واقع (تأکید)",
        "ipa": "[vʲetʲ]",
        "category": "particles"
      },
      {
        "id": "c2l4v2",
        "ru": "же",
        "fa": "دیگر، هم (تأکید)",
        "ipa": "[ʐɛ]",
        "category": "particles"
      },
      {
        "id": "c2l4v3",
        "ru": "ли",
        "fa": "آیا (پرسشی)",
        "ipa": "[lʲi]",
        "category": "particles"
      },
      {
        "id": "c2l4v4",
        "ru": "мол",
        "fa": "به‌گفتهٔ (نقل قول)",
        "ipa": "[moɫ]",
        "category": "particles"
      },
      {
        "id": "c2l4v5",
        "ru": "дескать",
        "fa": "ظاهراً، به‌گفته",
        "ipa": "[ˈdʲeskətʲ]",
        "category": "particles"
      },
      {
        "id": "c2l4v6",
        "ru": "разве",
        "fa": "مگر",
        "ipa": "[ˈrazvʲɪ]",
        "category": "particles"
      },
      {
        "id": "c2l4v7",
        "ru": "неужели",
        "fa": "واقعاً؟! (تعجب)",
        "ipa": "[nʲɪʊˈʐelʲɪ]",
        "category": "particles"
      },
      {
        "id": "c2l4v8",
        "ru": "вот",
        "fa": "این هم، دقیقاً (اشاره)",
        "ipa": "[vot]",
        "category": "particles"
      },
      {
        "id": "c2l4v9",
        "ru": "даже",
        "fa": "حتی",
        "ipa": "[ˈdaʐɨ]",
        "category": "particles"
      },
      {
        "id": "c2l4v10",
        "ru": "именно",
        "fa": "همان، دقیقاً",
        "ipa": "[ˈimʲɪn:ə]",
        "category": "particles"
      },
      {
        "id": "c2l4v11",
        "ru": "хоть",
        "fa": "دیگر اینکه، هرچند",
        "ipa": "[xotʲ]",
        "category": "particles"
      },
      {
        "id": "c2l4v12",
        "ru": "просто",
        "fa": "فقط، صرفاً",
        "ipa": "[ˈprostə]",
        "category": "particles"
      },
      {
        "id": "c2l4v13",
        "ru": "словно",
        "fa": "گویی",
        "ipa": "[ˈsɫovnə]",
        "category": "particles"
      },
      {
        "id": "c2l4v14",
        "ru": "будто",
        "fa": "مثل اینکه",
        "ipa": "[ˈbudtə]",
        "category": "particles"
      },
      {
        "id": "c2l4v15",
        "ru": "кажется",
        "fa": "ظاهراً، به‌نظر",
        "ipa": "[ˈkaʐɨt͡sə]",
        "category": "modals"
      },
      {
        "id": "c2l4v16",
        "ru": "пожалуй",
        "fa": "احتمالاً، شاید بهتر باشد",
        "ipa": "[pɐˈʐaɫʊj]",
        "category": "modals"
      }
    ],
    "grammar": {
      "title": "Particles that change the whole sentence",
      "titleFa": "ذراتی که کل جمله را تغییر می‌دهند",
      "explanation": "ذرات در روسی معنای نحوی ندارند، اما نیت گوینده را عوض می‌کنند: «ведь» = یادآوری و توضیح (آخر …)، «же» = تأکید متضاد (ولی دیگر …)، «мол/дескать» = نقل قول با فاصله، «неужели» = تعجب، «хоть» = تسلیم حداقلی. جایگاه ذره در جمله معنا را تغییر می‌دهد: «Он же сказал» (ولی او گفت!) در مقابل «Он сказал же». این ظرافت‌ها را با تکیه و لحن گفتار می‌آموزیم.",
      "table": [
        {
          "ru": "ведь я предупреждал",
          "fa": "آخر من هشدار داده بودم"
        },
        {
          "ru": "он же обещал",
          "fa": "او دیگر قول داده بود"
        },
        {
          "ru": "неужели правда?",
          "fa": "واقعاً درست است؟"
        },
        {
          "ru": "мол, не знал",
          "fa": "به‌گفتهٔ خودش، نمی‌دانست"
        }
      ],
      "examples": [
        {
          "ru": "Ведь я говорил: не спеши!",
          "fa": "آخر گفتم: عجله نکن!"
        },
        {
          "ru": "Неужели ты не помнишь?",
          "fa": "واقعاً یادت نیست؟"
        },
        {
          "ru": "Он, мол, ничего не знал.",
          "fa": "به‌گفتهٔ خودش، هیچ نمی‌دانست."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Ведь мы договаривались о встрече!",
          "fa": "آخر ما برای ملاقات توافق کرده بودیم!"
        },
        {
          "speaker": "Б",
          "ru": "Я же предупредил утром.",
          "fa": "من که صبح هشدار دادم."
        },
        {
          "speaker": "А",
          "ru": "Неужели это было непонятно?",
          "fa": "واقعاً این روشن نبود؟"
        },
        {
          "speaker": "Б",
          "ru": "Мол, письмо отправил — проверь.",
          "fa": "به‌گفتهٔ خودم، نامه را فرستادم — چک کن."
        },
        {
          "speaker": "А",
          "ru": "Разве ты не видел ответ?",
          "fa": "مگر پاسخ را ندیدی؟"
        },
        {
          "speaker": "Б",
          "ru": "Даже не думал, что так выйдет.",
          "fa": "حتی فکر نمی‌کردم این‌طور شود."
        },
        {
          "speaker": "А",
          "ru": "Хоть сейчас всё исправим.",
          "fa": "حداقل حالا همه‌چیز را درست می‌کنیم."
        },
        {
          "speaker": "Б",
          "ru": "Пожалуй, так и сделаем.",
          "fa": "احتمالاً همین کار را می‌کنیم."
        }
      ]
    }
  },
    {
    "id": "c2l5",
    "title": "Synthesis: Argumentative Essay",
    "titleFa": "ترکیب: جستار استدلالی",
    "level": "C2",
    "unit": "c2-synthesis",
    "vocabulary": [
      {
        "id": "c2l5v1",
        "ru": "тезис",
        "fa": "گزارهٔ اصلی، تز",
        "ipa": "[ˈtɛzʲɪs]",
        "category": "nouns"
      },
      {
        "id": "c2l5v2",
        "ru": "аргумент",
        "fa": "استدلال",
        "ipa": "[ərɡʊˈmʲent]",
        "category": "nouns"
      },
      {
        "id": "c2l5v3",
        "ru": "контраргумент",
        "fa": "ضداستدلال",
        "ipa": "[kəntrərɡʊˈmʲent]",
        "category": "nouns"
      },
      {
        "id": "c2l5v4",
        "ru": "вывод",
        "fa": "نتیجه",
        "ipa": "[ˈvɨvət]",
        "category": "nouns"
      },
      {
        "id": "c2l5v5",
        "ru": "структура",
        "fa": "ساختار",
        "ipa": "[strʊkˈturə]",
        "category": "nouns"
      },
      {
        "id": "c2l5v6",
        "ru": "вступление",
        "fa": "مقدمه",
        "ipa": "[fstʊˈplʲenʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l5v7",
        "ru": "заключение",
        "fa": "نتیجه‌گیری",
        "ipa": "[zəklʲʊˈt͡ɕenʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l5v8",
        "ru": "абзац",
        "fa": "پاراگراف",
        "ipa": "[ɐbˈzat͡s]",
        "category": "nouns"
      },
      {
        "id": "c2l5v9",
        "ru": "переход",
        "fa": "گذار (میان بخش‌ها)",
        "ipa": "[pʲɪrʲɪˈxot]",
        "category": "nouns"
      },
      {
        "id": "c2l5v10",
        "ru": "логика",
        "fa": "منطق",
        "ipa": "[ˈɫoɡʲɪkə]",
        "category": "nouns"
      },
      {
        "id": "c2l5v11",
        "ru": "убедительность",
        "fa": "اقناع‌گری",
        "ipa": "[ʊbʲɪˈdʲitʲɪlʲnəsʲtʲ]",
        "category": "nouns"
      },
      {
        "id": "c2l5v12",
        "ru": "противоречие",
        "fa": "تناقض",
        "ipa": "[prətʲɪvɐˈrʲet͡ɕɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l5v13",
        "ru": "уточнить тезис",
        "fa": "تز را دقیق‌تر کردن",
        "ipa": "[ʊtɐt͡ɕˈnʲitʲ ˈtɛzʲɪs]",
        "category": "phrases"
      },
      {
        "id": "c2l5v14",
        "ru": "привести пример",
        "fa": "مثال آوردن",
        "ipa": "[prʲɪvʲɪˈsʲtʲi prʲɪˈmʲer]",
        "category": "phrases"
      },
      {
        "id": "c2l5v15",
        "ru": "подвести итог",
        "fa": "جمع‌بندی کردن",
        "ipa": "[pədvʲɪˈsʲtʲi ɪˈtok]",
        "category": "phrases"
      },
      {
        "id": "c2l5v16",
        "ru": "итак",
        "fa": "پس، بنابراین",
        "ipa": "[ɪˈtak]",
        "category": "conjunctions"
      }
    ],
    "grammar": {
      "title": "Essay skeleton: from thesis to conclusion",
      "titleFa": "اسکلت جستار: از تز تا نتیجه",
      "explanation": "جستار استدلالی سه‌بخشی است: вступление (تز + اهمیت)، основная часть (هر پاراگراف: استدلال + مثال + گذار)، заключение (خلاصهٔ استدلال + نتیجهٔ نهایی). برای گذار از «во-первых»، «во-вторых»، «кроме того»، «однако» استفاده کنید و برای نتیجه‌گیری «таким образом»، «итак»، «подводя итог». هرگز تز را از «противоречие» جدا نگذارید: تناقض را صریح کدگذاری کنید.",
      "table": [
        {
          "ru": "во-первых, во-вторых",
          "fa": "اولاً، ثانیاً"
        },
        {
          "ru": "кроме того",
          "fa": "علاوه بر این"
        },
        {
          "ru": "однако следует признать",
          "fa": "با این حال باید پذیرفت"
        },
        {
          "ru": "подводя итог",
          "fa": "در جمع‌بندی"
        }
      ],
      "examples": [
        {
          "ru": "Во-первых, это экономически выгодно; во-вторых, соответствует закону.",
          "fa": "اولاً، از نظر اقتصادی به‌صرفه است؛ ثانیاً، با قانون مطابقت دارد."
        },
        {
          "ru": "Однако следует признать контраргумент.",
          "fa": "با این حال باید ضداستدلال را پذیرفت."
        },
        {
          "ru": "Подводя итог, тезис подтверждён.",
          "fa": "در جمع‌بندی، تز تأیید می‌شود."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "С чего начнём вступление?",
          "fa": "مقدمه را با چه شروع کنیم؟"
        },
        {
          "speaker": "Б",
          "ru": "Сначала уточним тезис.",
          "fa": "اول تز را دقیق‌تر می‌کنیم."
        },
        {
          "speaker": "А",
          "ru": "Во-вторых, приведём пример.",
          "fa": "دوم، مثالی می‌آوریم."
        },
        {
          "speaker": "Б",
          "ru": "Кроме того, нужен контраргумент.",
          "fa": "علاوه بر این، ضداستدلال لازم است."
        },
        {
          "speaker": "А",
          "ru": "Однако контраргумент не разрушает логику.",
          "fa": "با این حال ضداستدلال منطق را نمی‌شکند."
        },
        {
          "speaker": "Б",
          "ru": "Подводя итог, подведём итог кратко.",
          "fa": "در جمع‌بندی، نتیجه را کوتاه بیان می‌کنیم."
        },
        {
          "speaker": "А",
          "ru": "И свяжи абзацы переходами.",
          "fa": "و پاراگراف‌ها را با گذارها پیوند بده."
        },
        {
          "speaker": "Б",
          "ru": "Итак, структура убедительная.",
          "fa": "پس، ساختار متقاعدکننده است."
        }
      ]
    }
  },
    {
    "id": "c2l6",
    "title": "Specialized Texts: Science & Technology",
    "titleFa": "متون تخصصی: علم و فناوری",
    "level": "C2",
    "unit": "c2-specialized",
    "vocabulary": [
      {
        "id": "c2l6v1",
        "ru": "исследование",
        "fa": "پژوهش",
        "ipa": "[ɪsːlʲˈedəvənʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l6v2",
        "ru": "эксперимент",
        "fa": "آزمایش",
        "ipa": "[ɛkspʲɪrʲɪˈmʲent]",
        "category": "nouns"
      },
      {
        "id": "c2l6v3",
        "ru": "методология",
        "fa": "روش‌شناسی",
        "ipa": "[mʲɪtədɐˈɫoɡʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l6v4",
        "ru": "выборка",
        "fa": "نمونه (آماری)",
        "ipa": "[ˈvɨbərkə]",
        "category": "nouns"
      },
      {
        "id": "c2l6v5",
        "ru": "показатель",
        "fa": "شاخص",
        "ipa": "[pəkɐˈzatʲɪlʲ]",
        "category": "nouns"
      },
      {
        "id": "c2l6v6",
        "ru": "корреляция",
        "fa": "همبستگی",
        "ipa": "[kərʲɪˈlʲat͡sɨjə]",
        "category": "nouns"
      },
      {
        "id": "c2l6v7",
        "ru": "закономерность",
        "fa": "قاعده‌مندی",
        "ipa": "[zəkənɐˈmʲernəsʲtʲ]",
        "category": "nouns"
      },
      {
        "id": "c2l6v8",
        "ru": "воспроизводимость",
        "fa": "تکرارپذیری",
        "ipa": "[vəsprəɪzvɐˈdʲiməsʲtʲ]",
        "category": "nouns"
      },
      {
        "id": "c2l6v9",
        "ru": "достоверность",
        "fa": "اعتبار",
        "ipa": "[dəstɐˈvʲernəsʲtʲ]",
        "category": "nouns"
      },
      {
        "id": "c2l6v10",
        "ru": "внедрение",
        "fa": "پیاده‌سازی",
        "ipa": "[vnʲɪˈdrʲenʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l6v11",
        "ru": "прототип",
        "fa": "نمونهٔ اولیه",
        "ipa": "[prətɐˈtʲip]",
        "category": "nouns"
      },
      {
        "id": "c2l6v12",
        "ru": "алгоритм",
        "fa": "الگوریتم",
        "ipa": "[əɫɡɐˈrʲitm]",
        "category": "nouns"
      },
      {
        "id": "c2l6v13",
        "ru": "наблюдаемый",
        "fa": "قابل مشاهده",
        "ipa": "[nəblʲʊˈdajɪmɨj]",
        "category": "adjectives"
      },
      {
        "id": "c2l6v14",
        "ru": "статистически значимый",
        "fa": "از نظر آماری معنادار",
        "ipa": "[stətʲɪˈstʲit͡ɕɪskʲɪ znɐˈt͡ɕimɨj]",
        "category": "phrases"
      },
      {
        "id": "c2l6v15",
        "ru": "воспроизвести результат",
        "fa": "نتیجه را تکرار کردن",
        "ipa": "[vəsprəɪzvʲɪˈsʲtʲi rʲɪzʊlʲˈtat]",
        "category": "phrases"
      },
      {
        "id": "c2l6v16",
        "ru": "на основе данных",
        "fa": "بر پایهٔ داده‌ها",
        "ipa": "[nə ɐsˈnovʲɪ ˈdanːɨx]",
        "category": "phrases"
      }
    ],
    "grammar": {
      "title": "Hedged scientific claims",
      "titleFa": "ادعاهای علمی با احتیاط",
      "explanation": "در متون علمی، ادعاها را با احتیاط بیان کنید: «данные указывают на…»، «можно предположить», «в определённой степени». نتایج را با «статистически значимый» توصیف کنید، نه «اثبات‌شده». برای روش: «на основе данных», «с использованием метода». در نتیجه‌گیری از «полученные результаты позволяют заключить» استفاده کنید.",
      "table": [
        {
          "ru": "данные указывают на",
          "fa": "داده‌ها حاکی از آن است که"
        },
        {
          "ru": "статистически значимый",
          "fa": "از نظر آماری معنادار"
        },
        {
          "ru": "полученные результаты",
          "fa": "نتایج به‌دست‌آمده"
        },
        {
          "ru": "позволяют заключить",
          "fa": "اجازه می‌دهند نتیجه بگیریم"
        }
      ],
      "examples": [
        {
          "ru": "Данные указывают на устойчивую корреляцию.",
          "fa": "داده‌ها حاکی از همبستگی پایدارند."
        },
        {
          "ru": "Полученные результаты позволяют заключить, что эффект значим.",
          "fa": "نتایج به‌دست‌آمده اجازه می‌دهند نتیجه بگیریم که اثر معنادار است."
        },
        {
          "ru": "На основе данных построена модель.",
          "fa": "بر پایهٔ داده‌ها مدلی ساخته شده است."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Какова методология исследования?",
          "fa": "روش‌شناسی پژوهش چیست؟"
        },
        {
          "speaker": "Б",
          "ru": "Выборка репрезентативна, метод стандартный.",
          "fa": "نمونه نماینده است و روش استاندارد."
        },
        {
          "speaker": "А",
          "ru": "Показатель статистически значимый?",
          "fa": "شاخص از نظر آماری معنادار است؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, корреляция значима, но нужна воспроизводимость.",
          "fa": "بله، همبستگی معنادار است، اما تکرارپذیری لازم است."
        },
        {
          "speaker": "А",
          "ru": "Можно воспроизвести результат?",
          "fa": "می‌توان نتیجه را تکرار کرد؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, на основе данных всё прозрачно.",
          "fa": "بله، بر پایهٔ داده‌ها همه‌چیز شفاف است."
        },
        {
          "speaker": "А",
          "ru": "Тогда можно говорить о достоверности.",
          "fa": "پس می‌توان از اعتبار سخن گفت."
        },
        {
          "speaker": "Б",
          "ru": "Скорее, о высокой вероятности.",
          "fa": "به‌احتمال بیشتر، از احتمال بالا."
        }
      ]
    }
  },
    {
    "id": "c2l7",
    "title": "Media, Bias & Public Discourse",
    "titleFa": "رسانه، سوگیری و گفتمان عمومی",
    "level": "C2",
    "unit": "c2-media",
    "vocabulary": [
      {
        "id": "c2l7v1",
        "ru": "дискурс",
        "fa": "گفتمان",
        "ipa": "[ˈdʲiskʊrs]",
        "category": "nouns"
      },
      {
        "id": "c2l7v2",
        "ru": "повестка дня",
        "fa": "دستور کار رسانه",
        "ipa": "[pɐˈvʲestkə ˈdnʲæ]",
        "category": "nouns"
      },
      {
        "id": "c2l7v3",
        "ru": "освещение",
        "fa": "پوشش خبری",
        "ipa": "[ɐˈsʲvʲeʂʲɪnʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l7v4",
        "ru": "искажение",
        "fa": "تحریف",
        "ipa": "[ɪskɐˈʐenʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l7v5",
        "ru": "поляризация",
        "fa": "قطبی‌سازی",
        "ipa": "[pəlʲɪrʲɪˈzat͡sɨjə]",
        "category": "nouns"
      },
      {
        "id": "c2l7v6",
        "ru": "манипуляция",
        "fa": "دستکاری ذهنی",
        "ipa": "[mənʲɪpʊˈlʲat͡sɨjə]",
        "category": "nouns"
      },
      {
        "id": "c2l7v7",
        "ru": "сенсационный",
        "fa": "حساسیتی",
        "ipa": "[sʲɪnsɐt͡sɪˈonːɨj]",
        "category": "adjectives"
      },
      {
        "id": "c2l7v8",
        "ru": "объективность",
        "fa": "بی‌طرفی",
        "ipa": "[əbjʲɪkˈtʲivnəsʲtʲ]",
        "category": "nouns"
      },
      {
        "id": "c2l7v9",
        "ru": "источник информации",
        "fa": "منبع اطلاعات",
        "ipa": "[ˈɪstoɕnʲɪk ɪnfɐrmɐˈt͡sɨjɪ]",
        "category": "phrases"
      },
      {
        "id": "c2l7v10",
        "ru": "проверить факты",
        "fa": "صحت‌سنجی کردن",
        "ipa": "[prəvʲɪˈrʲitʲ ˈfaktɨ]",
        "category": "phrases"
      },
      {
        "id": "c2l7v11",
        "ru": "заявление для прессы",
        "fa": "بیانیه مطبوعاتی",
        "ipa": "[zəjɪˈvlʲenʲɪjə dlʲɪ ˈprʲesːɨ]",
        "category": "phrases"
      },
      {
        "id": "c2l7v12",
        "ru": "общественное мнение",
        "fa": "افکار عمومی",
        "ipa": "[ɐpɕːɪstvʲɪˈnːəjə ˈmnʲenʲɪjə]",
        "category": "phrases"
      },
      {
        "id": "c2l7v13",
        "ru": "публицистика",
        "fa": "روزنامه‌نگاری تحلیلی",
        "ipa": "[pʊblʲɪˈt͡sɪstʲɪkə]",
        "category": "nouns"
      },
      {
        "id": "c2l7v14",
        "ru": "аудитория",
        "fa": "مخاطبان",
        "ipa": "[ɐʊˈdʲitərʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l7v15",
        "ru": "влияние",
        "fa": "تأثیرگذاری",
        "ipa": "[vlʲɪˈjanʲɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l7v16",
        "ru": "комментировать",
        "fa": "تحلیل و شرح دادن",
        "ipa": "[kəmʲɪnˈtʲirowətʲ]",
        "category": "verbs"
      }
    ],
    "grammar": {
      "title": "Discourse analysis: framing and stance",
      "titleFa": "تحلیل گفتمان: چارچوب‌سازی و موضع",
      "explanation": "برای تحلیل رسانه، تمایز بین محتوا و قاب‌بندی (framing) مهم است: یک رویداد می‌تواند با «кризис» یا «вызов» توصیف شود. ساخت‌های رایج: «с точки зрения + род.», «в отличие от + род.», «под предлогом + род.». برای حفظ بی‌طرفی از گزارش‌دهی مجزا استفاده کنید: «по данным X…», «по данным Y…». تشخیص سوگیری: تکرار، انتخاب صفت‌های ارزیابانه، حذف منابع مخالف.",
      "table": [
        {
          "ru": "по данным источника",
          "fa": "به‌گفتهٔ منبع"
        },
        {
          "ru": "в отличие от",
          "fa": "برخلاف، بر خلاف"
        },
        {
          "ru": "под предлогом",
          "fa": "به‌بهانهٔ"
        },
        {
          "ru": "с точки зрения аудитории",
          "fa": "از منظر مخاطبان"
        }
      ],
      "examples": [
        {
          "ru": "По данным источника, ситуация стабилизируется.",
          "fa": "به‌گفتهٔ منبع، وضعیت پایدار می‌شود."
        },
        {
          "ru": "Это сенсационный заголовок, а не объективный анализ.",
          "fa": "این تیتر حساسیتی است، نه تحلیل بی‌طرف."
        },
        {
          "ru": "Под предлогом безопасности ограничивают доступ.",
          "fa": "به‌بهانهٔ ایمنی دسترسی محدود می‌کنند."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Как освещают это событие?",
          "fa": "این رویداد چگونه پوشش داده می‌شود؟"
        },
        {
          "speaker": "Б",
          "ru": "По-разному: сенсационно и нейтрально.",
          "fa": "متفاوت: حساسیتی و بی‌طرف."
        },
        {
          "speaker": "А",
          "ru": "Есть ли искажение фактов?",
          "fa": "تحریف واقعیت‌ها هست؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, есть поляризация в комментариях.",
          "fa": "بله، در نظرات قطبی‌سازی وجود دارد."
        },
        {
          "speaker": "А",
          "ru": "Как проверить источники?",
          "fa": "چگونه منابع را راستی‌آزمایی کنیم؟"
        },
        {
          "speaker": "Б",
          "ru": "Сравнить несколько независимых версий.",
          "fa": "چند نسخهٔ مستقل را مقایسه کنیم."
        },
        {
          "speaker": "А",
          "ru": "Влияние аудитории заметно.",
          "fa": "تأثیر مخاطبان محسوس است."
        },
        {
          "speaker": "Б",
          "ru": "Комментируйте, опираясь на факты.",
          "fa": "بر پایهٔ واقعیت‌ها نظر بدهید."
        }
      ]
    }
  },
    {
    "id": "c2l8",
    "title": "Capstone: Stylistic Mastery",
    "titleFa": "تکمیلی: تسلط بر سبک",
    "level": "C2",
    "unit": "c2-capstone",
    "vocabulary": [
      {
        "id": "c2l8v1",
        "ru": "стиль",
        "fa": "سبک",
        "ipa": "[strilʲ]",
        "category": "nouns"
      },
      {
        "id": "c2l8v2",
        "ru": "тон",
        "fa": "لحن",
        "ipa": "[ton]",
        "category": "nouns"
      },
      {
        "id": "c2l8v3",
        "ru": "риторический приём",
        "fa": "شیوهٔ بلاغی",
        "ipa": "[rʲitərʲɪˈtɕɪskʲɪj prʲɪˈjom]",
        "category": "phrases"
      },
      {
        "id": "c2l8v4",
        "ru": "метафора",
        "fa": "استعاره",
        "ipa": "[mʲɪtəˈforə]",
        "category": "nouns"
      },
      {
        "id": "c2l8v5",
        "ru": "гипербола",
        "fa": "مبالغه",
        "ipa": "[ɡʲɪpʲɪrˈboɫə]",
        "category": "nouns"
      },
      {
        "id": "c2l8v6",
        "ru": "литота",
        "fa": "کم‌گویی",
        "ipa": "[lʲɪˈtotə]",
        "category": "nouns"
      },
      {
        "id": "c2l8v7",
        "ru": "оксюморон",
        "fa": "آشتی‌ناپذیری معنایی",
        "ipa": "[əksʲʊmɐˈron]",
        "category": "nouns"
      },
      {
        "id": "c2l8v8",
        "ru": "инверсия",
        "fa": "واژگان قلب",
        "ipa": "[ɪnˈvɛrsɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l8v9",
        "ru": "эллипсис",
        "fa": "حذف (نحوی)",
        "ipa": "[ɛˈlʲipsɪs]",
        "category": "nouns"
      },
      {
        "id": "c2l8v10",
        "ru": "параллелизм",
        "fa": "توازی",
        "ipa": "[pərəɫˈlɛlʲɪzm]",
        "category": "nouns"
      },
      {
        "id": "c2l8v11",
        "ru": "анафора",
        "fa": "تکرار آغازین",
        "ipa": "[ənɐˈforə]",
        "category": "nouns"
      },
      {
        "id": "c2l8v12",
        "ru": "ритм",
        "fa": "آهنگ کلمات",
        "ipa": "[rʲitm]",
        "category": "nouns"
      },
      {
        "id": "c2l8v13",
        "ru": "выразительный",
        "fa": "بیانگر",
        "ipa": "[vɨzrɐˈsʲitʲɪlʲnɨj]",
        "category": "adjectives"
      },
      {
        "id": "c2l8v14",
        "ru": "красноречие",
        "fa": "شیوایی",
        "ipa": "[krəsnɐˈrʲetɕɪjə]",
        "category": "nouns"
      },
      {
        "id": "c2l8v15",
        "ru": "подбирать слова",
        "fa": "انتخاب واژه‌ها",
        "ipa": "[pɐdʲbʲɪˈratʲ ˈsɫavə]",
        "category": "phrases"
      },
      {
        "id": "c2l8v16",
        "ru": "создавать образ",
        "fa": "تصویر خلق کردن",
        "ipa": "[səzdaˈvatʲ əˈbras]",
        "category": "phrases"
      }
    ],
    "grammar": {
      "title": "Stylistic devices and their effect",
      "titleFa": "شیوه‌های سبکی و اثرشان",
      "explanation": "سبک از انتخاب واژه‌ها، ساختار جمله و آهنگ کلام ساخته می‌شود. عناصر اصلی: متهوره (гипербола)، کم‌گویی (литота)، آشتی‌ناپذیری معنایی (оксюморон)، تکرار آغازین (анафора)، توازی (параллелизм)، حذف (эллипсис)، وارونگی (инверсия). در نوشتار خلاق، هر ابزار را با هدف بنویسید: для усиления, для ритма, для контраста. «красноречие» از دقت انتخاب واژه‌ها می‌آید، نه از پیچیدگی.",
      "table": [
        {
          "ru": "anafora: «Я хочу…, Я хочу…»",
          "fa": "تکرار آغازین: «می‌خواهم…، می‌خواهم…»"
        },
        {
          "ru": "оксюморон: «живой труп»",
          "fa": "آشتی‌ناپذیری: «مردهٔ زنده»"
        },
        {
          "ru": "гипербола: «тысячу раз сказал»",
          "fa": "مبالغه: «هزار بار گفتم»"
        },
        {
          "ru": "параллелизм структур",
          "fa": "توازی ساختارها"
        }
      ],
      "examples": [
        {
          "ru": "Анафора создаёт ритм и настойчивость.",
          "fa": "تکرار آغازین آهنگ و پافشاری می‌سازد."
        },
        {
          "ru": "Гипербола усиливает эмоцию, а литота её сдерживает.",
          "fa": "مبالغه هیجان را تقویت می‌کند و کم‌گویی آن را مهار می‌کند."
        },
        {
          "ru": "Красноречие — это выбор точных слов, а не длинных.",
          "fa": "شیوایی، انتخاب واژه‌های دقیق است، نه بلند."
        }
      ]
    },
    "dialogue": {
      "lines": [
        {
          "speaker": "А",
          "ru": "Какой стиль вы выбрали для эссе?",
          "fa": "برای جستار چه سبکی برگزیدید؟"
        },
        {
          "speaker": "Б",
          "ru": "Сдержанный, но выразительный.",
          "fa": "محتاط، اما بیانگر."
        },
        {
          "speaker": "А",
          "ru": "Используете анафору для ритма?",
          "fa": "برای آهنگ از تکرار آغازین استفاده می‌کنید؟"
        },
        {
          "speaker": "Б",
          "ru": "Да, и параллелизм для структуры.",
          "fa": "بله، و توازی برای ساختار."
        },
        {
          "speaker": "А",
          "ru": "Избегайте гиперболы, тон серьёзный.",
          "fa": "از مبالغه بپرهیزید؛ لحن جدی است."
        },
        {
          "speaker": "Б",
          "ru": "Согласен, литота лучше подходит.",
          "fa": "موافقم، کم‌گویی مناسب‌تر است."
        },
        {
          "speaker": "А",
          "ru": "Подбирайте слова точно, не длинно.",
          "fa": "واژه‌ها را دقیق انتخاب کنید، نه طولانی."
        },
        {
          "speaker": "Б",
          "ru": "Тогда образ получится ясным.",
          "fa": "در این صورت تصویر شفاف می‌شود."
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
