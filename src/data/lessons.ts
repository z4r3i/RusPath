import type { Lesson } from "@/lib/types";
import { lesson1 } from "@/data/lesson1";
import { buildLesson, type LessonSeed } from "@/lib/lessonBuilder";

const seedList: LessonSeed[] =         [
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
    },
    {
      "id": "a2l9",
      "title": "Public Transport",
      "titleFa": "حمل‌ونقل عمومی",
      "level": "A2",
      "unit": "a2-transport",
      "vocabulary": [
        {
          "id": "a2l9v1",
          "ru": "автобус",
          "fa": "اتوبوس",
          "ipa": "[ɐftəˈbus]",
          "category": "transport"
        },
        {
          "id": "a2l9v2",
          "ru": "троллейбус",
          "fa": "ترولی‌بوس",
          "ipa": "[trɐlʲɪˈbus]",
          "category": "transport"
        },
        {
          "id": "a2l9v3",
          "ru": "трамвай",
          "fa": "تراموا",
          "ipa": "[trəmˈvaj]",
          "category": "transport"
        },
        {
          "id": "a2l9v4",
          "ru": "метро",
          "fa": "مترو",
          "ipa": "[mʲɪˈtro]",
          "category": "transport"
        },
        {
          "id": "a2l9v5",
          "ru": "остановка",
          "fa": "ایستگاه",
          "ipa": "[ɐstɐˈnofkə]",
          "category": "transport"
        },
        {
          "id": "a2l9v6",
          "ru": "билет",
          "fa": "بلیط",
          "ipa": "[bʲɪˈlʲet]",
          "category": "nouns"
        },
        {
          "id": "a2l9v7",
          "ru": "проездной",
          "fa": "بلیط اشتراکی",
          "ipa": "[prɐɪzˈnoj]",
          "category": "nouns"
        },
        {
          "id": "a2l9v8",
          "ru": "маршрут",
          "fa": "مسیر",
          "ipa": "[mərʂˈrut]",
          "category": "nouns"
        },
        {
          "id": "a2l9v9",
          "ru": "расписание",
          "fa": "برنامهٔ زمانی",
          "ipa": "[rəspʲɪˈsanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "a2l9v10",
          "ru": "пассажир",
          "fa": "مسافر",
          "ipa": "[pəsɐˈʐɨr]",
          "category": "people"
        },
        {
          "id": "a2l9v11",
          "ru": "водитель",
          "fa": "راننده",
          "ipa": "[vɐˈdʲitʲɪlʲ]",
          "category": "people"
        },
        {
          "id": "a2l9v12",
          "ru": "выход",
          "fa": "خروجی",
          "ipa": "[ˈvɨxət]",
          "category": "nouns"
        },
        {
          "id": "a2l9v13",
          "ru": "пересадка",
          "fa": "تعویض خط",
          "ipa": "[pʲɪrʲɪˈsatkə]",
          "category": "nouns"
        },
        {
          "id": "a2l9v14",
          "ru": "опаздывать",
          "fa": "دیر کردن",
          "ipa": "[ɐˈpazdvətʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l9v15",
          "ru": "успевать",
          "fa": "به موقع رسیدن",
          "ipa": "[ʊˈspʲevətʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l9v16",
          "ru": "садиться",
          "fa": "سوار شدن",
          "ipa": "[sɐˈdʲitsə]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Motion Verbs with Prefixes",
        "titleFa": "افعال حرکت با پیشوند",
        "explanation": "پیشوندهای при-, у-, в-, вы- جهت حرکت را مشخص می‌کنند: приехать (رسیدن)، уехать (رفتن)، въехать (وارد شدن)، выехать (خارج شدن).",
        "table": [
          {
            "ru": "Я сажусь в автобус.",
            "fa": "من سوار اتوبوس می‌شوم (садиться + в + acc.)"
          },
          {
            "ru": "Мы пересаживаемся на метро.",
            "fa": "ما به مترو تعویض می‌کنیم (пересаживаться + на + acc.)"
          },
          {
            "ru": "Он опаздывает на поезд.",
            "fa": "او از قطار جا می‌ماند (опаздывать + на + acc.)"
          },
          {
            "ru": "Выходите через задний выход.",
            "fa": "از خروجی عقبی پیاده شوید (выходить + через + acc.)"
          }
        ],
        "examples": [
          {
            "ru": "Автобус приходит каждые десять минут.",
            "fa": "اتوبوس هر ده دقیقه می‌آید."
          },
          {
            "ru": "Я выхожу на следующей остановке.",
            "fa": "من در ایستگاه بعدی پیاده می‌شوم."
          },
          {
            "ru": "Расписание метро висит на стене.",
            "fa": "برنامهٔ زمانی مترو روی دیوار آویزان است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Извините, как доехать до центра?",
            "fa": "ببخشید، چطور به مرکز شهر برسم؟"
          },
          {
            "speaker": "Б",
            "ru": "Садитесь на красную линию метро.",
            "fa": "سوار خط قرمز مترو شوید."
          },
          {
            "speaker": "А",
            "ru": "А где делать пересадку?",
            "fa": "تعویض خط کجا است؟"
          },
          {
            "speaker": "Б",
            "ru": "На станции Площадь Восстания.",
            "fa": "در ایستگاه میدان فوریان."
          },
          {
            "speaker": "А",
            "ru": "Сколько времени это займёт?",
            "fa": "چقدر طول می‌کشد؟"
          },
          {
            "speaker": "Б",
            "ru": "Минут двадцать, не больше.",
            "fa": "حدود بیست دقیقه، بیشتر نه."
          },
          {
            "speaker": "А",
            "ru": "Большое спасибо за помощь!",
            "fa": "خیلی ممنون از کمکتان!"
          },
          {
            "speaker": "Б",
            "ru": "Не за что, счастливого пути.",
            "fa": "خواهش می‌کنم، سفر خوش."
          }
        ]
      }
    },
    {
      "id": "a2l10",
      "title": "At the Store",
      "titleFa": "در فروشگاه",
      "level": "A2",
      "unit": "a2-shopping",
      "vocabulary": [
        {
          "id": "a2l10v1",
          "ru": "магазин",
          "fa": "فروشگاه",
          "ipa": "[məɡɐˈzʲin]",
          "category": "places"
        },
        {
          "id": "a2l10v2",
          "ru": "продукты",
          "fa": "مواد غذایی",
          "ipa": "[prɐˈduktɨ]",
          "category": "food"
        },
        {
          "id": "a2l10v3",
          "ru": "касса",
          "fa": "صندوق",
          "ipa": "[ˈkasə]",
          "category": "nouns"
        },
        {
          "id": "a2l10v4",
          "ru": "цена",
          "fa": "قیمت",
          "ipa": "[tsɨˈna]",
          "category": "nouns"
        },
        {
          "id": "a2l10v5",
          "ru": "скидка",
          "fa": "تخفیف",
          "ipa": "[ˈskʲitkə]",
          "category": "nouns"
        },
        {
          "id": "a2l10v6",
          "ru": "чек",
          "fa": "رسید",
          "ipa": "[tɕek]",
          "category": "nouns"
        },
        {
          "id": "a2l10v7",
          "ru": "покупать",
          "fa": "خریدن",
          "ipa": "[pəkʊˈpatʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l10v8",
          "ru": "продавец",
          "fa": "فروشنده",
          "ipa": "[prɐdɐˈvʲets]",
          "category": "people"
        },
        {
          "id": "a2l10v9",
          "ru": "стоить",
          "fa": "قیمت داشتن",
          "ipa": "[ˈstojɪtʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l10v10",
          "ru": "дорого",
          "fa": "گران",
          "ipa": "[ˈdorəɡə]",
          "category": "adverbs"
        },
        {
          "id": "a2l10v11",
          "ru": "дёшево",
          "fa": "ارزان",
          "ipa": "[ˈdʲoʂɨvə]",
          "category": "adverbs"
        },
        {
          "id": "a2l10v12",
          "ru": "качество",
          "fa": "کیفیت",
          "ipa": "[ˈkatɕɪstvə]",
          "category": "nouns"
        },
        {
          "id": "a2l10v13",
          "ru": "размер",
          "fa": "سایز",
          "ipa": "[rəzˈmʲer]",
          "category": "nouns"
        },
        {
          "id": "a2l10v14",
          "ru": "примерочная",
          "fa": "اتاق پرو",
          "ipa": "[prʲɪmʲɪˈrotɕnəjə]",
          "category": "places"
        },
        {
          "id": "a2l10v15",
          "ru": "упаковка",
          "fa": "بسته‌بندی",
          "ipa": "[ʊpɐˈkofkə]",
          "category": "nouns"
        },
        {
          "id": "a2l10v16",
          "ru": "возвращать",
          "fa": "برگرداندن",
          "ipa": "[vəzvrɐˈɕːatʲ]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Genitive after Numerals",
        "titleFa": "حالت مجرور بعد از اعداد",
        "explanation": "بعد از ۱ مفردهای مفعولی، بعد از ۲–۴ مفردهای مجرور، و بعد از ۵ به بالا جمع مجرور می‌آید: один рубль, два рубля, пять рублей.",
        "table": [
          {
            "ru": "один рубль",
            "fa": "یک روبل — مفردهای مجرور"
          },
          {
            "ru": "два рубля",
            "fa": "دو روبل — دو تا چهار با مفرد مجرور"
          },
          {
            "ru": "пять рублей",
            "fa": "پنج روبل — پنج به بالا با جمع مجرور"
          },
          {
            "ru": "сто рублей",
            "fa": "صد روبل — صد هم جمع مجرور می‌گیرد"
          }
        ],
        "examples": [
          {
            "ru": "Это стоит триста рублей.",
            "fa": "این سیصد روبل قیمت دارد."
          },
          {
            "ru": "У вас есть скидка на эту куртку?",
            "fa": "روی این کت تخفیف دارید؟"
          },
          {
            "ru": "Дайте мне, пожалуйста, чек.",
            "fa": "لطفاً رسید را به من بدهید."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Покажите мне, пожалуйста, эту рубашку.",
            "fa": "لطفاً این پیراهن را به من نشان دهید."
          },
          {
            "speaker": "Б",
            "ru": "Вот. Какой размер вам нужен?",
            "fa": "بفرمایید. چه سایزی لازم دارید؟"
          },
          {
            "speaker": "А",
            "ru": "Средний. Сколько это стоит?",
            "fa": "متوسط. این چقدر می‌شود؟"
          },
          {
            "speaker": "Б",
            "ru": "Две тысячи рублей без скидки.",
            "fa": "دو هزار روبل بدون تخفیف."
          },
          {
            "speaker": "А",
            "ru": "Можно примерить её перед покупкой?",
            "fa": "می‌توانم قبل از خرید پرو کنم؟"
          },
          {
            "speaker": "Б",
            "ru": "Конечно, примерочная находится справа.",
            "fa": "البته، اتاق پرو سمت راست است."
          },
          {
            "speaker": "А",
            "ru": "Отлично, качество хорошее. Я беру.",
            "fa": "عالی، کیفیت خوب است. می‌خرمش."
          },
          {
            "speaker": "Б",
            "ru": "Проходите к кассе, пожалуйста.",
            "fa": "لطفاً به صندوق تشریف ببرید."
          }
        ]
      }
    },
    {
      "id": "a2l11",
      "title": "Weather and Seasons",
      "titleFa": "آب‌وهوا و فصل‌ها",
      "level": "A2",
      "unit": "a2-weather",
      "vocabulary": [
        {
          "id": "a2l11v1",
          "ru": "погода",
          "fa": "آب‌وهوا",
          "ipa": "[pɐˈɡodə]",
          "category": "nouns"
        },
        {
          "id": "a2l11v2",
          "ru": "температура",
          "fa": "دما",
          "ipa": "[tʲɪmpʲɪrɐˈturə]",
          "category": "nouns"
        },
        {
          "id": "a2l11v3",
          "ru": "солнечно",
          "fa": "آفتابی",
          "ipa": "[ˈsolnʲɪtɕnə]",
          "category": "adverbs"
        },
        {
          "id": "a2l11v4",
          "ru": "облачно",
          "fa": "ابری",
          "ipa": "[ɐˈblatɕnə]",
          "category": "adverbs"
        },
        {
          "id": "a2l11v5",
          "ru": "дождь",
          "fa": "باران",
          "ipa": "[doʂt]",
          "category": "nature"
        },
        {
          "id": "a2l11v6",
          "ru": "снег",
          "fa": "برف",
          "ipa": "[snʲek]",
          "category": "nature"
        },
        {
          "id": "a2l11v7",
          "ru": "ветер",
          "fa": "باد",
          "ipa": "[ˈvʲetʲɪr]",
          "category": "nature"
        },
        {
          "id": "a2l11v8",
          "ru": "мороз",
          "fa": "سرمازدگی",
          "ipa": "[mɐˈros]",
          "category": "nature"
        },
        {
          "id": "a2l11v9",
          "ru": "жара",
          "fa": "گرمای شدید",
          "ipa": "[ʐɐˈra]",
          "category": "nouns"
        },
        {
          "id": "a2l11v10",
          "ru": "весна",
          "fa": "بهار",
          "ipa": "[vʲɪsˈna]",
          "category": "seasons"
        },
        {
          "id": "a2l11v11",
          "ru": "лето",
          "fa": "تابستان",
          "ipa": "[ˈlʲetə]",
          "category": "seasons"
        },
        {
          "id": "a2l11v12",
          "ru": "осень",
          "fa": "پاییز",
          "ipa": "[ˈosʲɪnʲ]",
          "category": "seasons"
        },
        {
          "id": "a2l11v13",
          "ru": "зима",
          "fa": "زمستان",
          "ipa": "[zʲɪˈma]",
          "category": "seasons"
        },
        {
          "id": "a2l11v14",
          "ru": "прогноз",
          "fa": "پیش‌بینی",
          "ipa": "[prɐɡˈnos]",
          "category": "nouns"
        },
        {
          "id": "a2l11v15",
          "ru": "градус",
          "fa": "درجه",
          "ipa": "[ˈɡradʊs]",
          "category": "nouns"
        },
        {
          "id": "a2l11v16",
          "ru": "зонт",
          "fa": "چتر",
          "ipa": "[zont]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Impersonal Weather Constructions",
        "titleFa": "ساختارهای بی‌شخص آب‌وهوا",
        "explanation": "برای حالت‌های بدنی و آب‌وهوا فاعل نمی‌آید و صفت قیدی به کار می‌رود: Мне холодно (سردم است)، На улице ветрено (بیرون بادی است).",
        "table": [
          {
            "ru": "Мне холодно.",
            "fa": "من سردم است (داتیف + صفت قیدی)"
          },
          {
            "ru": "Ему жарко.",
            "fa": "او گرمش است"
          },
          {
            "ru": "Нам тепло и уютно.",
            "fa": "ما گرممان و راحتیم"
          },
          {
            "ru": "Вам не промокли ноги?",
            "fa": "پاهایتان خیس نشده؟"
          }
        ],
        "examples": [
          {
            "ru": "Сегодня холодно, минус десять градусов.",
            "fa": "امروز سرد است، منهای ده درجه."
          },
          {
            "ru": "Летом здесь всегда очень жарко.",
            "fa": "تابستان اینجا همیشه خیلی گرم است."
          },
          {
            "ru": "По прогнозу завтра будет дождь.",
            "fa": "طبق پیش‌بینی فردا باران خواهد بارید."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Какая сегодня погода на улице?",
            "fa": "امروز بیرون آب‌وهوا چطور است؟"
          },
          {
            "speaker": "Б",
            "ru": "Холодно и идёт сильный снег.",
            "fa": "سرد است و برف شدید می‌بارد."
          },
          {
            "speaker": "А",
            "ru": "А завтра что обещают синоптики?",
            "fa": "فردا هواشناسان چه وعده می‌دهند؟"
          },
          {
            "speaker": "Б",
            "ru": "По прогнозу будет ясно и солнечно.",
            "fa": "طبق پیش‌بینی صاف و آفتابی خواهد بود."
          },
          {
            "speaker": "А",
            "ru": "Отлично, тогда пойдём гулять!",
            "fa": "عالی، پس می‌رویم قدم بزنیم!"
          },
          {
            "speaker": "Б",
            "ru": "Но всё ещё холодно, минус пять.",
            "fa": "اما هنوز سرد است، منهای پنج."
          },
          {
            "speaker": "А",
            "ru": "Ничего страшного, оденемся потеплее.",
            "fa": "اشکالی ندارد، گرم‌تر لباس می‌پوشیم."
          },
          {
            "speaker": "Б",
            "ru": "Хорошо, встречаемся в два часа.",
            "fa": "باشه، ساعت دو همدیگر را می‌بینیم."
          }
        ]
      }
    },
    {
      "id": "a2l12",
      "title": "Health and the Doctor",
      "titleFa": "سلامتی و پزشک",
      "level": "A2",
      "unit": "a2-health",
      "vocabulary": [
        {
          "id": "a2l12v1",
          "ru": "здоровье",
          "fa": "سلامتی",
          "ipa": "[zdɐˈrovʲjə]",
          "category": "nouns"
        },
        {
          "id": "a2l12v2",
          "ru": "болеть",
          "fa": "درد کردن / مریض بودن",
          "ipa": "[bɐˈlʲetʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l12v3",
          "ru": "болезнь",
          "fa": "بیماری",
          "ipa": "[bɐˈlʲeznʲ]",
          "category": "nouns"
        },
        {
          "id": "a2l12v4",
          "ru": "врач",
          "fa": "پزشک",
          "ipa": "[vratɕ]",
          "category": "people"
        },
        {
          "id": "a2l12v5",
          "ru": "больница",
          "fa": "بیمارستان",
          "ipa": "[bɐlʲˈnʲitsə]",
          "category": "places"
        },
        {
          "id": "a2l12v6",
          "ru": "аптека",
          "fa": "داروخانه",
          "ipa": "[ɐpˈtʲekə]",
          "category": "places"
        },
        {
          "id": "a2l12v7",
          "ru": "лекарство",
          "fa": "دارو",
          "ipa": "[lʲɪˈkarstvə]",
          "category": "nouns"
        },
        {
          "id": "a2l12v8",
          "ru": "рецепт",
          "fa": "نسخه",
          "ipa": "[rʲɪˈtsept]",
          "category": "nouns"
        },
        {
          "id": "a2l12v9",
          "ru": "кашель",
          "fa": "سرفه",
          "ipa": "[ˈkaʂɨlʲ]",
          "category": "nouns"
        },
        {
          "id": "a2l12v10",
          "ru": "насморк",
          "fa": "آبریزش بینی",
          "ipa": "[ˈnasmərk]",
          "category": "nouns"
        },
        {
          "id": "a2l12v11",
          "ru": "голова",
          "fa": "سر",
          "ipa": "[ɡɐlɐˈva]",
          "category": "body"
        },
        {
          "id": "a2l12v12",
          "ru": "горло",
          "fa": "گلو",
          "ipa": "[ˈɡorlə]",
          "category": "body"
        },
        {
          "id": "a2l12v13",
          "ru": "простуда",
          "fa": "سرماخوردگی",
          "ipa": "[prɐˈstudə]",
          "category": "nouns"
        },
        {
          "id": "a2l12v14",
          "ru": "лечить",
          "fa": "درمان کردن",
          "ipa": "[lʲɪˈtɕitʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l12v15",
          "ru": "выздоравливать",
          "fa": "شفا یافتن",
          "ipa": "[vɨzdɐˈravlʲɪvətʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l12v16",
          "ru": "таблетка",
          "fa": "قرص",
          "ipa": "[tɐˈblʲetkə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Dative with Bolit Body Parts",
        "titleFa": "داتیف با درد اعضای بدن",
        "explanation": "برای بیان درد از ساختار «у + داتیف + болит/болят» استفاده می‌شود: У меня болит голова.",
        "table": [
          {
            "ru": "У меня болит голова.",
            "fa": "سرم درد می‌کند (مفرد: болит)"
          },
          {
            "ru": "У неё болит горло.",
            "fa": "گلویش درد می‌کند"
          },
          {
            "ru": "У него болят зубы.",
            "fa": "دندان‌هایش درد می‌کنند (جمع: болят)"
          },
          {
            "ru": "У ребёнка болит живот.",
            "fa": "شکم بچه درد می‌کند"
          }
        ],
        "examples": [
          {
            "ru": "У меня высокая температура.",
            "fa": "تب بالا دارم."
          },
          {
            "ru": "Врач выписал мне рецепт.",
            "fa": "پزشک برایم نسخه نوشت."
          },
          {
            "ru": "Принимайте таблетки три раза в день.",
            "fa": "قرص‌ها را سه بار در روز بخورید."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Что вас сегодня беспокоит?",
            "fa": "امروز چه چیزی شما را اذیت می‌کند؟"
          },
          {
            "speaker": "Б",
            "ru": "У меня болит горло и кашель.",
            "fa": "گلویم درد می‌کند و سرفه دارم."
          },
          {
            "speaker": "А",
            "ru": "Была ли у вас температура?",
            "fa": "تب داشتید؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, вчера была тридцать восемь.",
            "fa": "بله، دیروز سی‌وهشت بود."
          },
          {
            "speaker": "А",
            "ru": "Это обычная простуда, не волнуйтесь.",
            "fa": "این سرماخوردگی معمولی است، نگران نباشید."
          },
          {
            "speaker": "Б",
            "ru": "Как часто принимать лекарство?",
            "fa": "دارو را چند وقت یک‌بار بخورم؟"
          },
          {
            "speaker": "А",
            "ru": "Три раза в день после еды.",
            "fa": "سه بار در روز بعد از غذا."
          },
          {
            "speaker": "Б",
            "ru": "Спасибо, доктор. Буду здоров.",
            "fa": "ممنون دکتر. سالم خواهم شد."
          }
        ]
      }
    },
    {
      "id": "a2l13",
      "title": "Work and Professions",
      "titleFa": "کار و شغل‌ها",
      "level": "A2",
      "unit": "a2-work",
      "vocabulary": [
        {
          "id": "a2l13v1",
          "ru": "работа",
          "fa": "کار",
          "ipa": "[rɐˈbotə]",
          "category": "nouns"
        },
        {
          "id": "a2l13v2",
          "ru": "профессия",
          "fa": "حرفه",
          "ipa": "[prɐˈfʲesʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "a2l13v3",
          "ru": "офис",
          "fa": "دفتر",
          "ipa": "[ˈofʲɪs]",
          "category": "places"
        },
        {
          "id": "a2l13v4",
          "ru": "коллега",
          "fa": "همکار",
          "ipa": "[kɐˈlʲeɡə]",
          "category": "people"
        },
        {
          "id": "a2l13v5",
          "ru": "начальник",
          "fa": "رئیس",
          "ipa": "[nɐˈtɕalʲnʲɪk]",
          "category": "people"
        },
        {
          "id": "a2l13v6",
          "ru": "зарплата",
          "fa": "حقوق",
          "ipa": "[zərpˈlatə]",
          "category": "nouns"
        },
        {
          "id": "a2l13v7",
          "ru": "график",
          "fa": "برنامهٔ کاری",
          "ipa": "[ˈɡrafʲɪk]",
          "category": "nouns"
        },
        {
          "id": "a2l13v8",
          "ru": "отпуск",
          "fa": "مرخصی",
          "ipa": "[ˈotpʊsk]",
          "category": "nouns"
        },
        {
          "id": "a2l13v9",
          "ru": "нанимать",
          "fa": "استخدام کردن",
          "ipa": "[nɐnʲɪˈmatʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l13v10",
          "ru": "резюме",
          "fa": "رزومه",
          "ipa": "[rʲɪzʊˈmɛ]",
          "category": "nouns"
        },
        {
          "id": "a2l13v11",
          "ru": "собеседование",
          "fa": "مصاحبه",
          "ipa": "[səbʲɪsʲɪˈdavənʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "a2l13v12",
          "ru": "опыт",
          "fa": "تجربه",
          "ipa": "[ˈopɨt]",
          "category": "nouns"
        },
        {
          "id": "a2l13v13",
          "ru": "карьера",
          "fa": "شغل/مسیر حرفه‌ای",
          "ipa": "[kɐˈrʲjerə]",
          "category": "nouns"
        },
        {
          "id": "a2l13v14",
          "ru": "проект",
          "fa": "پروژه",
          "ipa": "[prɐˈjekt]",
          "category": "nouns"
        },
        {
          "id": "a2l13v15",
          "ru": "командировка",
          "fa": "ماموریت کاری",
          "ipa": "[kəmənˈdʲirofkə]",
          "category": "nouns"
        },
        {
          "id": "a2l13v16",
          "ru": "заниматься",
          "fa": "مشغول بودن",
          "ipa": "[zɐˈnʲimətsə]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Instrumental for Profession",
        "titleFa": "حالت ابزاری برای شغل",
        "explanation": "بعد از работать/стать/быть شغل به حالت ابزاری می‌آید: работать врачом، стать инженером.",
        "table": [
          {
            "ru": "Он работает врачом.",
            "fa": "او به‌عنوان پزشک کار می‌کند (врач → врачом)"
          },
          {
            "ru": "Она работает учителем.",
            "fa": "او معلم است (учитель → учителем)"
          },
          {
            "ru": "Я работаю инженером.",
            "fa": "من مهندس هستم (инженер → инженером)"
          },
          {
            "ru": "Он стал программистом.",
            "fa": "او برنامه‌نویس شد (стать + ابزاری)"
          }
        ],
        "examples": [
          {
            "ru": "Я работаю в офисе с девяти до шести.",
            "fa": "از نه تا شش در دفتر کار می‌کنم."
          },
          {
            "ru": "У меня большой опыт работы.",
            "fa": "تجربهٔ کاری زیادی دارم."
          },
          {
            "ru": "Завтра у меня собеседование.",
            "fa": "فردا مصاحبه دارم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Расскажите, пожалуйста, о себе.",
            "fa": "لطفاً دربارهٔ خودتان بگویید."
          },
          {
            "speaker": "Б",
            "ru": "Я работаю программистом пять лет.",
            "fa": "پنج سال است برنامه‌نویس کار می‌کنم."
          },
          {
            "speaker": "А",
            "ru": "Какой у вас профессиональный опыт?",
            "fa": "چه تجربهٔ حرفه‌ای دارید؟"
          },
          {
            "speaker": "Б",
            "ru": "Работал над несколькими крупными проектами.",
            "fa": "روی چند پروژهٔ بزرگ کار کرده‌ام."
          },
          {
            "speaker": "А",
            "ru": "Почему хотите работать именно у нас?",
            "fa": "چرا می‌خواهید دقیقاً پیش ما کار کنید؟"
          },
          {
            "speaker": "Б",
            "ru": "Интересные задачи и сильная команда.",
            "fa": "کارهای جالب و تیم قوی."
          },
          {
            "speaker": "А",
            "ru": "Когда вы можете приступить?",
            "fa": "کمی‌توانید شروع کنید؟"
          },
          {
            "speaker": "Б",
            "ru": "Через две недели, после отпуска.",
            "fa": "دو هفته بعد، بعد از مرخصی."
          }
        ]
      }
    },
    {
      "id": "a2l14",
      "title": "Hobbies and Free Time",
      "titleFa": "سرگرمی و اوقات فراغت",
      "level": "A2",
      "unit": "a2-hobbies",
      "vocabulary": [
        {
          "id": "a2l14v1",
          "ru": "хобби",
          "fa": "سرگرمی",
          "ipa": "[ˈxobʲɪ]",
          "category": "nouns"
        },
        {
          "id": "a2l14v2",
          "ru": "увлечение",
          "fa": "علاقه/شوق",
          "ipa": "[ʊvlʲɪˈtɕenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "a2l14v3",
          "ru": "свободное время",
          "fa": "وقت آزاد",
          "ipa": "[svɐˈbodnəjə ˈvrʲemʲə]",
          "category": "phrases"
        },
        {
          "id": "a2l14v4",
          "ru": "отдыхать",
          "fa": "استراحت کردن",
          "ipa": "[ɐtˈdɨxətʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l14v5",
          "ru": "рисовать",
          "fa": "نقاشی کردن",
          "ipa": "[rʲɪsɐˈvatʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l14v6",
          "ru": "фотографировать",
          "fa": "عکاسی کردن",
          "ipa": "[fətəɡrəfʲɪˈrovətʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l14v7",
          "ru": "коллекция",
          "fa": "مجموعه/کلکسیون",
          "ipa": "[kɐˈlʲektsɨjə]",
          "category": "nouns"
        },
        {
          "id": "a2l14v8",
          "ru": "шахматы",
          "fa": "شطرنج",
          "ipa": "[ˈʂaxmatɨ]",
          "category": "games"
        },
        {
          "id": "a2l14v9",
          "ru": "вязать",
          "fa": "بافتنی بافتن",
          "ipa": "[vʲɪˈzatʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l14v10",
          "ru": "садоводство",
          "fa": "باغبانی",
          "ipa": "[sədɐˈvotstvə]",
          "category": "nouns"
        },
        {
          "id": "a2l14v11",
          "ru": "кулинария",
          "fa": "آشپزی",
          "ipa": "[kʊlʲɪˈnarʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "a2l14v12",
          "ru": "рыбалка",
          "fa": "ماهیگیری",
          "ipa": "[rɨˈbalkə]",
          "category": "nouns"
        },
        {
          "id": "a2l14v13",
          "ru": "туризм",
          "fa": "کوهنوردی/گردش",
          "ipa": "[tʊˈrʲizm]",
          "category": "nouns"
        },
        {
          "id": "a2l14v14",
          "ru": "йога",
          "fa": "یوگا",
          "ipa": "[ˈjoɡə]",
          "category": "nouns"
        },
        {
          "id": "a2l14v15",
          "ru": "инструмент",
          "fa": "ساز",
          "ipa": "[ɪnstrʊˈmʲent]",
          "category": "nouns"
        },
        {
          "id": "a2l14v16",
          "ru": "заниматься спортом",
          "fa": "ورزش کردن",
          "ipa": "[zɐˈnʲimətsə ˈsportəm]",
          "category": "phrases"
        }
      ],
      "grammar": {
        "title": "Играть на vs Играть в",
        "titleFa": "играть برای ساز و ورزش",
        "explanation": "برای سازها: играть на + پیش‌نهاد؛ برای بازی و ورزش: играть в + مفعولی.",
        "table": [
          {
            "ru": "Я играю на пианино.",
            "fa": "من پیانو می‌نوازم (на + پیش‌نهاد)"
          },
          {
            "ru": "Он играет на гитаре.",
            "fa": "او گیتار می‌نوازد"
          },
          {
            "ru": "Мы играем в футбол.",
            "fa": "ما فوتبال بازی می‌کنیم (в + مفعولی)"
          },
          {
            "ru": "Они играют в шахматы.",
            "fa": "آن‌ها شطرنج بازی می‌کنند"
          }
        ],
        "examples": [
          {
            "ru": "Моё хобби — фотография.",
            "fa": "سرگرمی من عکاسی است."
          },
          {
            "ru": "В свободное время я читаю книги.",
            "fa": "در وقت آزاد کتاب می‌خوانم."
          },
          {
            "ru": "Она увлекается рисованием.",
            "fa": "او به نقاشی علاقه دارد (увлекаться + ابزاری)."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Чем ты увлекаешься в свободное время?",
            "fa": "در وقت آزاد به چه چیزی مشغولی؟"
          },
          {
            "speaker": "Б",
            "ru": "Я люблю фотографировать природу.",
            "fa": "دوست دارم از طبیعت عکاسی کنم."
          },
          {
            "speaker": "А",
            "ru": "Интересно! У тебя есть камера?",
            "fa": "جالب! دوربین داری؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, профессиональная, купил летом.",
            "fa": "بله، حرفه‌ای، تابستان خریدم."
          },
          {
            "speaker": "А",
            "ru": "А я играю на гитаре и пою.",
            "fa": "من گیتار می‌نوازم و آواز می‌خوانم."
          },
          {
            "speaker": "Б",
            "ru": "Как давно ты занимаешься музыкой?",
            "fa": "چقدر است موسیقی کار می‌کنی؟"
          },
          {
            "speaker": "А",
            "ru": "Уже три года, учусь сам.",
            "fa": "سه سال شده، خودم یاد می‌گیرم."
          },
          {
            "speaker": "Б",
            "ru": "Круто! Сыграешь что-нибудь вечером?",
            "fa": "عالی! امشب چیزی می‌نوازی؟"
          }
        ]
      }
    },
    {
      "id": "a2l15",
      "title": "Describing Places",
      "titleFa": "توصیف مکان‌ها",
      "level": "A2",
      "unit": "a2-places",
      "vocabulary": [
        {
          "id": "a2l15v1",
          "ru": "место",
          "fa": "مکان",
          "ipa": "[ˈmʲestə]",
          "category": "nouns"
        },
        {
          "id": "a2l15v2",
          "ru": "район",
          "fa": "محله/ناحیه",
          "ipa": "[rɐˈjon]",
          "category": "nouns"
        },
        {
          "id": "a2l15v3",
          "ru": "центр",
          "fa": "مرکز",
          "ipa": "[ˈtsentr]",
          "category": "nouns"
        },
        {
          "id": "a2l15v4",
          "ru": "окраина",
          "fa": "حومه",
          "ipa": "[ɐkrɐˈinə]",
          "category": "nouns"
        },
        {
          "id": "a2l15v5",
          "ru": "здание",
          "fa": "ساختمان",
          "ipa": "[ˈzdanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "a2l15v6",
          "ru": "памятник",
          "fa": "یادبود/بنای تاریخی",
          "ipa": "[ˈpamʲɪtnʲɪk]",
          "category": "nouns"
        },
        {
          "id": "a2l15v7",
          "ru": "площадь",
          "fa": "میدان",
          "ipa": "[ˈploɕːətʲ]",
          "category": "nouns"
        },
        {
          "id": "a2l15v8",
          "ru": "парк",
          "fa": "پارک",
          "ipa": "[park]",
          "category": "places"
        },
        {
          "id": "a2l15v9",
          "ru": "река",
          "fa": "رودخانه",
          "ipa": "[rʲɪˈka]",
          "category": "nature"
        },
        {
          "id": "a2l15v10",
          "ru": "мост",
          "fa": "پل",
          "ipa": "[most]",
          "category": "nouns"
        },
        {
          "id": "a2l15v11",
          "ru": "старинный",
          "fa": "قدیمی/باستانی",
          "ipa": "[stɐˈrʲinːɨj]",
          "category": "adjectives"
        },
        {
          "id": "a2l15v12",
          "ru": "современный",
          "fa": "مدرن",
          "ipa": "[səvrʲɪˈmʲenːɨj]",
          "category": "adjectives"
        },
        {
          "id": "a2l15v13",
          "ru": "красивый",
          "fa": "زیبا",
          "ipa": "[krɐˈsʲivɨj]",
          "category": "adjectives"
        },
        {
          "id": "a2l15v14",
          "ru": "уютный",
          "fa": "دنج",
          "ipa": "[ʊˈjutnɨj]",
          "category": "adjectives"
        },
        {
          "id": "a2l15v15",
          "ru": "шумный",
          "fa": "پرسروصدا",
          "ipa": "[ˈʂumnɨj]",
          "category": "adjectives"
        },
        {
          "id": "a2l15v16",
          "ru": "тихий",
          "fa": "آرام",
          "ipa": "[ˈtʲixɪj]",
          "category": "adjectives"
        }
      ],
      "grammar": {
        "title": "Comparative Adjectives",
        "titleFa": "صفت تفضیلی",
        "explanation": "با پسوند -ее/-ей ساخته می‌شود و مقایسه با чем بیان می‌شود: красивее, чем...",
        "table": [
          {
            "ru": "Москва больше, чем Петербург.",
            "fa": "مسکو بزرگ‌تر از سنت‌پترزبورگ است"
          },
          {
            "ru": "Этот парк красивее старого.",
            "fa": "این پارک زیباتر از پارک قدیمی است"
          },
          {
            "ru": "Центр дороже, чем окраина.",
            "fa": "مرکز گران‌تر از حومه است"
          },
          {
            "ru": "Здесь тише, чем в центре.",
            "fa": "اینجا آرام‌تر از مرکز شهر است"
          }
        ],
        "examples": [
          {
            "ru": "Этот район тише и уютнее.",
            "fa": "این محله آرام‌تر و دنج‌تر است."
          },
          {
            "ru": "Река протекает через весь город.",
            "fa": "رودخانه از میان تمام شهر می‌گذرد."
          },
          {
            "ru": "На площади стоит старый памятник.",
            "fa": "در میدان یادبود قدیمی ایستاده است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Это старинная площадь нашего города.",
            "fa": "این میدان قدیمی شهر ماست."
          },
          {
            "speaker": "Б",
            "ru": "Какое красивое здание!",
            "fa": "چه ساختمان زیبایی!"
          },
          {
            "speaker": "А",
            "ru": "Это театр, построенный в 1850 году.",
            "fa": "این تئاتر است، ساختهٔ ۱۸۵۰."
          },
          {
            "speaker": "Б",
            "ru": "А что за река течёт рядом?",
            "fa": "آن رودخانه‌ای که کنارش جاری است چیست؟"
          },
          {
            "speaker": "А",
            "ru": "Это Нева, главная река города.",
            "fa": "این نوا است، رودخانهٔ اصلی شهر."
          },
          {
            "speaker": "Б",
            "ru": "Можно прогуляться по набережной?",
            "fa": "می‌شود کنار رود قدم بزنیم؟"
          },
          {
            "speaker": "А",
            "ru": "Конечно, пройдём через мост.",
            "fa": "البته، از روی پل عبور می‌کنیم."
          },
          {
            "speaker": "Б",
            "ru": "Отлично, здесь очень живописно!",
            "fa": "عالی، اینجا خیلی دیدنی است!"
          }
        ]
      }
    },
    {
      "id": "a2l16",
      "title": "Making Plans",
      "titleFa": "برنامه‌ریزی",
      "level": "A2",
      "unit": "a2-plans",
      "vocabulary": [
        {
          "id": "a2l16v1",
          "ru": "план",
          "fa": "برنامه",
          "ipa": "[plan]",
          "category": "nouns"
        },
        {
          "id": "a2l16v2",
          "ru": "договариваться",
          "fa": "قرار گذاشتن",
          "ipa": "[dəgəvɐˈrʲivətsə]",
          "category": "verbs"
        },
        {
          "id": "a2l16v3",
          "ru": "встречаться",
          "fa": "ملاقات کردن",
          "ipa": "[fstrʲɪˈtɕatsə]",
          "category": "verbs"
        },
        {
          "id": "a2l16v4",
          "ru": "назначать",
          "fa": "تعیین کردن",
          "ipa": "[nəznɐˈtɕatʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l16v5",
          "ru": "отменять",
          "fa": "لغو کردن",
          "ipa": "[ɐtmʲɪˈnʲatʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l16v6",
          "ru": "переносить",
          "fa": "جابجا کردن",
          "ipa": "[pʲɪrʲɪnɐˈsitʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l16v7",
          "ru": "заранее",
          "fa": "از قبل",
          "ipa": "[zərɐˈnʲɪjə]",
          "category": "adverbs"
        },
        {
          "id": "a2l16v8",
          "ru": "точно",
          "fa": "دقیقاً",
          "ipa": "[ˈtotɕnə]",
          "category": "adverbs"
        },
        {
          "id": "a2l16v9",
          "ru": "возможно",
          "fa": "شاید",
          "ipa": "[vɐzˈmoʐnə]",
          "category": "adverbs"
        },
        {
          "id": "a2l16v10",
          "ru": "удобно",
          "fa": "راحت/مناسب",
          "ipa": "[ʊˈdobnə]",
          "category": "adverbs"
        },
        {
          "id": "a2l16v11",
          "ru": "занят",
          "fa": "مشغولم",
          "ipa": "[ˈzanʲɪt]",
          "category": "adjectives"
        },
        {
          "id": "a2l16v12",
          "ru": "свободен",
          "fa": "آزادم",
          "ipa": "[svɐˈbodʲɪn]",
          "category": "adjectives"
        },
        {
          "id": "a2l16v13",
          "ru": "подходить",
          "fa": "مناسب بودن",
          "ipa": "[pədxɐˈdʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "a2l16v14",
          "ru": "договорились",
          "fa": "قرارداد/توافقیم",
          "ipa": "[dəgəvɐˈrʲilʲɪsʲ]",
          "category": "phrases"
        },
        {
          "id": "a2l16v15",
          "ru": "суббота",
          "fa": "شنبه",
          "ipa": "[sʊˈbotə]",
          "category": "days"
        },
        {
          "id": "a2l16v16",
          "ru": "вечер",
          "fa": "عصر/شب",
          "ipa": "[ˈvʲetɕɪr]",
          "category": "time"
        }
      ],
      "grammar": {
        "title": "Future with Будешь + Infinitive",
        "titleFa": "آینده با بودن + مصدر",
        "explanation": "برای افعال ناتمام آینده با شکل شخص‌دار быть + مصدر ساخته می‌شود: буду читать, будешь звонить.",
        "table": [
          {
            "ru": "Я буду работать завтра.",
            "fa": "فردا کار خواهم کرد"
          },
          {
            "ru": "Ты будешь звонить вечером?",
            "fa": "شب زنگ خواهی زد؟"
          },
          {
            "ru": "Она будет дома в шесть.",
            "fa": "او ساعت شش خانه خواهد بود"
          },
          {
            "ru": "Мы будем встречаться в кафе.",
            "fa": "ما در کافه همدیگر را خواهیم دید"
          }
        ],
        "examples": [
          {
            "ru": "Давай встретимся в субботу.",
            "fa": "بیا شنبه همدیگر را ببینیم."
          },
          {
            "ru": "Мне удобно в три часа.",
            "fa": "ساعت سه برای من مناسب است."
          },
          {
            "ru": "К сожалению, я занят в это время.",
            "fa": "متأسفانه آن وقت مشغولم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Давай встретимся на этой неделе.",
            "fa": "بیا این هفته همدیگر را ببینیم."
          },
          {
            "speaker": "Б",
            "ru": "Хорошо, когда тебе удобно?",
            "fa": "باشه، چه وقت برایت مناسب است؟"
          },
          {
            "speaker": "А",
            "ru": "В четверг вечером я свободна.",
            "fa": "پنج‌شنبه عصر آزاد هستم."
          },
          {
            "speaker": "Б",
            "ru": "Отлично, во сколько договоримся?",
            "fa": "عالی، سر ساعت چند قرار بگذاریم؟"
          },
          {
            "speaker": "А",
            "ru": "В семь часов тебе подходит?",
            "fa": "ساعت هفت برایت مناسب است؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, всё подходит, договорились.",
            "fa": "بله، همه‌چیز مناسب است، توافق شد."
          },
          {
            "speaker": "А",
            "ru": "Встречаемся у входа в метро.",
            "fa": "سر ورودی مترو همدیگر را می‌بینیم."
          },
          {
            "speaker": "Б",
            "ru": "Идёт, до четверга!",
            "fa": "قبول، تا پنج‌شنبه!"
          }
        ]
      }
    },
    {
      "id": "b1l9",
      "title": "Verbal Aspect in Practice",
      "titleFa": "جنبهٔ فعلی در عمل",
      "level": "B1",
      "unit": "b1-aspect",
      "vocabulary": [
        {
          "id": "b1l9v1",
          "ru": "решать / решить",
          "fa": "حل کردن",
          "ipa": "[rʲɪˈʂatʲ / rʲɪˈʂitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v2",
          "ru": "объяснять / объяснить",
          "fa": "توضیح دادن",
          "ipa": "[ɐbʲjɪsˈnʲatʲ / ɐbʲjɪsˈnitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v3",
          "ru": "изучать / изучить",
          "fa": "بررسی/یاد گرفتن",
          "ipa": "[ɪzʊˈtɕatʲ / ɪzʊˈtɕitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v4",
          "ru": "привыкать / привыкнуть",
          "fa": "عادت کردن",
          "ipa": "[prʲɪˈvɨkətʲ / prʲɪˈvɨknʊtʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v5",
          "ru": "уставать / устать",
          "fa": "خسته شدن",
          "ipa": "[ʊstɐˈvatʲ / ʊˈstatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v6",
          "ru": "сдавать / сдать",
          "fa": "امتحان دادن",
          "ipa": "[sdɐˈvatʲ / sdatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v7",
          "ru": "поступать / поступить",
          "fa": "وارد دانشگاه شدن",
          "ipa": "[pəstʊˈpatʲ / pəstʊˈpitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v8",
          "ru": "достигать / достичь",
          "fa": "دست یافتن",
          "ipa": "[dəstʲɪˈɡatʲ / dəstʲɪɡˈnitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v9",
          "ru": "запоминать / запомнить",
          "fa": "به خاطر سپردن",
          "ipa": "[zəpəmʲɪˈnatʲ / zəˈpomnʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v10",
          "ru": "забывать / забыть",
          "fa": "فراموش کردن",
          "ipa": "[zəbɨˈvatʲ / zəˈbytʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v11",
          "ru": "повторять / повторить",
          "fa": "تکرار کردن",
          "ipa": "[pəftɐˈrʲatʲ / pəftɐˈrʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v12",
          "ru": "исправлять / исправить",
          "fa": "اصلاح کردن",
          "ipa": "[ɪsprɐˈvlʲatʲ / ɪsˈpravʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v13",
          "ru": "проверять / проверить",
          "fa": "بررسی کردن",
          "ipa": "[prəvʲɪˈrʲatʲ / prəˈvʲerʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l9v14",
          "ru": "соглашаться / согласиться",
          "fa": "موافقت کردن",
          "ipa": "[səɡlɐˈʂatsə / səɡlɐˈsʲitsə]",
          "category": "verbs"
        },
        {
          "id": "b1l9v15",
          "ru": "отказываться / отказаться",
          "fa": "صرف‌نظر کردن",
          "ipa": "[ɐtkəzɨˈvatsə / ɐtkɐˈzatsə]",
          "category": "verbs"
        },
        {
          "id": "b1l9v16",
          "ru": "добиваться / добиться",
          "fa": "پیگیری کردن",
          "ipa": "[dəˈbʲivətsə / dəbʲɪˈtʲitsə]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Imperfective vs Perfective",
        "titleFa": "ناتمام در برابر تام",
        "explanation": "ناتمام فرایند، عادت و تکرار را نشان می‌دهد؛ تام نتیجه، یک‌بار و توالی رویدادها را.",
        "table": [
          {
            "ru": "Я читал книгу весь вечер.",
            "fa": "تمام عصر کتاب می‌خواندم (فرایند: ناتمام)"
          },
          {
            "ru": "Я прочитал книгу за два дня.",
            "fa": "کتاب را در دو روز خواندم (نتیجه: تام)"
          },
          {
            "ru": "Он всегда решал задачи быстро.",
            "fa": "همیشه مسائل را سریع حل می‌کرد (عادت)"
          },
          {
            "ru": "Он решил задачу за минуту.",
            "fa": "مسئله را در یک دقیقه حل کرد (یک‌بار)"
          }
        ],
        "examples": [
          {
            "ru": "Я долго изучал русский язык.",
            "fa": "مدت زیادی روسی می‌خواندم."
          },
          {
            "ru": "Наконец я изучил эту тему.",
            "fa": "بالاخره این موضوع را یاد گرفتم."
          },
          {
            "ru": "Она сдавала экзамен три часа и сдала.",
            "fa": "سه ساعت امتحان داد و قبول شد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Вы уже изучили всю программу курса?",
            "fa": "همهٔ برنامهٔ دوره را مطالعه کرده‌اید؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, я повторял материал каждый день.",
            "fa": "بله، هر روز مطالب را تکرار می‌کردم."
          },
          {
            "speaker": "А",
            "ru": "Отлично. А контрольную работу сдали?",
            "fa": "عالی. آزمون را دادید؟"
          },
          {
            "speaker": "Б",
            "ru": "Вчера сдал, решил все задачи.",
            "fa": "دیروز دادم، همهٔ مسائل را حل کردم."
          },
          {
            "speaker": "А",
            "ru": "Проверьте результаты — всё правильно.",
            "fa": "نتایج را بررسی کنید — همه درست است."
          },
          {
            "speaker": "Б",
            "ru": "Значит, я поступлю в университет?",
            "fa": "پس وارد دانشگاه خواهم شد؟"
          },
          {
            "speaker": "А",
            "ru": "Уверен, что вы добьётесь успеха.",
            "fa": "مطمئنم موفق خواهید شد."
          },
          {
            "speaker": "Б",
            "ru": "Спасибо за помощь и терпение!",
            "fa": "ممنون از کمک و صبرتان!"
          }
        ]
      }
    },
    {
      "id": "b1l10",
      "title": "Giving Advice",
      "titleFa": "مشورت دادن",
      "level": "B1",
      "unit": "b1-advice",
      "vocabulary": [
        {
          "id": "b1l10v1",
          "ru": "совет",
          "fa": "توصیه",
          "ipa": "[sɐˈvʲet]",
          "category": "nouns"
        },
        {
          "id": "b1l10v2",
          "ru": "советовать / посоветовать",
          "fa": "توصیه کردن",
          "ipa": "[səvʲɪˈtɕəvətʲ / pəsəvʲɪˈtɕəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l10v3",
          "ru": "рекомендовать",
          "fa": "توصیه/پیشنهاد کردن",
          "ipa": "[rʲɪkəmʲɪnˈdɐvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l10v4",
          "ru": "предлагать / предложить",
          "fa": "پیشنهاد دادن",
          "ipa": "[prʲɪdlɐˈɡatʲ / prʲɪdlɐˈʐitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l10v5",
          "ru": "следует",
          "fa": "باید/شایسته است",
          "ipa": "[ˈslʲedʊjət]",
          "category": "modal"
        },
        {
          "id": "b1l10v6",
          "ru": "стоит",
          "fa": "ارزش دارد",
          "ipa": "[ˈstoɪt]",
          "category": "modal"
        },
        {
          "id": "b1l10v7",
          "ru": "не стоит",
          "fa": "ارزش ندارد",
          "ipa": "[nʲe ˈstoɪt]",
          "category": "modal"
        },
        {
          "id": "b1l10v8",
          "ru": "лучше",
          "fa": "بهتر است",
          "ipa": "[ˈlutɕə]",
          "category": "modal"
        },
        {
          "id": "b1l10v9",
          "ru": "необходимо",
          "fa": "ضروری است",
          "ipa": "[nʲɪəbxɐˈdʲimə]",
          "category": "adverbs"
        },
        {
          "id": "b1l10v10",
          "ru": "желательно",
          "fa": "مطلوب است",
          "ipa": "[ʐɨˈlatʲɪlʲnə]",
          "category": "adverbs"
        },
        {
          "id": "b1l10v11",
          "ru": "полезно",
          "fa": "مفید است",
          "ipa": "[pɐˈlʲeznə]",
          "category": "adverbs"
        },
        {
          "id": "b1l10v12",
          "ru": "вредно",
          "fa": "مضر است",
          "ipa": "[ˈvrʲednə]",
          "category": "adverbs"
        },
        {
          "id": "b1l10v13",
          "ru": "разумно",
          "fa": "عقلانی است",
          "ipa": "[rɐˈzumnə]",
          "category": "adverbs"
        },
        {
          "id": "b1l10v14",
          "ru": "риск",
          "fa": "ریسک",
          "ipa": "[rʲisk]",
          "category": "nouns"
        },
        {
          "id": "b1l10v15",
          "ru": "на вашем месте",
          "fa": "جای شما",
          "ipa": "[na ˈvaʂəm ˈmʲesʲtʲe]",
          "category": "phrases"
        },
        {
          "id": "b1l10v16",
          "ru": "прислушиваться",
          "fa": "گوش دادن به توصیه",
          "ipa": "[prʲɪsˈluʂɪvətsə]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Modal Predicates",
        "titleFa": "گزارش‌های وجهی",
        "explanation": "надо / нужно / стоит / следует + مصدر برای توصیه؛ با داتیف برای شخص: Вам нужно отдохнуть.",
        "table": [
          {
            "ru": "Вам надо отдохнуть.",
            "fa": "شما باید استراحت کنید (надо + مصدر)"
          },
          {
            "ru": "Стоит попробовать это блюдо.",
            "fa": "ارزش دارد این غذا را امتحان کنید"
          },
          {
            "ru": "Следует обратиться к врачу.",
            "fa": "شایسته است به پزشک مراجعه کنید"
          },
          {
            "ru": "Лучше не откладывать надолго.",
            "fa": "بهتر است طولانی به تعویق نیندازید"
          }
        ],
        "examples": [
          {
            "ru": "Советую вам прочитать эту книгу.",
            "fa": "توصیه می‌کنم این کتاب را بخوانید."
          },
          {
            "ru": "На вашем месте я бы согласился.",
            "fa": "جای شما موافقت می‌کردم."
          },
          {
            "ru": "Не стоит рисковать здоровьем.",
            "fa": "ارزش ندارد سلامت را به خطر بیندازید."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Не знаю, менять ли мне работу.",
            "fa": "نمی‌دانم شغلم را عوض کنم یا نه."
          },
          {
            "speaker": "Б",
            "ru": "А что именно тебя не устраивает?",
            "fa": "دقیقاً چه چیزی راضی‌ات نمی‌کند؟"
          },
          {
            "speaker": "А",
            "ru": "Зарплата низкая, а работы очень много.",
            "fa": "حقوق کم است و کار خیلی زیاد."
          },
          {
            "speaker": "Б",
            "ru": "Тогда стоит поискать другое место.",
            "fa": "آن وقت ارزش دارد جای دیگری بگردی."
          },
          {
            "speaker": "А",
            "ru": "Но опыта в новой сфере у меня нет.",
            "fa": "اما در حوزهٔ جدید تجربه ندارم."
          },
          {
            "speaker": "Б",
            "ru": "Советую сначала пройти специальные курсы.",
            "fa": "اول توصیه می‌کنم دوره‌های ویژه بگذرانی."
          },
          {
            "speaker": "А",
            "ru": "Хорошая идея, спасибо за совет!",
            "fa": "ایدهٔ خوبیه، ممنون از توصیه‌ات!"
          },
          {
            "speaker": "Б",
            "ru": "Прислушайся к себе, удачи!",
            "fa": "به خودت گوش بده، موفق باشی!"
          }
        ]
      }
    },
    {
      "id": "b1l11",
      "title": "Expressing an Opinion",
      "titleFa": "نظر دادن",
      "level": "B1",
      "unit": "b1-opinion",
      "vocabulary": [
        {
          "id": "b1l11v1",
          "ru": "мнение",
          "fa": "نظر",
          "ipa": "[ˈmnʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b1l11v2",
          "ru": "точка зрения",
          "fa": "دیدگاه",
          "ipa": "[ˈtotɕɪk ˈzrʲenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "b1l11v3",
          "ru": "считать",
          "fa": "محاسبه کردن/پنداشتن",
          "ipa": "[ɕɪˈtatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l11v4",
          "ru": "полагать",
          "fa": "گمان کردن",
          "ipa": "[pəlɐˈɡatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l11v5",
          "ru": "утверждать",
          "fa": "ادعا کردن",
          "ipa": "[ʊtvʲɪrˈʐdatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l11v6",
          "ru": "возражать / возразить",
          "fa": "مخالفت کردن",
          "ipa": "[vəzrɐˈʐatʲ / vəzrɐˈzitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l11v7",
          "ru": "спорить",
          "fa": "بحث کردن",
          "ipa": "[ˈsporʲɪtʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l11v8",
          "ru": "убеждать / убедить",
          "fa": "متقاعد کردن",
          "ipa": "[ʊbʲɪˈdʐatʲ / ʊbʲɪˈdʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l11v9",
          "ru": "сомневаться",
          "fa": "شک داشتن",
          "ipa": "[sɐmˈnʲevətsə]",
          "category": "verbs"
        },
        {
          "id": "b1l11v10",
          "ru": "уверенный",
          "fa": "مطمئن",
          "ipa": "[ʊˈvʲerʲɪnːɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l11v11",
          "ru": "по-моему",
          "fa": "به‌نظر من",
          "ipa": "[pəˈmojɪmə]",
          "category": "phrases"
        },
        {
          "id": "b1l11v12",
          "ru": "с одной стороны",
          "fa": "از یک سو",
          "ipa": "[s ɐdˈnaj stərɐˈnɨ]",
          "category": "phrases"
        },
        {
          "id": "b1l11v13",
          "ru": "с другой стороны",
          "fa": "از سوی دیگر",
          "ipa": "[z drʊˈɡoj stərɐˈnɨ]",
          "category": "phrases"
        },
        {
          "id": "b1l11v14",
          "ru": "в любом случае",
          "fa": "در هر صورت",
          "ipa": "[v lʲʊˈbom ˈslutɕə]",
          "category": "phrases"
        },
        {
          "id": "b1l11v15",
          "ru": "довод",
          "fa": "دلیل/استدلال",
          "ipa": "[dɐˈvot]",
          "category": "nouns"
        },
        {
          "id": "b1l11v16",
          "ru": "спорный",
          "fa": "بحث‌برانگیز",
          "ipa": "[ˈspornɨj]",
          "category": "adjectives"
        }
      ],
      "grammar": {
        "title": "Reported Speech",
        "titleFa": "نقل‌قول غیرمستقیم",
        "explanation": "با что برای خبر و с ли/кто-что برای پرسش: Он сказал, что занят; Она спросила, где я живу.",
        "table": [
          {
            "ru": "Он сказал, что он занят.",
            "fa": "گفت که مشغول است (что + جمله)"
          },
          {
            "ru": "Она спросила, где я живу.",
            "fa": "پرسید کجا زندگی می‌کنم (کلمه پرسشی)"
          },
          {
            "ru": "Я думаю, что это правильно.",
            "fa": "فکر می‌کنم این درست است"
          },
          {
            "ru": "Они интересуются, когда начнётся урок.",
            "fa": "آن‌ها علاقه دارند بدانند درس کی شروع می‌شود"
          }
        ],
        "examples": [
          {
            "ru": "Он считает, что экзамен был трудным.",
            "fa": "او می‌پندارد امتحان سخت بود."
          },
          {
            "ru": "Она утверждает, что видела его вчера.",
            "fa": "ادعا می‌کند دیروز او را دیده است."
          },
          {
            "ru": "По-моему, это не лучшая идея.",
            "fa": "به‌نظر من این بهترین ایده نیست."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Я считаю, что технологии улучшают жизнь.",
            "fa": "نظر من فناوری زندگی را بهتر می‌کند."
          },
          {
            "speaker": "Б",
            "ru": "С одной стороны, да, но есть проблемы.",
            "fa": "از یک سو بله، اما مشکلاتی هست."
          },
          {
            "speaker": "А",
            "ru": "Какие проблемы, например?",
            "fa": "مثلاً چه مشکلاتی؟"
          },
          {
            "speaker": "Б",
            "ru": "Люди слишком зависят от своих гаджетов.",
            "fa": "مردم بیش از حد به گجت‌هایشان وابسته‌اند."
          },
          {
            "speaker": "А",
            "ru": "Не соглашусь, это вопрос баланса.",
            "fa": "موافق نیستم، مسئلهٔ تعادل است."
          },
          {
            "speaker": "Б",
            "ru": "Возможно, в этом ты прав.",
            "fa": "شاید در این نکته حق با توست."
          },
          {
            "speaker": "А",
            "ru": "В любом случае прогресс неизбежен.",
            "fa": "در هر صورت پیشرفت اجتناب‌ناپذیر است."
          },
          {
            "speaker": "Б",
            "ru": "С этим утверждением я согласна.",
            "fa": "با این ادعا موافقم."
          }
        ]
      }
    },
    {
      "id": "b1l12",
      "title": "Hypothetical Mood",
      "titleFa": "وجه فرضی",
      "level": "B1",
      "unit": "b1-conditional",
      "vocabulary": [
        {
          "id": "b1l12v1",
          "ru": "условие",
          "fa": "شرط",
          "ipa": "[ʊˈslovʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b1l12v2",
          "ru": "мечтать",
          "fa": "آرزو کردن",
          "ipa": "[mʲɪtɕˈtatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l12v3",
          "ru": "желание",
          "fa": "خواهش/آرزو",
          "ipa": "[ʐɪˈlanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b1l12v4",
          "ru": "возможность",
          "fa": "امکان",
          "ipa": "[vɐzˈmoʐnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "b1l12v5",
          "ru": "реальность",
          "fa": "واقعیت",
          "ipa": "[rʲɪˈalʲnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "b1l12v6",
          "ru": "фантазия",
          "fa": "تخیل",
          "ipa": "[fəntɐˈzʲijə]",
          "category": "nouns"
        },
        {
          "id": "b1l12v7",
          "ru": "представлять / представить",
          "fa": "تصور کردن",
          "ipa": "[prʲɪtstɐˈvlʲatʲ / prʲɪtstɐˈvitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l12v8",
          "ru": "хотелось бы",
          "fa": "دوست داشتم",
          "ipa": "[xɐˈtʲeləsə bɨ]",
          "category": "phrases"
        },
        {
          "id": "b1l12v9",
          "ru": "было бы",
          "fa": "می‌بود",
          "ipa": "[ˈbɨlə bɨ]",
          "category": "phrases"
        },
        {
          "id": "b1l12v10",
          "ru": "мог бы",
          "fa": "می‌توانستم",
          "ipa": "[mok bɨ]",
          "category": "phrases"
        },
        {
          "id": "b1l12v11",
          "ru": "жаль",
          "fa": "حیف است",
          "ipa": "[ʐalʲ]",
          "category": "predicatives"
        },
        {
          "id": "b1l12v12",
          "ru": "к сожалению",
          "fa": "متأسفانه",
          "ipa": "[k səʐɪˈlʲenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "b1l12v13",
          "ru": "на самом деле",
          "fa": "در واقع",
          "ipa": "[nə ˈsaməm ˈdʲelʲə]",
          "category": "phrases"
        },
        {
          "id": "b1l12v14",
          "ru": "в действительности",
          "fa": "در حقیقت",
          "ipa": "[v dʲɪjstvʲɪˈtelʲnəstʲi]",
          "category": "adverbs"
        },
        {
          "id": "b1l12v15",
          "ru": "надеяться",
          "fa": "امیدوار بودن",
          "ipa": "[nɐˈdʲe(j)ətsə]",
          "category": "verbs"
        },
        {
          "id": "b1l12v16",
          "ru": "получаться / получиться",
          "fa": "موفق شدن/اتفاق افتادن",
          "ipa": "[pəˈlutɕətsə / pəˈlutɕitsə]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Conditional with Бы",
        "titleFa": "شرطی با бы",
        "explanation": "وجه التزامی با فعل گذشته + бы ساخته می‌شود و برای آرزو یا شرط غیرواقعی به کار می‌رود.",
        "table": [
          {
            "ru": "Я бы поехал в Москву.",
            "fa": "به مسکو می‌رفتم (گذشته + бы)"
          },
          {
            "ru": "Ты бы помог мне?",
            "fa": "به من کمک می‌کردی؟"
          },
          {
            "ru": "Она бы согласилась.",
            "fa": "او موافقت می‌کرد"
          },
          {
            "ru": "Мы бы купили дом.",
            "fa": "ما خانه می‌خریدیم"
          }
        ],
        "examples": [
          {
            "ru": "Если бы у меня были деньги, я бы купил машину.",
            "fa": "اگر پول داشتم ماشین می‌خریدم."
          },
          {
            "ru": "Хотелось бы поговорить с директором.",
            "fa": "دوست داشتم با مدیر صحبت کنم."
          },
          {
            "ru": "На твоём месте я бы отказался.",
            "fa": "جای تو صرف‌نظر می‌کردم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Если бы ты мог, куда бы ты поехал?",
            "fa": "اگر می‌توانستی کجا می‌رفتی؟"
          },
          {
            "speaker": "Б",
            "ru": "Я бы посетил Японию, давно мечтаю.",
            "fa": "از ژاپن دیدن می‌کردم، مدت‌ها آرزویش را دارم."
          },
          {
            "speaker": "А",
            "ru": "Почему именно Японию?",
            "fa": "چرا دقیقاً ژاپن؟"
          },
          {
            "speaker": "Б",
            "ru": "Мне интересна их культура и история.",
            "fa": "فرهنگ و تاریخشان برایم جالب است."
          },
          {
            "speaker": "А",
            "ru": "А я бы поехала в Италию.",
            "fa": "من به ایتالیا می‌رفتم."
          },
          {
            "speaker": "Б",
            "ru": "Хотелось бы увидеть Рим вместе.",
            "fa": "دوست داشتم رم را با هم ببینیم."
          },
          {
            "speaker": "А",
            "ru": "Жаль, что сейчас нет возможности.",
            "fa": "حیف که الان امکان نیست."
          },
          {
            "speaker": "Б",
            "ru": "Надеюсь, когда-нибудь получится.",
            "fa": "امیدوارم روزی ممکن شود."
          }
        ]
      }
    },
    {
      "id": "b1l13",
      "title": "Making Comparisons",
      "titleFa": "مقایسه کردن",
      "level": "B1",
      "unit": "b1-compare",
      "vocabulary": [
        {
          "id": "b1l13v1",
          "ru": "сравнивать / сравнить",
          "fa": "مقایسه کردن",
          "ipa": "[srɐvˈnʲivətʲ / srɐvˈnitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l13v2",
          "ru": "похожий",
          "fa": "شبیه",
          "ipa": "[pɐˈxoʐɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l13v3",
          "ru": "одинаковый",
          "fa": "یکسان",
          "ipa": "[ɐdʲɪˈnakəvɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l13v4",
          "ru": "различный",
          "fa": "متفاوت",
          "ipa": "[rɐzˈlʲitɕnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l13v5",
          "ru": "отличаться",
          "fa": "متفاوت بودن",
          "ipa": "[ɐtˈlʲitɕətsə]",
          "category": "verbs"
        },
        {
          "id": "b1l13v6",
          "ru": "разница",
          "fa": "تفاوت",
          "ipa": "[ˈraznʲitsə]",
          "category": "nouns"
        },
        {
          "id": "b1l13v7",
          "ru": "сходство",
          "fa": "شباهت",
          "ipa": "[ˈsxotstvə]",
          "category": "nouns"
        },
        {
          "id": "b1l13v8",
          "ru": "больше",
          "fa": "بیشتر",
          "ipa": "[ˈbolʲʂə]",
          "category": "comparatives"
        },
        {
          "id": "b1l13v9",
          "ru": "меньше",
          "fa": "کمتر",
          "ipa": "[ˈmʲenʲʂə]",
          "category": "comparatives"
        },
        {
          "id": "b1l13v10",
          "ru": "лучше",
          "fa": "بهتر",
          "ipa": "[ˈlutɕə]",
          "category": "comparatives"
        },
        {
          "id": "b1l13v11",
          "ru": "хуже",
          "fa": "بدتر",
          "ipa": "[ˈxuʐə]",
          "category": "comparatives"
        },
        {
          "id": "b1l13v12",
          "ru": "старше",
          "fa": "مسن‌تر",
          "ipa": "[ˈstarʂə]",
          "category": "comparatives"
        },
        {
          "id": "b1l13v13",
          "ru": "моложе",
          "fa": "جوان‌تر",
          "ipa": "[mɐˈloʐə]",
          "category": "comparatives"
        },
        {
          "id": "b1l13v14",
          "ru": "самый",
          "fa": "ترین (عالی)",
          "ipa": "[ˈsaməj]",
          "category": "adjectives"
        },
        {
          "id": "b1l13v15",
          "ru": "наиболее",
          "fa": "بیشترین",
          "ipa": "[nɐɪˈbolʲəjə]",
          "category": "adverbs"
        },
        {
          "id": "b1l13v16",
          "ru": "гораздо",
          "fa": "بسیار (تأکیدی)",
          "ipa": "[ɡɐˈrazdə]",
          "category": "adverbs"
        }
      ],
      "grammar": {
        "title": "Comparative and Superlative",
        "titleFa": "تفضیلی و عالی",
        "explanation": "تفضیلی با -ее و чем؛ عالی با самый + صفت یا تفضیلی + из/всех.",
        "table": [
          {
            "ru": "Москва больше, чем Петербург.",
            "fa": "مسکو بزرگ‌تر از سنت‌پترزبورگ است"
          },
          {
            "ru": "Это самый красивый город.",
            "fa": "این زیباترین شهر است (самый + صفت)"
          },
          {
            "ru": "Он работает больше всех.",
            "fa": "از همه بیشتر کار می‌کند"
          },
          {
            "ru": "Этот парк красивее того.",
            "fa": "این پارک زیباتر از آن پارک است"
          }
        ],
        "examples": [
          {
            "ru": "Этот район тише и уютнее.",
            "fa": "این محله آرام‌تر و دنج‌تر است."
          },
          {
            "ru": "Это гораздо интереснее, чем я думал.",
            "fa": "خیلی جالب‌تر از آن است که فکر می‌کردم."
          },
          {
            "ru": "Брат на три года старше меня.",
            "fa": "برادرم سه سال از من بزرگ‌تر است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Москва или Петербург — что лучше?",
            "fa": "مسکو یا سنت‌پترزبورگ — کدام بهتر است؟"
          },
          {
            "speaker": "Б",
            "ru": "Москва больше и современнее.",
            "fa": "مسکو بزرگ‌تر و مدرن‌تر است."
          },
          {
            "speaker": "А",
            "ru": "Зато Петербург красивее.",
            "fa": "در عوض سنت‌پترزبورگ زیباتر است."
          },
          {
            "speaker": "Б",
            "ru": "Согласна, архитектура там интереснее.",
            "fa": "موافقم، معماری آنجا جالب‌تر است."
          },
          {
            "speaker": "А",
            "ru": "А где жизнь дороже?",
            "fa": "کجا زندگی گران‌تر است؟"
          },
          {
            "speaker": "Б",
            "ru": "В Москве гораздо дороже.",
            "fa": "در مسکو بسیار گران‌تر."
          },
          {
            "speaker": "А",
            "ru": "Тогда Петербург практичнее.",
            "fa": "پس سنت‌پترزبورگ عملی‌تر است."
          },
          {
            "speaker": "Б",
            "ru": "Но в Москве больше возможностей.",
            "fa": "اما در مسکو فرصت‌ها بیشتر است."
          }
        ]
      }
    },
    {
      "id": "b1l14",
      "title": "Telling a Story",
      "titleFa": "قصه گفتن",
      "level": "B1",
      "unit": "b1-narration",
      "vocabulary": [
        {
          "id": "b1l14v1",
          "ru": "рассказывать / рассказать",
          "fa": "تعریف کردن",
          "ipa": "[rəskɐˈzɨvətʲ / rəskɐˈzatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l14v2",
          "ru": "история",
          "fa": "داستان/تاریخ",
          "ipa": "[ˈistərʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b1l14v3",
          "ru": "случай",
          "fa": "اتفاق/موقعیت",
          "ipa": "[ˈslutɕaj]",
          "category": "nouns"
        },
        {
          "id": "b1l14v4",
          "ru": "происходить / произойти",
          "fa": "رخ دادن",
          "ipa": "[prəɪsxɐˈdʲitʲ / prəɪzɐjtˈtʲi]",
          "category": "verbs"
        },
        {
          "id": "b1l14v5",
          "ru": "сначала",
          "fa": "ابتدا",
          "ipa": "[snɐˈtɕalə]",
          "category": "adverbs"
        },
        {
          "id": "b1l14v6",
          "ru": "потом",
          "fa": "سپس",
          "ipa": "[pɐˈtom]",
          "category": "adverbs"
        },
        {
          "id": "b1l14v7",
          "ru": "затем",
          "fa": "آن‌وقت",
          "ipa": "[zɐˈtʲem]",
          "category": "adverbs"
        },
        {
          "id": "b1l14v8",
          "ru": "наконец",
          "fa": "بالاخره",
          "ipa": "[nəkɐˈnʲets]",
          "category": "adverbs"
        },
        {
          "id": "b1l14v9",
          "ru": "вдруг",
          "fa": "ناگهان",
          "ipa": "[vdruk]",
          "category": "adverbs"
        },
        {
          "id": "b1l14v10",
          "ru": "неожиданно",
          "fa": "غیرمنتظره",
          "ipa": "[nʲɪəʐɨˈdanə]",
          "category": "adverbs"
        },
        {
          "id": "b1l14v11",
          "ru": "внезапно",
          "fa": "یک‌باره",
          "ipa": "[vnʲɪˈzapnə]",
          "category": "adverbs"
        },
        {
          "id": "b1l14v12",
          "ru": "оказаться",
          "fa": "معلوم شدن",
          "ipa": "[ɐkɐˈzatsə]",
          "category": "verbs"
        },
        {
          "id": "b1l14v13",
          "ru": "удивительный",
          "fa": "شگفت‌انگیز",
          "ipa": "[ʊdʲɪˈvitʲɪlʲnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l14v14",
          "ru": "невероятный",
          "fa": "باورنکردنی",
          "ipa": "[nʲɪvʲɪrɐˈjatnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l14v15",
          "ru": "в результате",
          "fa": "در نتیجه",
          "ipa": "[v rʲɪzʊlʲˈtatʲi]",
          "category": "phrases"
        },
        {
          "id": "b1l14v16",
          "ru": "приключение",
          "fa": "ماجرا",
          "ipa": "[prʲɪkluˈtɕenʲɪjə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Sequence Markers",
        "titleFa": "نشانه‌های ترتیب",
        "explanation": "برای روایت از نشانگرهای زمانی استفاده کنید: сначала… потом… затем… наконец… و برای غافلگیری вдруг/неожиданно.",
        "table": [
          {
            "ru": "Сначала мы проснулись.",
            "fa": "ابتدا بیدار شدیم"
          },
          {
            "ru": "Потом позавтракали.",
            "fa": "سپس صبحانه خوردیم"
          },
          {
            "ru": "Затем пошли гулять.",
            "fa": "آن‌وقت رفتیم قدم بزنیم"
          },
          {
            "ru": "Наконец вернулись домой.",
            "fa": "بالاخره به خانه برگشتیم"
          }
        ],
        "examples": [
          {
            "ru": "Вдруг мы увидели старого друга.",
            "fa": "ناگهان دوست قدیمی را دیدیم."
          },
          {
            "ru": "Оказалось, что он живёт рядом.",
            "fa": "معلوم شد او نزدیک زندگی می‌کند."
          },
          {
            "ru": "В результате мы подружились снова.",
            "fa": "در نتیجه دوباره دوست شدیم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Расскажи, как прошла твоя поездка.",
            "fa": "تعریف کن سفرت چطور بود."
          },
          {
            "speaker": "Б",
            "ru": "Это была невероятная история!",
            "fa": "یک داستان باورنکردنی بود!"
          },
          {
            "speaker": "А",
            "ru": "Что именно случилось?",
            "fa": "دقیقاً چه اتفاقی افتاد؟"
          },
          {
            "speaker": "Б",
            "ru": "Сначала мы заблудились в лесу.",
            "fa": "ابتدا در جنگل گم شدیم."
          },
          {
            "speaker": "А",
            "ru": "О нет! И что было потом?",
            "fa": "وای! بعدش چه شد؟"
          },
          {
            "speaker": "Б",
            "ru": "Потом вдруг нашли маленькую деревню.",
            "fa": "بعد ناگهان یک دهکدهٔ کوچک پیدا کردیم."
          },
          {
            "speaker": "А",
            "ru": "Какое приключение! Повезло.",
            "fa": "چه ماجراجویی! خوش‌شانس بودید."
          },
          {
            "speaker": "Б",
            "ru": "Да, наконец добрались до дома.",
            "fa": "بله، بالاخره به خانه رسیدیم."
          }
        ]
      }
    },
    {
      "id": "b1l15",
      "title": "Culture and Traditions",
      "titleFa": "فرهنگ و سنت‌ها",
      "level": "B1",
      "unit": "b1-culture",
      "vocabulary": [
        {
          "id": "b1l15v1",
          "ru": "культура",
          "fa": "فرهنگ",
          "ipa": "[kʊlʲˈturə]",
          "category": "nouns"
        },
        {
          "id": "b1l15v2",
          "ru": "традиция",
          "fa": "سنت",
          "ipa": "[trɐˈdʲitsɨjə]",
          "category": "nouns"
        },
        {
          "id": "b1l15v3",
          "ru": "обычай",
          "fa": "رسوم",
          "ipa": "[ɐˈbɨtɕaj]",
          "category": "nouns"
        },
        {
          "id": "b1l15v4",
          "ru": "праздник",
          "fa": "جشن",
          "ipa": "[ˈprazdnʲɪk]",
          "category": "nouns"
        },
        {
          "id": "b1l15v5",
          "ru": "отмечать / отметить",
          "fa": "جشن گرفتن",
          "ipa": "[ɐtmʲɪˈtɕatʲ / ɐtˈmʲetʲɪtʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l15v6",
          "ru": "народный",
          "fa": "مردمی",
          "ipa": "[nɐˈrodnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l15v7",
          "ru": "религиозный",
          "fa": "مذهبی",
          "ipa": "[rʲɪlʲɪˈɡʲioznɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l15v8",
          "ru": "светский",
          "fa": "غیرمذهبی/دنیوی",
          "ipa": "[ˈsvʲetskʲɪj]",
          "category": "adjectives"
        },
        {
          "id": "b1l15v9",
          "ru": "поздравлять / поздравить",
          "fa": "تبریک گفتن",
          "ipa": "[pəzdrɐˈvlʲatʲ / pəzdrɐˈvitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l15v10",
          "ru": "подарок",
          "fa": "هدیه",
          "ipa": "[pɐˈdarək]",
          "category": "nouns"
        },
        {
          "id": "b1l15v11",
          "ru": "дарить / подарить",
          "fa": "هدیه دادن",
          "ipa": "[ˈdarʲitʲ / pədɐˈrʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l15v12",
          "ru": "гость",
          "fa": "مهمان",
          "ipa": "[gostʲ]",
          "category": "people"
        },
        {
          "id": "b1l15v13",
          "ru": "гостеприимство",
          "fa": "مهمان‌نوازی",
          "ipa": "[ɡəstʲɪprʲɪˈimstvə]",
          "category": "nouns"
        },
        {
          "id": "b1l15v14",
          "ru": "соблюдать",
          "fa": "رعایت کردن",
          "ipa": "[səblʲʊˈdatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l15v15",
          "ru": "передаваться",
          "fa": "منتقل شدن",
          "ipa": "[pʲɪrʲɪˈdavatʲsə]",
          "category": "verbs"
        },
        {
          "id": "b1l15v16",
          "ru": "поколение",
          "fa": "نسل",
          "ipa": "[pəkɐˈlʲenʲɪjə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Dative Recipient with Darить",
        "titleFa": "داتیف گیرنده با дарить",
        "explanation": "گیرندهٔ هدیه در حالت داتیف می‌آید: дарить кому? — мне, другу, детям.",
        "table": [
          {
            "ru": "Она подарила мне цветы.",
            "fa": "او به من گل هدیه داد (мне — داتیف)"
          },
          {
            "ru": "Дед подарил внуку книгу.",
            "fa": "پدربزرگ به نوه کتاب هدیه داد"
          },
          {
            "ru": "Мы дарим друзьям подарки.",
            "fa": "ما به دوستان هدیه می‌دهیم"
          },
          {
            "ru": "Традиции передаются детям.",
            "fa": "سنت‌ها به بچه‌ها منتقل می‌شود"
          }
        ],
        "examples": [
          {
            "ru": "Мы отмечаем Новый год с семьёй.",
            "fa": "سال نو را با خانواده جشن می‌گیریم."
          },
          {
            "ru": "В России соблюдают много традиций.",
            "fa": "در روسیه سنت‌های زیادی رعایت می‌شود."
          },
          {
            "ru": "Гостеприимство — важная черта культуры.",
            "fa": "مهمان‌نوازی ویژگی مهم فرهنگ است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Как вы обычно отмечаете Новый год?",
            "fa": "سال نو را معمولاً چطور جشن می‌گیرید؟"
          },
          {
            "speaker": "Б",
            "ru": "Собираемся всей большой семьёй.",
            "fa": "با همهٔ خانوادهٔ بزرگ جمع می‌شویم."
          },
          {
            "speaker": "А",
            "ru": "Какие у вас есть традиции?",
            "fa": "چه سنت‌هایی دارید؟"
          },
          {
            "speaker": "Б",
            "ru": "Дарим подарки и смотрим салют.",
            "fa": "هدیه می‌دهیم و آتش‌بازی می‌بینیم."
          },
          {
            "speaker": "А",
            "ru": "А у нас принято готовить много еды.",
            "fa": "در رسم ما غذای زیاد پختن مرسوم است."
          },
          {
            "speaker": "Б",
            "ru": "Мы тоже, оливье обязательно.",
            "fa": "ما هم همین‌طور، سالاد المیو حتماً."
          },
          {
            "speaker": "А",
            "ru": "Это настоящая народная традиция.",
            "fa": "این یک سنت واقعی مردمی است."
          },
          {
            "speaker": "Б",
            "ru": "Да, передаётся из поколения в поколение.",
            "fa": "بله، از نسلی به نسل دیگر منتقل می‌شود."
          }
        ]
      }
    },
    {
      "id": "b1l16",
      "title": "Environment",
      "titleFa": "محیط زیست",
      "level": "B1",
      "unit": "b1-ecology",
      "vocabulary": [
        {
          "id": "b1l16v1",
          "ru": "окружающая среда",
          "fa": "محیط زیست",
          "ipa": "[ɐkrʊˈʐajʊɕəjə srʲɪˈda]",
          "category": "phrases"
        },
        {
          "id": "b1l16v2",
          "ru": "природа",
          "fa": "طبیعت",
          "ipa": "[prʲɪˈrodə]",
          "category": "nature"
        },
        {
          "id": "b1l16v3",
          "ru": "экология",
          "fa": "بوم‌شناسی",
          "ipa": "[ɛkɐˈloɡʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b1l16v4",
          "ru": "загрязнение",
          "fa": "آلودگی",
          "ipa": "[zəɡrʲɪzˈnʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b1l16v5",
          "ru": "загрязнять / загрязнить",
          "fa": "آلوده کردن",
          "ipa": "[zəɡrʲɪzˈnʲatʲ / zəɡrʲɪzˈnitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l16v6",
          "ru": "мусор",
          "fa": "زباله",
          "ipa": "[ˈmusər]",
          "category": "nouns"
        },
        {
          "id": "b1l16v7",
          "ru": "отходы",
          "fa": "پسماند",
          "ipa": "[ɐtˈxodɨ]",
          "category": "nouns"
        },
        {
          "id": "b1l16v8",
          "ru": "перерабатывать / переработать",
          "fa": "بازیافت کردن",
          "ipa": "[pʲɪrʲɪrɐˈbatɨvətʲ / pʲɪrʲɪrɐˈbatatʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l16v9",
          "ru": "сортировать",
          "fa": "تفکیک کردن",
          "ipa": "[sɐrˈtʲirəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l16v10",
          "ru": "экономить / сэкономить",
          "fa": "صرفه‌جویی کردن",
          "ipa": "[ɛkɐˈnomʲitʲ / sʲɪkɐˈnomʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l16v11",
          "ru": "энергия",
          "fa": "انرژی",
          "ipa": "[ɛnʲɪrˈɡʲijə]",
          "category": "nouns"
        },
        {
          "id": "b1l16v12",
          "ru": "ресурсы",
          "fa": "منابع",
          "ipa": "[rʲɪˈsursɨ]",
          "category": "nouns"
        },
        {
          "id": "b1l16v13",
          "ru": "защищать / защитить",
          "fa": "حفاظت کردن",
          "ipa": "[zəɕɪˈɕatʲ / zəɕɪˈtʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l16v14",
          "ru": "сохранять / сохранить",
          "fa": "حفظ کردن",
          "ipa": "[səxrɐˈnʲatʲ / səxrɐˈnitʲ]",
          "category": "verbs"
        },
        {
          "id": "b1l16v15",
          "ru": "возобновляемый",
          "fa": "قابل تمدید/تجدیدپذیر",
          "ipa": "[vəzɐbnɐˈvlʲajɪmɨj]",
          "category": "adjectives"
        },
        {
          "id": "b1l16v16",
          "ru": "устойчивый",
          "fa": "پایدار",
          "ipa": "[ʊstɐjˈtɕɪvɨj]",
          "category": "adjectives"
        }
      ],
      "grammar": {
        "title": "Passive Participles",
        "titleFa": "صفت‌های مفعولی",
        "explanation": "صفت مفعولی گذشته با -нн-/-т- ساخته می‌شود: загрязнённый, закрытый؛ شکل کوتاه: город загрязнён.",
        "table": [
          {
            "ru": "загрязнённая река",
            "fa": "رودخانهٔ آلوده (مفعولی گذشته -нн-)"
          },
          {
            "ru": "переработанный пластик",
            "fa": "پلاستیک بازیافت‌شده"
          },
          {
            "ru": "защищённые территории",
            "fa": "مناطق حفاظت‌شده"
          },
          {
            "ru": "Город сильно загрязнён.",
            "fa": "شهر به‌شدت آلوده است (شکل کوتاه)"
          }
        ],
        "examples": [
          {
            "ru": "Загрязнённый воздух вреден для здоровья.",
            "fa": "هوای آلوده برای سلامتی مضر است."
          },
          {
            "ru": "Мы должны сохранять природу.",
            "fa": "ما باید طبیعت را حفظ کنیم."
          },
          {
            "ru": "Это возобновляемый источник энергии.",
            "fa": "این منبع انرژی تجدیدپذیر است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Ты сортируешь дома мусор?",
            "fa": "در خانه زباله را تفکیک می‌کنی؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, пластик, стекло и бумагу отдельно.",
            "fa": "بله، پلاستیک، شیشه و کاغذ را جدا."
          },
          {
            "speaker": "А",
            "ru": "Молодец! Это помогает экологии.",
            "fa": "آفرین! این به بوم‌شناسی کمک می‌کند."
          },
          {
            "speaker": "Б",
            "ru": "Ещё я экономлю воду и электричество.",
            "fa": "همچنین آب و برق را صرفه‌جویی می‌کنم."
          },
          {
            "speaker": "А",
            "ru": "Как именно ты это делаешь?",
            "fa": "دقیقاً چطور این کار را می‌کنی؟"
          },
          {
            "speaker": "Б",
            "ru": "Выключаю свет, закрываю кран.",
            "fa": "چراغ را خاموش و شیر آب را می‌بندم."
          },
          {
            "speaker": "А",
            "ru": "Каждый должен защищать природу.",
            "fa": "هر کس باید از طبیعت حفاظت کند."
          },
          {
            "speaker": "Б",
            "ru": "Согласен, это наша ответственность.",
            "fa": "موافقم، این مسئولیت ماست."
          }
        ]
      }
    },
    {
      "id": "b2l9",
      "title": "Hypothetical Situations",
      "titleFa": "موقعیت‌های فرضی",
      "level": "B2",
      "unit": "b2-hypothesis",
      "vocabulary": [
        {
          "id": "b2l9v1",
          "ru": "гипотеза",
          "fa": "فرضیه",
          "ipa": "[ɡʲɪˈpotʲɪzə]",
          "category": "nouns"
        },
        {
          "id": "b2l9v2",
          "ru": "предположение",
          "fa": "فرض/حدس",
          "ipa": "[prʲɪdpəlɐˈʐenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l9v3",
          "ru": "предполагать / предположить",
          "fa": "فرض کردن",
          "ipa": "[prʲɪdpəlɐˈɡatʲ / prʲɪtpəlɐˈʐitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l9v4",
          "ru": "допускать / допустить",
          "fa": "احتمال دادن",
          "ipa": "[dəpʊsˈkatʲ / dəpʊsˈtitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l9v5",
          "ru": "вероятно",
          "fa": "احتمالاً",
          "ipa": "[vʲɪrɐˈjatnə]",
          "category": "adverbs"
        },
        {
          "id": "b2l9v6",
          "ru": "скорее всего",
          "fa": "به‌احتمال زیاد",
          "ipa": "[skɐˈreɪ fsʲɪˈvo]",
          "category": "phrases"
        },
        {
          "id": "b2l9v7",
          "ru": "вряд ли",
          "fa": "بعید است",
          "ipa": "[vrʲat lʲi]",
          "category": "phrases"
        },
        {
          "id": "b2l9v8",
          "ru": "едва ли",
          "fa": "به‌سختی ممکن است",
          "ipa": "[jɪdˈva lʲi]",
          "category": "phrases"
        },
        {
          "id": "b2l9v9",
          "ru": "при условии",
          "fa": "به شرط آنکه",
          "ipa": "[prʲɪ ʊˈslovʲɪjɪ]",
          "category": "phrases"
        },
        {
          "id": "b2l9v10",
          "ru": "в случае",
          "fa": "در صورت",
          "ipa": "[f ˈslutɕəjɪ]",
          "category": "phrases"
        },
        {
          "id": "b2l9v11",
          "ru": "в противном случае",
          "fa": "در غیر این صورت",
          "ipa": "[f prɐˈtʲivnəm ˈslutɕəjɪ]",
          "category": "phrases"
        },
        {
          "id": "b2l9v12",
          "ru": "иначе",
          "fa": "وگرنه",
          "ipa": "[ɪˈnatɕə]",
          "category": "adverbs"
        },
        {
          "id": "b2l9v13",
          "ru": "допустим",
          "fa": "فرض کنیم",
          "ipa": "[dəpʊsˈtʲim]",
          "category": "phrases"
        },
        {
          "id": "b2l9v14",
          "ru": "представим себе",
          "fa": "تصور کنیم",
          "ipa": "[prʲɪtstɐˈvim sʲɪˈbʲe]",
          "category": "phrases"
        },
        {
          "id": "b2l9v15",
          "ru": "последствие",
          "fa": "پیامد",
          "ipa": "[pəˈslʲetstvʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l9v16",
          "ru": "исход",
          "fa": "نتیجهٔ نهایی",
          "ipa": "[ɪsˈxot]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Mixed Conditionals",
        "titleFa": "شرطی‌های ترکیبی",
        "explanation": "شرط گذشته با если бы + تام؛ نتیجه می‌تواند به حال یا آینده مربوط باشد: Если бы он учился, он бы сейчас работал.",
        "table": [
          {
            "ru": "Если бы я знал, я бы пришёл.",
            "fa": "اگر می‌دانستم می‌آمدم (هر دو گذشته)"
          },
          {
            "ru": "Если бы у меня было время, я бы помог.",
            "fa": "اگر وقت داشتم کمک می‌کردم"
          },
          {
            "ru": "Если ты придёшь, мы пойдём в кино.",
            "fa": "اگر بیایی به سینما می‌رویم (واقعی، آینده)"
          },
          {
            "ru": "Если бы он учился, он бы сейчас работал.",
            "fa": "اگر درس می‌خواند، حالا کار می‌کرد (ترکیبی)"
          }
        ],
        "examples": [
          {
            "ru": "Допустим, что он прав — что тогда?",
            "fa": "فرض کنیم حق با اوست — پس چه؟"
          },
          {
            "ru": "Вряд ли он согласится на такие условия.",
            "fa": "بعید است با این شرایط موافقت کند."
          },
          {
            "ru": "При условии хорошей погоды мы поедем.",
            "fa": "به شرط هوای خوب راهی خواهیم شد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Допустим, мы откроем новый филиал.",
            "fa": "فرض کنیم شعبهٔ جدیدی باز می‌کنیم."
          },
          {
            "speaker": "Б",
            "ru": "Вероятно, понадобится больше сотрудников.",
            "fa": "احتمالاً به کارمند بیشتری نیاز خواهد بود."
          },
          {
            "speaker": "А",
            "ru": "А если не найдём квалифицированных?",
            "fa": "اگر متخصص واجد شرایط پیدا نکنیم؟"
          },
          {
            "speaker": "Б",
            "ru": "Тогда придётся обучать новичков.",
            "fa": "آن وقت باید تازه‌کارها را آموزش دهیم."
          },
          {
            "speaker": "А",
            "ru": "Это займёт время, вряд ли успеем.",
            "fa": "وقت می‌برد، بعید است برسیم."
          },
          {
            "speaker": "Б",
            "ru": "При хорошем финансировании успеем.",
            "fa": "با تأمین مالی خوب می‌رسیم."
          },
          {
            "speaker": "А",
            "ru": "В противном случае отложим открытие.",
            "fa": "در غیر این صورت افتتاح را به تعویق می‌اندازیم."
          },
          {
            "speaker": "Б",
            "ru": "Скорее всего, это разумное решение.",
            "fa": "به‌احتمال زیاد تصمیم عاقلانه‌ای است."
          }
        ]
      }
    },
    {
      "id": "b2l10",
      "title": "Abstract Concepts",
      "titleFa": "مفاهیم انتزاعی",
      "level": "B2",
      "unit": "b2-abstract",
      "vocabulary": [
        {
          "id": "b2l10v1",
          "ru": "понятие",
          "fa": "مفهوم",
          "ipa": "[pɐˈnʲatʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l10v2",
          "ru": "концепция",
          "fa": "کنش/مفهوم‌سازی",
          "ipa": "[kɐnˈtsɛptsɨjə]",
          "category": "nouns"
        },
        {
          "id": "b2l10v3",
          "ru": "сущность",
          "fa": "ماهیت",
          "ipa": "[ˈsuɕnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "b2l10v4",
          "ru": "смысл",
          "fa": "معنا/مغز",
          "ipa": "[smɨsl]",
          "category": "nouns"
        },
        {
          "id": "b2l10v5",
          "ru": "значение",
          "fa": "اهمیت/معنا",
          "ipa": "[znɐˈtɕenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l10v6",
          "ru": "абстрактный",
          "fa": "انتزاعی",
          "ipa": "[əpstrɐkˈtnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l10v7",
          "ru": "конкретный",
          "fa": "عینی/مشخص",
          "ipa": "[kɐnˈkrʲetnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l10v8",
          "ru": "относительный",
          "fa": "نسبی",
          "ipa": "[ɐtnɐsʲɪˈtelʲnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l10v9",
          "ru": "абсолютный",
          "fa": "مطلق",
          "ipa": "[əpsɐˈlʲutnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l10v10",
          "ru": "объективный",
          "fa": "عینی",
          "ipa": "[ɐbʲjɪkˈtʲivnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l10v11",
          "ru": "субъективный",
          "fa": "ذهنی",
          "ipa": "[sʊbʲjɪkˈtʲivnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l10v12",
          "ru": "определять / определить",
          "fa": "تعریف کردن",
          "ipa": "[ɐprʲɪdʲɪˈlʲatʲ / ɐprʲɪdʲɪˈlitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l10v13",
          "ru": "трактовать",
          "fa": "تفسیر کردن",
          "ipa": "[trɐkˈtovətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l10v14",
          "ru": "интерпретировать",
          "fa": "تعبیر کردن",
          "ipa": "[ɪntʲɪrprʲɪˈtʲirəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l10v15",
          "ru": "подразумевать",
          "fa": "مراد داشتن",
          "ipa": "[pədrəzʊmʲɪˈvatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l10v16",
          "ru": "заключаться",
          "fa": "نهفته بودن",
          "ipa": "[zəklʲʊˈtsatsə]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Nominalization",
        "titleFa": "اسم‌سازی",
        "explanation": "افعال و صفت‌ها به اسم تبدیل می‌شوند: решать → решение, красивый → красота, возможный → возможность.",
        "table": [
          {
            "ru": "решение, понимание",
            "fa": "تصمیم، فهم (پسوند -ение)"
          },
          {
            "ru": "возможность, сложность",
            "fa": "امکان، دشواری (پسوند -ость)"
          },
          {
            "ru": "государство, искусство",
            "fa": "دولت، هنر (پسوند -ство)"
          },
          {
            "ru": "реализация, организация",
            "fa": "تحقق، سازمان (پسوند -ция)"
          }
        ],
        "examples": [
          {
            "ru": "Сущность проблемы заключается в непонимании.",
            "fa": "ماهیت مسئله در عدم‌درک نهفته است."
          },
          {
            "ru": "Это понятие имеет несколько значений.",
            "fa": "این مفهوم چندین معنا دارد."
          },
          {
            "ru": "Концепция трактуется по-разному.",
            "fa": "این مفهوم به شکل‌های مختلف تفسیر می‌شود."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Как вы определяете понятие свободы?",
            "fa": "مفهوم آزادی را چگونه تعریف می‌کنید؟"
          },
          {
            "speaker": "Б",
            "ru": "Это довольно абстрактная концепция.",
            "fa": "این مفهوم نسبتاً انتزاعی است."
          },
          {
            "speaker": "А",
            "ru": "Но в чём заключается её сущность?",
            "fa": "اما ماهیت آن در چیست؟"
          },
          {
            "speaker": "Б",
            "ru": "В возможности выбора и самостоятельности.",
            "fa": "در امکان انتخاب و خودمختاری."
          },
          {
            "speaker": "А",
            "ru": "Это объективное или субъективное понятие?",
            "fa": "این مفهوم عینی است یا ذهنی؟"
          },
          {
            "speaker": "Б",
            "ru": "Скорее относительное, зависит от контекста.",
            "fa": "بیشتر نسبی، به زمینه بستگی دارد."
          },
          {
            "speaker": "А",
            "ru": "Интересная интерпретация получается.",
            "fa": "تعبیر جالبی از آن برمی‌آید."
          },
          {
            "speaker": "Б",
            "ru": "Каждый трактует это по-своему.",
            "fa": "هر کس آن را به شیوهٔ خود تفسیر می‌کند."
          }
        ]
      }
    },
    {
      "id": "b2l11",
      "title": "Cause and Effect",
      "titleFa": "علت و معلول",
      "level": "B2",
      "unit": "b2-causality",
      "vocabulary": [
        {
          "id": "b2l11v1",
          "ru": "причина",
          "fa": "علت",
          "ipa": "[prʲɪˈtɕinə]",
          "category": "nouns"
        },
        {
          "id": "b2l11v2",
          "ru": "следствие",
          "fa": "معلول/نتیجه",
          "ipa": "[ˈslʲetstvʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l11v3",
          "ru": "вызывать / вызвать",
          "fa": "بر انگیختن",
          "ipa": "[vɨzɨˈvətʲ / vɨˈzvatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l11v4",
          "ru": "приводить / привести",
          "fa": "منجر شدن",
          "ipa": "[prʲɪvɐˈdʲitʲ / prʲɪvʲɪsˈtʲi]",
          "category": "verbs"
        },
        {
          "id": "b2l11v5",
          "ru": "способствовать",
          "fa": "کمک کردن به",
          "ipa": "[spɐˈsobstvəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l11v6",
          "ru": "препятствовать",
          "fa": "مانع شدن",
          "ipa": "[prʲɪˈpʲætvəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l11v7",
          "ru": "влиять / повлиять",
          "fa": "تأثیر گذاشتن",
          "ipa": "[vlʲɪˈjatʲ / pəvlʲɪˈjatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l11v8",
          "ru": "обусловливать",
          "fa": "مشروط کردن",
          "ipa": "[ɐbʊsˈlovlʲɪvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l11v9",
          "ru": "благодаря",
          "fa": "به‌مدد/به‌لطف",
          "ipa": "[bləɡədɐˈrʲa]",
          "category": "prepositions"
        },
        {
          "id": "b2l11v10",
          "ru": "из-за",
          "fa": "به‌خاطر (منفی)",
          "ipa": "[ɪz-zə]",
          "category": "prepositions"
        },
        {
          "id": "b2l11v11",
          "ru": "вследствие",
          "fa": "در نتیجهٔ",
          "ipa": "[fˈslʲetstvʲɪjɪ]",
          "category": "prepositions"
        },
        {
          "id": "b2l11v12",
          "ru": "в силу",
          "fa": "به‌سببِ",
          "ipa": "[f sʲɪˈlu]",
          "category": "phrases"
        },
        {
          "id": "b2l11v13",
          "ru": "поэтому",
          "fa": "بنابراین",
          "ipa": "[pɐˈɛtamʊ]",
          "category": "adverbs"
        },
        {
          "id": "b2l11v14",
          "ru": "следовательно",
          "fa": "در نتیجه",
          "ipa": "[slʲɪˈdovətʲɪlʲnə]",
          "category": "adverbs"
        },
        {
          "id": "b2l11v15",
          "ru": "фактор",
          "fa": "عامل",
          "ipa": "[ˈfaktər]",
          "category": "nouns"
        },
        {
          "id": "b2l11v16",
          "ru": "влияние",
          "fa": "تأثیر",
          "ipa": "[vlʲɪˈjanʲɪjə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Causal Conjunctions and Prepositions",
        "titleFa": "حروف علّی و حرف‌های اضافه",
        "explanation": "благодаря + داتیف برای علت مثبت؛ из-за + ژنیتيف برای علت منفی؛ вследствие + ژنیتيف رسمی.",
        "table": [
          {
            "ru": "Благодаря помощи мы успели.",
            "fa": "به‌لطف کمک به‌موقع رسیدیم (داتیف)"
          },
          {
            "ru": "Из-за дождя мы остались дома.",
            "fa": "به‌خاطر باران خانه ماندیم (ژنیتيف)"
          },
          {
            "ru": "Вследствие кризиса цены выросли.",
            "fa": "در نتیجهٔ بحران قیمت‌ها بالا رفت"
          },
          {
            "ru": "Он устал, потому что много работал.",
            "fa": "خسته است چون زیاد کار کرده"
          }
        ],
        "examples": [
          {
            "ru": "Это привело к серьёзным последствиям.",
            "fa": "این به پیامدهای جدی منجر شد."
          },
          {
            "ru": "Погода способствует хорошему урожаю.",
            "fa": "هوا به محصول خوب کمک می‌کند (داتیف)."
          },
          {
            "ru": "Причина аварии установлена следствием.",
            "fa": "علت تصادف توسط تحقیات مشخص شده است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "В чём причина снижения наших продаж?",
            "fa": "علت کاهش فروش ما چیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Вследствие кризиса спрос заметно упал.",
            "fa": "در نتیجهٔ بحران تقاضا به‌وضوح افت کرد."
          },
          {
            "speaker": "А",
            "ru": "Это привело к каким последствиям?",
            "fa": "این چه پیامدهایی داشته؟"
          },
          {
            "speaker": "Б",
            "ru": "Пришлось сократить штат сотрудников.",
            "fa": "مجبور شدیم تعداد کارکنان را کم کنیم."
          },
          {
            "speaker": "А",
            "ru": "А что способствовало бы улучшению?",
            "fa": "چه چیزی به بهبود کمک می‌کرد؟"
          },
          {
            "speaker": "Б",
            "ru": "Благодаря рекламе можно привлечь клиентов.",
            "fa": "به‌لطف تبلیغات می‌توان مشتری جلب کرد."
          },
          {
            "speaker": "А",
            "ru": "Значит, нужно инвестировать в маркетинг.",
            "fa": "پس باید در بازاریابی سرمایه‌گذاری کرد."
          },
          {
            "speaker": "Б",
            "ru": "Именно, это повлияет на результаты.",
            "fa": "دقیقاً، این بر نتایج تأثیر خواهد گذاشت."
          }
        ]
      }
    },
    {
      "id": "b2l12",
      "title": "Certainty and Doubt",
      "titleFa": "یقین و تردید",
      "level": "B2",
      "unit": "b2-modality",
      "vocabulary": [
        {
          "id": "b2l12v1",
          "ru": "уверенность",
          "fa": "اطمینان",
          "ipa": "[ʊˈvʲerʲɪnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "b2l12v2",
          "ru": "сомнение",
          "fa": "تردید",
          "ipa": "[sɐmˈnʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l12v3",
          "ru": "несомненно",
          "fa": "بی‌گمان",
          "ipa": "[nʲɪsɐmˈnʲenə]",
          "category": "adverbs"
        },
        {
          "id": "b2l12v4",
          "ru": "безусловно",
          "fa": "بی‌قیدوشروط",
          "ipa": "[bʲɪzʊˈslovənə]",
          "category": "adverbs"
        },
        {
          "id": "b2l12v5",
          "ru": "определённо",
          "fa": "مسلماً",
          "ipa": "[ɐprʲɪdʲɪˈlʲonə]",
          "category": "adverbs"
        },
        {
          "id": "b2l12v6",
          "ru": "наверняка",
          "fa": "حتماً",
          "ipa": "[nəvʲɪrˈnʲakə]",
          "category": "adverbs"
        },
        {
          "id": "b2l12v7",
          "ru": "очевидно",
          "fa": "آشکارا",
          "ipa": "[ɐtɕɪˈvidnə]",
          "category": "adverbs"
        },
        {
          "id": "b2l12v8",
          "ru": "маловероятно",
          "fa": "بعید است",
          "ipa": "[mələvʲɪˈratnə]",
          "category": "adverbs"
        },
        {
          "id": "b2l12v9",
          "ru": "сомнительно",
          "fa": "مشکوک است",
          "ipa": "[sɐmˈnitʲɪlnə]",
          "category": "adverbs"
        },
        {
          "id": "b2l12v10",
          "ru": "спорно",
          "fa": "قابل‌بحث است",
          "ipa": "[ˈspornə]",
          "category": "adverbs"
        },
        {
          "id": "b2l12v11",
          "ru": "не исключено",
          "fa": "بعید نیست",
          "ipa": "[nʲe ɪsklʲʊˈtɕenə]",
          "category": "phrases"
        },
        {
          "id": "b2l12v12",
          "ru": "не факт",
          "fa": "قطعی نیست",
          "ipa": "[nʲe fakt]",
          "category": "phrases"
        },
        {
          "id": "b2l12v13",
          "ru": "убеждённый",
          "fa": "متقاعد/باورمند",
          "ipa": "[ʊbʲɪˈʐdʲonːɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l12v14",
          "ru": "колебаться",
          "fa": "مردد بودن",
          "ipa": "[kəlʲɪˈbatsə]",
          "category": "verbs"
        },
        {
          "id": "b2l12v15",
          "ru": "гарантировать",
          "fa": "تضمین کردن",
          "ipa": "[ɡərəntʲɪˈrovətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l12v16",
          "ru": "доказательство",
          "fa": "دلیل/شاهد",
          "ipa": "[dəkɐˈzatʲɪlʲstvə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Modal Words of Degree",
        "titleFa": "قیدهای وجهی درجه‌بندی",
        "explanation": "کلمات وجهی درجهٔ اطمینان را نشان می‌دهند: несомненно > вероятно > возможно > вряд ли.",
        "table": [
          {
            "ru": "Я уверен, что он придёт.",
            "fa": "مطمئنم که خواهد آمد (۱۰۰٪)"
          },
          {
            "ru": "Вероятно, он опоздает.",
            "fa": "احتمالاً دیر خواهد کرد (حدود ۸۰٪)"
          },
          {
            "ru": "Возможно, она согласится.",
            "fa": "شاید او موافقت کند (حدود ۵۰٪)"
          },
          {
            "ru": "Сомневаюсь, что это правда.",
            "fa": "شک دارم که این راست باشد (تردید)"
          }
        ],
        "examples": [
          {
            "ru": "Несомненно, это лучшее решение.",
            "fa": "بی‌گمان این بهترین تصمیم است."
          },
          {
            "ru": "Не исключено, что они передумают.",
            "fa": "بعید نیست از تصمیمشان برگردند."
          },
          {
            "ru": "Маловероятно, что мы успеем вовремя.",
            "fa": "بعید است به‌موقع برسیم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Ты уверена, что все приглашённые придут?",
            "fa": "مطمئنی همهٔ دعوت‌شدگان می‌آیند؟"
          },
          {
            "speaker": "Б",
            "ru": "Определённо, все подтвердили участие.",
            "fa": "مسلماً، همه شرکت را تأیید کرده‌اند."
          },
          {
            "speaker": "А",
            "ru": "А погода будет хорошей?",
            "fa": "هوا خوب خواهد بود؟"
          },
          {
            "speaker": "Б",
            "ru": "По прогнозу да, но это не факт.",
            "fa": "طبق پیش‌بینی بله، اما قطعی نیست."
          },
          {
            "speaker": "А",
            "ru": "Может, отложить встречу на неделю?",
            "fa": "شاید ملاقات را یک هفته به تعویق بیندازیم؟"
          },
          {
            "speaker": "Б",
            "ru": "Сомнительно, что найдём другую дату.",
            "fa": "مشکوک است تاریخ دیگری پیدا کنیم."
          },
          {
            "speaker": "А",
            "ru": "Тогда рискнём и всё организуем.",
            "fa": "پس ریسک می‌کنیم و همه‌چیز را سامان می‌دهیم."
          },
          {
            "speaker": "Б",
            "ru": "Не исключено, что всё пройдёт отлично.",
            "fa": "بعید نیست همه‌چیز عالی پیش برود."
          }
        ]
      }
    },
    {
      "id": "b2l13",
      "title": "Formal and Informal Style",
      "titleFa": "سبک رسمی و خودمانی",
      "level": "B2",
      "unit": "b2-register",
      "vocabulary": [
        {
          "id": "b2l13v1",
          "ru": "формальный",
          "fa": "رسمی",
          "ipa": "[fɐrˈmalʲnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l13v2",
          "ru": "неформальный",
          "fa": "غیررسمی",
          "ipa": "[nʲɪfɐrˈmalʲnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l13v3",
          "ru": "официальный",
          "fa": "اداری/رسمی",
          "ipa": "[ɐfʲɪtɕɪˈalʲnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l13v4",
          "ru": "разговорный",
          "fa": "محاوره‌ای",
          "ipa": "[rəzɡɐˈvornɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l13v5",
          "ru": "вежливый",
          "fa": "باادب",
          "ipa": "[ˈvʲeʐlʲɪvɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l13v6",
          "ru": "учтивый",
          "fa": "مؤدبانه/جنتلمن‌مآب",
          "ipa": "[ʊtɕˈtʲivɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l13v7",
          "ru": "обращение",
          "fa": "خطاب",
          "ipa": "[ɐbrɐˈʐenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l13v8",
          "ru": "уважаемый",
          "fa": "محترم",
          "ipa": "[ʊvəʐˈajɪmɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l13v9",
          "ru": "глубокоуважаемый",
          "fa": "گرامی‌داشتنی",
          "ipa": "[ɡləpəkəʊvəʐˈajɪmɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l13v10",
          "ru": "благодарить / поблагодарить",
          "fa": "سپاس گفتن",
          "ipa": "[bləɡɐdɐˈrʲitʲ / pəbləɡɐdɐˈrʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l13v11",
          "ru": "извиняться / извиниться",
          "fa": "عذرخواهی کردن",
          "ipa": "[ɪzvʲɪˈnʲatsə / ɪzvʲɪˈnʲitsə]",
          "category": "verbs"
        },
        {
          "id": "b2l13v12",
          "ru": "не откажите",
          "fa": "زحمت نکنید/لطفاً",
          "ipa": "[nʲe ɐtkɐˈʐɨtʲɪ]",
          "category": "phrases"
        },
        {
          "id": "b2l13v13",
          "ru": "будьте добры",
          "fa": "لطفاً لطف کنید",
          "ipa": "[ˈbujtʲɪ ˈdobrɨ]",
          "category": "phrases"
        },
        {
          "id": "b2l13v14",
          "ru": "не могли бы вы",
          "fa": "آیا ممکن است شما",
          "ipa": "[nʲe mɐɡˈlʲi bɨ vɨ]",
          "category": "phrases"
        },
        {
          "id": "b2l13v15",
          "ru": "позвольте",
          "fa": "اجازه بدهید",
          "ipa": "[pəˈzvolʲtʲɪ]",
          "category": "phrases"
        },
        {
          "id": "b2l13v16",
          "ru": "приношу извинения",
          "fa": "عذر می‌خواهم (رسمی)",
          "ipa": "[prʲɪˈnoʂʊ ɪzvʲɪˈnʲenʲɪjə]",
          "category": "phrases"
        }
      ],
      "grammar": {
        "title": "Politeness Forms",
        "titleFa": "اشکال احترام‌آمیز",
        "explanation": "درخواست رسمی با не могли бы вы + مصدر، позвольте + مصدر، و عبارات ثابت اداری.",
        "table": [
          {
            "ru": "Не могли бы вы помочь?",
            "fa": "آیا ممکن است کمک کنید؟ (رسمی)"
          },
          {
            "ru": "Благодарю за внимание.",
            "fa": "از توجه شما سپاسگزارم (رسمی)"
          },
          {
            "ru": "Приношу свои извинения.",
            "fa": "عذرخواهی می‌کنم (اداری)"
          },
          {
            "ru": "Позвольте представиться.",
            "fa": "اجازه بدهید خودم را معرفی کنم"
          }
        ],
        "examples": [
          {
            "ru": "Уважаемый господин Иванов!",
            "fa": "جناب آقای ایوانوف محترم!"
          },
          {
            "ru": "Будьте добры, передайте документы.",
            "fa": "لطفاً اسناد را بفرستید."
          },
          {
            "ru": "Мы рады приветствовать вас.",
            "fa": "از حضور شما خرسندیم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Уважаемые коллеги, позвольте начать.",
            "fa": "همکاران محترم، اجازه بدهید آغاز کنم."
          },
          {
            "speaker": "Б",
            "ru": "Благодарю за приглашение на встречу.",
            "fa": "از دعوت به این نشست سپاسگزارم."
          },
          {
            "speaker": "А",
            "ru": "Не могли бы вы представить доклад?",
            "fa": "ممکن است گزارش را ارائه کنید؟"
          },
          {
            "speaker": "Б",
            "ru": "С удовольствием, вот материалы.",
            "fa": "با کمال میل، اینها مطالب است."
          },
          {
            "speaker": "А",
            "ru": "Благодарю. Есть ли у кого вопросы?",
            "fa": "متشکرم. کسی سؤال دارد؟"
          },
          {
            "speaker": "В",
            "ru": "Позвольте уточнить один важный момент.",
            "fa": "اجازه بدهید یک نکتهٔ مهم را روشن کنم."
          },
          {
            "speaker": "Б",
            "ru": "Пожалуйста, я готова ответить.",
            "fa": "بفرمایید، آمادهٔ پاسخ هستم."
          },
          {
            "speaker": "В",
            "ru": "Не откажите пояснить эту цифру.",
            "fa": "لطفاً این عدد را توضیح دهید."
          }
        ]
      }
    },
    {
      "id": "b2l14",
      "title": "Negotiation",
      "titleFa": "مذاکره",
      "level": "B2",
      "unit": "b2-negotiation",
      "vocabulary": [
        {
          "id": "b2l14v1",
          "ru": "переговоры",
          "fa": "مذاکرات",
          "ipa": "[pʲɪrʲɪɡɐˈvorɨ]",
          "category": "nouns"
        },
        {
          "id": "b2l14v2",
          "ru": "договариваться / договориться",
          "fa": "به توافق رسیدن",
          "ipa": "[dəɡəvɐˈrʲivətsə / dəɡəvɐˈrʲitsə]",
          "category": "verbs"
        },
        {
          "id": "b2l14v3",
          "ru": "уступать / уступить",
          "fa": "تن دادن/امتیاز دادن",
          "ipa": "[ʊstʊˈpatʲ / ʊstʊˈpitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l14v4",
          "ru": "настаивать / настоять",
          "fa": "اصرار کردن",
          "ipa": "[nəstɐˈivətʲ / nəstɐˈjatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l14v5",
          "ru": "возражать / возразить",
          "fa": "اعتراض کردن",
          "ipa": "[vəzrɐˈʐatʲ / vəzrɐˈzitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l14v6",
          "ru": "компромисс",
          "fa": "توافق میانه",
          "ipa": "[kəmprɐˈmʲis]",
          "category": "nouns"
        },
        {
          "id": "b2l14v7",
          "ru": "уступка",
          "fa": "امتیاز/تخفیف جانبی",
          "ipa": "[ʊˈstupkə]",
          "category": "nouns"
        },
        {
          "id": "b2l14v8",
          "ru": "взамен",
          "fa": "در عوض",
          "ipa": "[vzɐˈmʲen]",
          "category": "adverbs"
        },
        {
          "id": "b2l14v9",
          "ru": "взаимовыгодный",
          "fa": "دوطرفه سودمند",
          "ipa": "[vzɐjmvɨˈɡodnɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l14v10",
          "ru": "достигать соглашения",
          "fa": "به توافق رسیدن",
          "ipa": "[dəstɪˈɡatʲ səɡlɐˈʂenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "b2l14v11",
          "ru": "идти на встречу",
          "fa": "نزدیک شدن/پذیرفتن",
          "ipa": "[ɪtˈtʲi nɐ ˈfstrʲetɕʊ]",
          "category": "phrases"
        },
        {
          "id": "b2l14v12",
          "ru": "контракт",
          "fa": "قرارداد",
          "ipa": "[kɐnˈtrakt]",
          "category": "nouns"
        },
        {
          "id": "b2l14v13",
          "ru": "гарантия",
          "fa": "تضمین",
          "ipa": "[ɡɐˈranʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l14v14",
          "ru": "требование",
          "fa": "خواسته/الزام",
          "ipa": "[trʲɪbɐˈvanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l14v15",
          "ru": "позиция",
          "fa": "موضع",
          "ipa": "[pɐˈzʲitsɨjə]",
          "category": "nouns"
        },
        {
          "id": "b2l14v16",
          "ru": "обсуждение",
          "fa": "بحث/گفت‌وگو",
          "ipa": "[əpsʊˈʐdʲenʲɪjə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Conditional Clauses in Negotiation",
        "titleFa": "جملات شرطی در مذاکره",
        "explanation": "برای شرط‌گذاری: при условии (что), только если, в том случае если + جمله.",
        "table": [
          {
            "ru": "При условии скидки мы согласны.",
            "fa": "به شرط تخفیف موافقیم"
          },
          {
            "ru": "Только если вы гарантируете качество.",
            "fa": "تنها اگر کیفیت را تضمین کنید"
          },
          {
            "ru": "В том случае если сроки изменятся.",
            "fa": "در صورتی که مهلت‌ها تغییر کند"
          },
          {
            "ru": "Взамен мы предлагаем долгий контракт.",
            "fa": "در عوض قرارداد بلندمدت پیشنهاد می‌دهیم"
          }
        ],
        "examples": [
          {
            "ru": "Мы готовы пойти на уступки.",
            "fa": "حاضریم امتیاز بدهیم."
          },
          {
            "ru": "Настаиваем на изменении условий.",
            "fa": "بر تغییر شرایط اصرار داریم."
          },
          {
            "ru": "Давайте найдём компромисс.",
            "fa": "بیایید نقطهٔ میانه پیدا کنیم."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Ваша цена для нас слишком высока.",
            "fa": "قیمت شما برای ما خیلی بالاست."
          },
          {
            "speaker": "Б",
            "ru": "Мы можем предложить скидку пять процентов.",
            "fa": "می‌توانیم پنج درصد تخفیف بدهیم."
          },
          {
            "speaker": "А",
            "ru": "Недостаточно, настаиваем на десяти.",
            "fa": "کافی نیست، بر ده درصد اصرار داریم."
          },
          {
            "speaker": "Б",
            "ru": "Только при условии большого заказа.",
            "fa": "تنها به شرط سفارش بزرگ."
          },
          {
            "speaker": "А",
            "ru": "Взамен гарантируем долгосрочный контракт.",
            "fa": "در عوض قرارداد درازمدت تضمین می‌کنیم."
          },
          {
            "speaker": "Б",
            "ru": "Это меняет дело, идём на встречу.",
            "fa": "این حرف را عوض می‌کند، کنار می‌آییم."
          },
          {
            "speaker": "А",
            "ru": "Значит, мы договорились окончательно?",
            "fa": "پس نهایی توافق کردیم؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, это взаимовыгодное решение.",
            "fa": "بله، این تصمیمی دوطرفه سودمند است."
          }
        ]
      }
    },
    {
      "id": "b2l15",
      "title": "Idiomatic Expressions",
      "titleFa": "عبارات اصطلاحی",
      "level": "B2",
      "unit": "b2-idioms",
      "vocabulary": [
        {
          "id": "b2l15v1",
          "ru": "бить баклуши",
          "fa": "بیکار بودن",
          "ipa": "[bʲitʲ bɐkˈluʂɨ]",
          "category": "idioms"
        },
        {
          "id": "b2l15v2",
          "ru": "держать язык за зубами",
          "fa": "زبانش را نگه داشتن",
          "ipa": "[dʲɪrˈʐatʲ jɪˈzɨk zə ˈzubəmʲɪ]",
          "category": "idioms"
        },
        {
          "id": "b2l15v3",
          "ru": "водить за нос",
          "fa": "سر کسی کلاه گذاشتن",
          "ipa": "[vɐˈdʲitʲ zə nos]",
          "category": "idioms"
        },
        {
          "id": "b2l15v4",
          "ru": "вешать лапшу на уши",
          "fa": "چرت و پرت گفتن",
          "ipa": "[ˈvʲeʂətʲ lɐpˈʂu nɐ ˈuʂɨ]",
          "category": "idioms"
        },
        {
          "id": "b2l15v5",
          "ru": "работать спустя рукава",
          "fa": "بی‌دقت کار کردن",
          "ipa": "[rɐˈbotətʲ ˈspustʲə rʊkɐˈva]",
          "category": "idioms"
        },
        {
          "id": "b2l15v6",
          "ru": "сесть в калошу",
          "fa": "آبرو رفتن/خراب کردن",
          "ipa": "[sʲesʲtʲ f kɐˈloʂu]",
          "category": "idioms"
        },
        {
          "id": "b2l15v7",
          "ru": "взять себя в руки",
          "fa": "خود را کنترل کردن",
          "ipa": "[vzʲæˈtʲ sʲɪˈbʲa v ˈrukʲɪ]",
          "category": "idioms"
        },
        {
          "id": "b2l15v8",
          "ru": "не в своей тарелке",
          "fa": "راحت نبودن",
          "ipa": "[nʲe f svɐˈjej təˈrlʲetɕə]",
          "category": "idioms"
        },
        {
          "id": "b2l15v9",
          "ru": "как снег на голову",
          "fa": "مثل صاعقه/ناگهانی",
          "ipa": "[kak snʲek nɐ ˈgoləvu]",
          "category": "idioms"
        },
        {
          "id": "b2l15v10",
          "ru": "льёт как из ведра",
          "fa": "مثل آب ریختن باران",
          "ipa": "[lʲjot kak ɪz vʲɪdˈra]",
          "category": "idioms"
        },
        {
          "id": "b2l15v11",
          "ru": "яблоку негде упасть",
          "fa": "آن‌قدر شلوغ که جا نیست",
          "ipa": "[jabləkʊ nʲɪɡˈdʲe ʊˈpastʲ]",
          "category": "idioms"
        },
        {
          "id": "b2l15v12",
          "ru": "медвежья услуга",
          "fa": "لطفی که ضرر بزند",
          "ipa": "[mʲɪdˈvʲeʐjə ʊˈslugə]",
          "category": "idioms"
        },
        {
          "id": "b2l15v13",
          "ru": "денег куры не клюют",
          "fa": "پول زیاد داشتن",
          "ipa": "[ˈdʲenʲɪk ˈkurɨ nʲe klʲʊˈjut]",
          "category": "idioms"
        },
        {
          "id": "b2l15v14",
          "ru": "золотые руки",
          "fa": "دست‌به‌طلا بودن",
          "ipa": "[zəɫɐˈtɨjə ˈrukʲɪ]",
          "category": "idioms"
        },
        {
          "id": "b2l15v15",
          "ru": "светлая голова",
          "fa": "سر روشن/باهوش",
          "ipa": "[svʲɪtˈlajə ɡəɫɐˈva]",
          "category": "idioms"
        },
        {
          "id": "b2l15v16",
          "ru": "душа компании",
          "fa": "روح جمع",
          "ipa": "[dʊˈʂa kɐmˈpanʲɪjɪ]",
          "category": "idioms"
        }
      ],
      "grammar": {
        "title": "Fixed Idiomatic Structure",
        "titleFa": "ساختار ثابت اصطلاحی",
        "explanation": "اصطلاحات معمولاً ثابت‌اند و کلماتشان عوض نمی‌شود؛ فقط زمان و شخص فعل تغییر می‌کند.",
        "table": [
          {
            "ru": "Он бьёт баклуши весь день.",
            "fa": "تمام روز بیکار نشسته است"
          },
          {
            "ru": "Держи язык за зубами!",
            "fa": "زبانت را نگه دار!"
          },
          {
            "ru": "У него золотые руки.",
            "fa": "دستانش طلا است (مهار دارد)"
          },
          {
            "ru": "Дождь льёт как из ведра.",
            "fa": "باران سیل‌آسا می‌بارد"
          }
        ],
        "examples": [
          {
            "ru": "Не вешай мне лапшу на уши!",
            "fa": "برای من چرت نگو!"
          },
          {
            "ru": "Он сел в калошу на собрании.",
            "fa": "در جلسه آبرویش رفت."
          },
          {
            "ru": "В зале было яблоку негде упасть.",
            "fa": "آن‌قدر شلوغ بود که جا نبود."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Коля опять бьёт баклуши на работе.",
            "fa": "کولیا دوباره سر کار بیکار نشسته."
          },
          {
            "speaker": "Б",
            "ru": "Он всегда работает спустя рукава.",
            "fa": "او همیشه بی‌دقت کار می‌کند."
          },
          {
            "speaker": "А",
            "ru": "Начальник критиковал, он сел в калошу.",
            "fa": "رئیس انتقاد کرد، آبرویش رفت."
          },
          {
            "speaker": "Б",
            "ru": "Ему надо взять себя в руки.",
            "fa": "باید خودش را جمع کند."
          },
          {
            "speaker": "А",
            "ru": "Согласна, у него светлая голова.",
            "fa": "موافقم، سرش روشن است."
          },
          {
            "speaker": "Б",
            "ru": "И золотые руки, если захочет.",
            "fa": "و دست‌به‌طلا است اگر بخواهد."
          },
          {
            "speaker": "А",
            "ru": "Жаль, что он водит всех за нос.",
            "fa": "حیف که سر همه کلاه می‌گذارد."
          },
          {
            "speaker": "Б",
            "ru": "Да, медвежью услугу себе оказывает.",
            "fa": "بله، به خودش لطف بد می‌کند."
          }
        ]
      }
    },
    {
      "id": "b2l16",
      "title": "Critical Thinking",
      "titleFa": "تفکر انتقادی",
      "level": "B2",
      "unit": "b2-critical",
      "vocabulary": [
        {
          "id": "b2l16v1",
          "ru": "критическое мышление",
          "fa": "تفکر انتقادی",
          "ipa": "[krʲɪˈtʲitɕɪskəjə mɨʂˈlʲenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "b2l16v2",
          "ru": "анализировать",
          "fa": "تحلیل کردن",
          "ipa": "[ənəlʲɪˈzʲirəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l16v3",
          "ru": "оценивать / оценить",
          "fa": "ارزشیابی کردن",
          "ipa": "[ɐtsɛˈnʲivətʲ / ɐtsɛˈnʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l16v4",
          "ru": "подвергать сомнению",
          "fa": "زیر سؤال بردن",
          "ipa": "[pədvʲɪrˈgatʲ sɐmˈnʲenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "b2l16v5",
          "ru": "достоверность",
          "fa": "صحت/اعتبار",
          "ipa": "[dəstɐˈvʲernəstʲ]",
          "category": "nouns"
        },
        {
          "id": "b2l16v6",
          "ru": "объективность",
          "fa": "عینیت",
          "ipa": "[ɐbʲjɪkˈtʲivnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "b2l16v7",
          "ru": "предвзятость",
          "fa": "پیش‌داوری",
          "ipa": "[prʲɪdvzʲˈjatəstʲ]",
          "category": "nouns"
        },
        {
          "id": "b2l16v8",
          "ru": "заблуждение",
          "fa": "سهم/خطای شناختی",
          "ipa": "[zəbɫʊˈʐdʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "b2l16v9",
          "ru": "логика",
          "fa": "منطق",
          "ipa": "[ˈloɡʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "b2l16v10",
          "ru": "аргумент",
          "fa": "استدلال",
          "ipa": "[ərɡʊˈment]",
          "category": "nouns"
        },
        {
          "id": "b2l16v11",
          "ru": "опровергать / опровергнуть",
          "fa": "رد کردن",
          "ipa": "[ɐprəvʲɪrˈɡatʲ / ɐprəˈvʲerɡnʊtʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l16v12",
          "ru": "обоснованный",
          "fa": "مستدل",
          "ipa": "[ɐpəsnɐˈvanːɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l16v13",
          "ru": "необоснованный",
          "fa": "بی‌اساس",
          "ipa": "[nʲɪɐpəsnɐˈvanːɨj]",
          "category": "adjectives"
        },
        {
          "id": "b2l16v14",
          "ru": "рассуждать",
          "fa": "استدلال کردن",
          "ipa": "[rəsʊˈʐdatʲ]",
          "category": "verbs"
        },
        {
          "id": "b2l16v15",
          "ru": "тезис",
          "fa": "اصول/ادعا",
          "ipa": "[ˈtʲezʲɪs]",
          "category": "nouns"
        },
        {
          "id": "b2l16v16",
          "ru": "вывод",
          "fa": "نتیجه‌گیری",
          "ipa": "[vɨˈfot]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Argumentation Structure",
        "titleFa": "ساختار استدلال",
        "explanation": "الگوی استدلال: тезис → аргументы (во-первых, во-вторых) → контраргумент → вывод (следовательно).",
        "table": [
          {
            "ru": "Утверждается, что X верно.",
            "fa": "ادعا می‌شود X درست است (تجزه)"
          },
          {
            "ru": "Во-первых A, во-вторых B.",
            "fa": "اولاً A، ثانیاً B (استدلال‌ها)"
          },
          {
            "ru": "С другой стороны, Y.",
            "fa": "از سوی دیگر Y (استدلال مخالف)"
          },
          {
            "ru": "Следовательно, Z.",
            "fa": "بنابراین Z (نتیجه‌گیری)"
          }
        ],
        "examples": [
          {
            "ru": "Этот аргумент не обоснован фактами.",
            "fa": "این استدلال با واقعیت‌ها مستدل نیست."
          },
          {
            "ru": "Надо проверить достоверность источника.",
            "fa": "باید اعتبار منبع بررسی شود."
          },
          {
            "ru": "Теория была опровергнута экспериментом.",
            "fa": "نظریه با آزمایش رد شد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Утверждается, что технологии вредят обществу.",
            "fa": "ادعا می‌شود فناوری به جامعه زیان می‌زند."
          },
          {
            "speaker": "Б",
            "ru": "Этот аргумент кажется необоснованным.",
            "fa": "این استدلال بی‌اساس به‌نظر می‌رسد."
          },
          {
            "speaker": "А",
            "ru": "Во-первых, люди теряют навыки общения.",
            "fa": "اولاً، مردم مهارت گفت‌وگو را از دست می‌دهند."
          },
          {
            "speaker": "Б",
            "ru": "С другой стороны, связь стала доступнее.",
            "fa": "از سوی دیگر، ارتباط در دسترس‌تر شده."
          },
          {
            "speaker": "А",
            "ru": "Но это часто поверхностное общение.",
            "fa": "اما این اغلب ارتباط سطحی است."
          },
          {
            "speaker": "Б",
            "ru": "Нужны доказательства, где исследования?",
            "fa": "شاهد لازم است، تحقیقات کجا هستند؟"
          },
          {
            "speaker": "А",
            "ru": "Множество статей это подтверждают.",
            "fa": "مقالات زیادی آن را تأیید می‌کنند."
          },
          {
            "speaker": "Б",
            "ru": "Следует проверить их достоверность.",
            "fa": "باید صحتشان بررسی شود."
          }
        ]
      }
    },
    {
      "id": "c1l9",
      "title": "Literary Analysis",
      "titleFa": "تحلیل ادبی",
      "level": "C1",
      "unit": "c1-literary",
      "vocabulary": [
        {
          "id": "c1l9v1",
          "ru": "литературоведение",
          "fa": "ادبیات‌پژوهی",
          "ipa": "[lʲɪtʲərətʊrɐˈvʲedʲɪnʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l9v2",
          "ru": "произведение",
          "fa": "اثر/آفریده",
          "ipa": "[prəɪzˈvʲedʲɪnʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l9v3",
          "ru": "жанр",
          "fa": "گونه/ژانر",
          "ipa": "[ʐanr]",
          "category": "nouns"
        },
        {
          "id": "c1l9v4",
          "ru": "стиль",
          "fa": "سبک",
          "ipa": "[stʲilʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l9v5",
          "ru": "повествование",
          "fa": "روایت",
          "ipa": "[pəvʲɪstvɐˈvanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l9v6",
          "ru": "сюжет",
          "fa": "پیرنگ/داستان",
          "ipa": "[sʊˈʐet]",
          "category": "nouns"
        },
        {
          "id": "c1l9v7",
          "ru": "композиция",
          "fa": "ترکیب‌بندی",
          "ipa": "[kəmpɐˈzʲitsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l9v8",
          "ru": "персонаж",
          "fa": "شخصیت",
          "ipa": "[pʲɪrsɐˈnaʂ]",
          "category": "nouns"
        },
        {
          "id": "c1l9v9",
          "ru": "образ",
          "fa": "تصویر/نقش",
          "ipa": "[ˈobras]",
          "category": "nouns"
        },
        {
          "id": "c1l9v10",
          "ru": "символ",
          "fa": "نماد",
          "ipa": "[sʲɪmˈvol]",
          "category": "nouns"
        },
        {
          "id": "c1l9v11",
          "ru": "метафора",
          "fa": "استعاره",
          "ipa": "[mʲɪtɐˈforə]",
          "category": "nouns"
        },
        {
          "id": "c1l9v12",
          "ru": "аллегория",
          "fa": "تمثیل",
          "ipa": "[əlʲɪˈɡorʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l9v13",
          "ru": "ирония",
          "fa": "کنایه/طعنه",
          "ipa": "[ɪˈronʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l9v14",
          "ru": "подтекст",
          "fa": "پیرامعنا",
          "ipa": "[pɐtˈtʲekst]",
          "category": "nouns"
        },
        {
          "id": "c1l9v15",
          "ru": "авторский замысел",
          "fa": "قصد نویسنده",
          "ipa": "[ˈaftərsʲkʲɪj zɐˈmɨsɪl]",
          "category": "phrases"
        },
        {
          "id": "c1l9v16",
          "ru": "художественный приём",
          "fa": "شیوهٔ هنری",
          "ipa": "[xʊdɐˈʐɨstvʲɪnɨj prʲɪˈjɵm]",
          "category": "phrases"
        }
      ],
      "grammar": {
        "title": "Passive Participles in Literary Text",
        "titleFa": "صفت‌های مفعولی در متن ادبی",
        "explanation": "صفت مفعولی گذشته نقش وصفی دارد: написанный, созданный؛ شکل کوتاه در نقش خبر: текст написан.",
        "table": [
          {
            "ru": "Роман был написан в XIX веке.",
            "fa": "رمان در قرن نوزدهم نوشته شد (быть + مفعولی)"
          },
          {
            "ru": "Образ создаётся метафорами.",
            "fa": "تصویر با استعاره‌ها آفریده می‌شود (حال)"
          },
          {
            "ru": "Герой изображён трагично.",
            "fa": "قهرمان به‌شکل تراژیک به‌تصویر کشیده شده"
          },
          {
            "ru": "Текст будет проанализирован позже.",
            "fa": "متن بعداً تحلیل خواهد شد (آینده)"
          }
        ],
        "examples": [
          {
            "ru": "В произведении использованы разные приёмы.",
            "fa": "در اثر شیوه‌های مختلفی به کار رفته است."
          },
          {
            "ru": "Символика романа глубоко продумана.",
            "fa": "نمادپردازی رمان عمیقاندیشیده شده است."
          },
          {
            "ru": "Композиция построена на контрасте.",
            "fa": "ترکیب‌بندی بر پایهٔ تضاد بنا شده است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Какие художественные приёмы использует автор?",
            "fa": "نویسنده از چه شیوه‌های هنری استفاده می‌کند؟"
          },
          {
            "speaker": "Б",
            "ru": "Прежде всего, метафорический язык.",
            "fa": "پیش از همه، زبان استعاری."
          },
          {
            "speaker": "А",
            "ru": "Приведите пример из самого текста.",
            "fa": "مثالی از خود متن بیاورید."
          },
          {
            "speaker": "Б",
            "ru": "Образ зимы символизирует здесь смерть.",
            "fa": "تصویر زمستان اینجا نماد مرگ است."
          },
          {
            "speaker": "А",
            "ru": "Верно. А композиция как построена?",
            "fa": "درست. ترکیب‌بندی چگونه بنا شده؟"
          },
          {
            "speaker": "Б",
            "ru": "Кольцевая: начало и конец перекликаются.",
            "fa": "حلقوی: آغاز و پایان با هم هم‌صدا می‌شوند."
          },
          {
            "speaker": "А",
            "ru": "Отлично, это усиливает символику.",
            "fa": "عالی، این نمادپردازی را تقویت می‌کند."
          },
          {
            "speaker": "Б",
            "ru": "Да, замысел автора становится яснее.",
            "fa": "بله، قصد نویسنده روشن‌تر می‌شود."
          }
        ]
      }
    },
    {
      "id": "c1l10",
      "title": "Scientific Discourse",
      "titleFa": "گفتمان علمی",
      "level": "C1",
      "unit": "c1-science",
      "vocabulary": [
        {
          "id": "c1l10v1",
          "ru": "исследование",
          "fa": "پژوهش",
          "ipa": "[ɪsˈslʲedəvənʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l10v2",
          "ru": "гипотеза",
          "fa": "فرضیه",
          "ipa": "[ɡʲɪˈpotʲɪzə]",
          "category": "nouns"
        },
        {
          "id": "c1l10v3",
          "ru": "эксперимент",
          "fa": "آزمایش",
          "ipa": "[ɛkspʲɪrʲɪˈment]",
          "category": "nouns"
        },
        {
          "id": "c1l10v4",
          "ru": "методология",
          "fa": "روش‌شناسی",
          "ipa": "[mʲɪtədɐˈloɡʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l10v5",
          "ru": "выборка",
          "fa": "نمونهٔ آماری",
          "ipa": "[ˈvɨbərkə]",
          "category": "nouns"
        },
        {
          "id": "c1l10v6",
          "ru": "данные",
          "fa": "داده‌ها",
          "ipa": "[ˈdanːɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l10v7",
          "ru": "закономерность",
          "fa": "نظم/قانونمندی",
          "ipa": "[zəkənɐˈmʲernəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l10v8",
          "ru": "корреляция",
          "fa": "همبستگی",
          "ipa": "[kərʲɪˈlʲatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l10v9",
          "ru": "причинно-следственная связь",
          "fa": "ربط علّی-معلولی",
          "ipa": "[prʲɪˈtɕinnə slʲɪdˈstvʲenəjə ˈsvʲazʲ]",
          "category": "phrases"
        },
        {
          "id": "c1l10v10",
          "ru": "воспроизводимость",
          "fa": "قابل‌تکرار بودن",
          "ipa": "[vəsprəɪzvɐˈdʲiməstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l10v11",
          "ru": "статистическая значимость",
          "fa": "اعتبار آماری",
          "ipa": "[stətʲɪsˈtʲitɕɪskəjə znɐˈtɕiməstʲ]",
          "category": "phrases"
        },
        {
          "id": "c1l10v12",
          "ru": "контрольная группа",
          "fa": "گروه شاهد",
          "ipa": "[kənˈtrolʲnəjə ˈgrupə]",
          "category": "phrases"
        },
        {
          "id": "c1l10v13",
          "ru": "переменная",
          "fa": "متغیر",
          "ipa": "[pʲɪrʲɪˈmʲenːəjə]",
          "category": "nouns"
        },
        {
          "id": "c1l10v14",
          "ru": "обобщать / обобщить",
          "fa": "تعمیم دادن",
          "ipa": "[ɐbɐbˈɕːivətʲ / ɐbɐbˈɕitʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l10v15",
          "ru": "подтверждать / подтвердить",
          "fa": "تأیید کردن",
          "ipa": "[pədvʲɪrˈʐdatʲ / pədvʲɪrˈdʲitʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l10v16",
          "ru": "выводить / вывести",
          "fa": "استخراج/نتیجه گرفتن",
          "ipa": "[vɨvɐˈdʲitʲ / vʲɪvʲɪsˈtʲi]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Scientific Nominal Style",
        "titleFa": "سبک اسمی علمی",
        "explanation": "در متون علمی فعل‌ها به اسم تبدیل و با حروف اضافهٔ رسمی به کار می‌روند: на основе, в ходе, при помощи.",
        "table": [
          {
            "ru": "На основе проведённого исследования...",
            "fa": "بر پایهٔ پژوهش انجام‌شده... (رسمی)"
          },
          {
            "ru": "В ходе эксперимента было выявлено...",
            "fa": "در جریان آزمایش مشخص شد..."
          },
          {
            "ru": "При помощи статистического анализа...",
            "fa": "با کمک تحلیل آماری..."
          },
          {
            "ru": "Следует отметить, что данные подтверждают...",
            "fa": "باید یادآور شد که داده‌ها تأیید می‌کنند..."
          }
        ],
        "examples": [
          {
            "ru": "Методология основана на количественном анализе.",
            "fa": "روش‌شناسی بر تحلیل کمّی استوار است."
          },
          {
            "ru": "Выборка должна быть репрезентативной.",
            "fa": "نمونه باید نمایندهٔ جامعه باشد."
          },
          {
            "ru": "Результаты обладают статистической значимостью.",
            "fa": "نتایج دارای اعتبار آماری هستند."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Гипотеза исследования состоит в следующем.",
            "fa": "فرضیهٔ پژوهش چنین است."
          },
          {
            "speaker": "Б",
            "ru": "На какой выборке проводился эксперимент?",
            "fa": "آزمایش روی چه نمونه‌ای انجام شد؟"
          },
          {
            "speaker": "А",
            "ru": "Случайная выборка из тысячи респондентов.",
            "fa": "نمونهٔ تصادفی از هزار پاسخ‌دهنده."
          },
          {
            "speaker": "Б",
            "ru": "Имеется ли контрольная группа?",
            "fa": "آیا گروه شاهد وجود دارد؟"
          },
          {
            "speaker": "А",
            "ru": "Безусловно, результаты воспроизводимы.",
            "fa": "بی‌گمان، نتایج قابل‌تکرارند."
          },
          {
            "speaker": "Б",
            "ru": "Какова статистическая значимость?",
            "fa": "اعتبار آماری چقدر است؟"
          },
          {
            "speaker": "А",
            "ru": "Значение p меньше нуля целых пяти.",
            "fa": "مقدار p کمتر از ۰.۵ صفر است."
          },
          {
            "speaker": "Б",
            "ru": "Данные подтверждают вашу гипотезу.",
            "fa": "داده‌ها فرضیهٔ شما را تأیید می‌کنند."
          }
        ]
      }
    },
    {
      "id": "c1l11",
      "title": "Philosophical Argumentation",
      "titleFa": "استدلال فلسفی",
      "level": "C1",
      "unit": "c1-philosophy",
      "vocabulary": [
        {
          "id": "c1l11v1",
          "ru": "философия",
          "fa": "فلسفه",
          "ipa": "[fʲɪləˈsofʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v2",
          "ru": "мировоззрение",
          "fa": "جهان‌بینی",
          "ipa": "[mʲɪrəvɐˈzrʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v3",
          "ru": "бытие",
          "fa": "هستی",
          "ipa": "[bɨˈtʲijə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v4",
          "ru": "сознание",
          "fa": "آگاهی/ضمیر",
          "ipa": "[səznɐˈnʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v5",
          "ru": "познание",
          "fa": "شناخت",
          "ipa": "[pəznɐˈnʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v6",
          "ru": "истина",
          "fa": "راست/حقیقت",
          "ipa": "[ˈistʲɪnə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v7",
          "ru": "заблуждение",
          "fa": "خطا/سهم",
          "ipa": "[zəbɫʊˈʐdʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v8",
          "ru": "диалектика",
          "fa": "جدل/دیالکتیک",
          "ipa": "[dʲɪəˈlʲektʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v9",
          "ru": "противоречие",
          "fa": "تعارض",
          "ipa": "[prətʲɪvɐˈrʲetɕɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v10",
          "ru": "синтез",
          "fa": "ترکیب/سنتز",
          "ipa": "[sʲɪnˈtez]",
          "category": "nouns"
        },
        {
          "id": "c1l11v11",
          "ru": "детерминизм",
          "fa": "جبرگرایی",
          "ipa": "[dʲɪtʲɪrmʲɪˈnʲizm]",
          "category": "nouns"
        },
        {
          "id": "c1l11v12",
          "ru": "свобода воли",
          "fa": "آزادی اراده",
          "ipa": "[svɐˈbodə ˈvolʲɪ]",
          "category": "phrases"
        },
        {
          "id": "c1l11v13",
          "ru": "нравственность",
          "fa": "اخلاقیات",
          "ipa": "[ˈnravstvʲɪnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l11v14",
          "ru": "этика",
          "fa": "اخلاق‌شناسی",
          "ipa": "[ˈetʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c1l11v15",
          "ru": "трансцендентный",
          "fa": "متعالی/فرا‌تجربی",
          "ipa": "[trənsˈtsendʲɪntnɨj]",
          "category": "adjectives"
        },
        {
          "id": "c1l11v16",
          "ru": "сущее",
          "fa": "هستی/موجود",
          "ipa": "[ˈsuɕːəjə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Abstract Noun Chains",
        "titleFa": "زنجیرهٔ اسم‌های انتزاعی",
        "explanation": "در زبان فلسفی ژنیتیف‌های پیاپی رایج است: проблема познания истины, диалектика противоречий.",
        "table": [
          {
            "ru": "Проблема познания истины.",
            "fa": "مسئلهٔ شناخت حقیقت (ژنیتیف + ژنیتیف)"
          },
          {
            "ru": "Диалектическое противоречие.",
            "fa": "تعارض دیالکتیکی (صفت + اسم)"
          },
          {
            "ru": "Свобода воли человека.",
            "fa": "آزادی ارادهٔ انسان"
          },
          {
            "ru": "Сознание определяет бытие.",
            "fa": "آگاهی هستی را معین می‌کند (جملهٔ فلسفی)"
          }
        ],
        "examples": [
          {
            "ru": "Философия изучает фундаментальные вопросы.",
            "fa": "فلسفه پرسش‌های بنیادین را بررسی می‌کند."
          },
          {
            "ru": "Диалектика рассматривает развитие через противоречия.",
            "fa": "دیالکتیک رشد را از راه تضادها بررسی می‌کند."
          },
          {
            "ru": "Нравственность основывается на свободе выбора.",
            "fa": "اخلاق بر آزادی انتخاب استوار است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Существует ли объективная истина?",
            "fa": "آیا حقیقت عینی وجود دارد؟"
          },
          {
            "speaker": "Б",
            "ru": "С точки зрения диалектики — да.",
            "fa": "از دیدگاه دیالکتیک، بله."
          },
          {
            "speaker": "А",
            "ru": "Но познание всегда остаётся субъективным.",
            "fa": "اما شناخت همیشه ذهنی باقی می‌ماند."
          },
          {
            "speaker": "Б",
            "ru": "Это противоречие разрешается практикой.",
            "fa": "این تعارض با عمل حل می‌شود."
          },
          {
            "speaker": "А",
            "ru": "А как быть со свободой воли?",
            "fa": "با آزادی اراده چه باید کرد؟"
          },
          {
            "speaker": "Б",
            "ru": "Свобода — это осознанная необходимость.",
            "fa": "آزادی، ضرورت آگاهانه‌شده است."
          },
          {
            "speaker": "А",
            "ru": "Значит, детерминизм оказывается верен?",
            "fa": "پس جبرگرایی درست از آب درمی‌آید؟"
          },
          {
            "speaker": "Б",
            "ru": "В определённом смысле — безусловно.",
            "fa": "به معینی از معنا، بی‌گمان."
          }
        ]
      }
    },
    {
      "id": "c1l12",
      "title": "Political Discourse",
      "titleFa": "گفتمان سیاسی",
      "level": "C1",
      "unit": "c1-politics",
      "vocabulary": [
        {
          "id": "c1l12v1",
          "ru": "государство",
          "fa": "دولت/کشور",
          "ipa": "[ɡəsʊˈdarstvə]",
          "category": "nouns"
        },
        {
          "id": "c1l12v2",
          "ru": "власть",
          "fa": "قدرت/حاکمیت",
          "ipa": "[vlasʲtʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l12v3",
          "ru": "демократия",
          "fa": "دموکراسی",
          "ipa": "[dʲɪməkrɐˈtʲijə]",
          "category": "nouns"
        },
        {
          "id": "c1l12v4",
          "ru": "авторитаризм",
          "fa": "اقتدارگرایی",
          "ipa": "[ɐvtərʲɪtɐˈrʲizm]",
          "category": "nouns"
        },
        {
          "id": "c1l12v5",
          "ru": "легитимность",
          "fa": "مشروعیت",
          "ipa": "[lʲɪɡʲɪˈtʲimnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l12v6",
          "ru": "суверенитет",
          "fa": "حاکمیت ملی",
          "ipa": "[sʊvʲɪrʲɪnʲɪˈtʲet]",
          "category": "nouns"
        },
        {
          "id": "c1l12v7",
          "ru": "гражданское общество",
          "fa": "جامعهٔ مدنی",
          "ipa": "[ɡrɐˈʐdanskojə ɐpˈsʲitstvə]",
          "category": "phrases"
        },
        {
          "id": "c1l12v8",
          "ru": "правовое государство",
          "fa": "حکومت قانون",
          "ipa": "[prɐˈvovəjə ɡəsʊˈdarstvə]",
          "category": "phrases"
        },
        {
          "id": "c1l12v9",
          "ru": "разделение властей",
          "fa": "تفکیک قوا",
          "ipa": "[rəzʊdʲɪˈlʲenʲɪjə ˈflasʲtʲeɪ]",
          "category": "phrases"
        },
        {
          "id": "c1l12v10",
          "ru": "оппозиция",
          "fa": "مخالفان/اپوزیسیون",
          "ipa": "[ɐpəˈzʲitsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l12v11",
          "ru": "коррупция",
          "fa": "فساد",
          "ipa": "[kərʊˈptsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l12v12",
          "ru": "реформа",
          "fa": "اصلاح",
          "ipa": "[rʲɪˈforma]",
          "category": "nouns"
        },
        {
          "id": "c1l12v13",
          "ru": "политический курс",
          "fa": "خط‌مشی سیاسی",
          "ipa": "[pəlʲɪˈtʲitɕɪskʲɪj kurs]",
          "category": "phrases"
        },
        {
          "id": "c1l12v14",
          "ru": "электорат",
          "fa": "بدنهٔ رأی‌دهنده",
          "ipa": "[ɛlʲɪktɐˈrat]",
          "category": "nouns"
        },
        {
          "id": "c1l12v15",
          "ru": "референдум",
          "fa": "همه‌پرسی",
          "ipa": "[rʲɪfʲɪˈrʲendəm]",
          "category": "nouns"
        },
        {
          "id": "c1l12v16",
          "ru": "осуществлять",
          "fa": "به اجرا گذاشتن",
          "ipa": "[ɐsʊɕːɪsˈtlʲætvəvətʲ]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Formal Political Collocations",
        "titleFa": "هم‌آیندهای رسمی سیاسی",
        "explanation": "افعال رسمی با اسم‌های انتزاعی می‌آیند: осуществлять реформу, проводить политику, обеспечить права.",
        "table": [
          {
            "ru": "Правительство осуществляет реформы.",
            "fa": "دولت اصلاحات را اجرا می‌کند"
          },
          {
            "ru": "Государство проводит внешнюю политику.",
            "fa": "دولت سیاست خارجی را پیش می‌برد"
          },
          {
            "ru": "Партия реализует свою программу.",
            "fa": "حزب برنامهٔ خود را عملی می‌کند"
          },
          {
            "ru": "Закон обеспечивает права граждан.",
            "fa": "قانون حقوق شهروندان را تضمین می‌کند"
          }
        ],
        "examples": [
          {
            "ru": "Легитимность основана на доверии граждан.",
            "fa": "مشروعیت بر اعتماد شهروندان استوار است."
          },
          {
            "ru": "Разделение властей — основа демократии.",
            "fa": "تفکیک قوا پایهٔ دموکراسی است."
          },
          {
            "ru": "Оппозиция критикует политический курс.",
            "fa": "اپوزیسیون خط‌مشی سیاسی را نقد می‌کند."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Необходимо провести политические реформы.",
            "fa": "باید اصلاحات سیاسی انجام شود."
          },
          {
            "speaker": "Б",
            "ru": "Это может подорвать стабильность.",
            "fa": "این می‌تواند ثبات را سست کند."
          },
          {
            "speaker": "А",
            "ru": "Зато укрепит легитимность власти.",
            "fa": "در عوض مشروعیت قدرت را استوار می‌کند."
          },
          {
            "speaker": "Б",
            "ru": "Как обеспечить плавный переход?",
            "fa": "گذار نرم را چگونه تضمین کنیم؟"
          },
          {
            "speaker": "А",
            "ru": "Через диалог с гражданским обществом.",
            "fa": "از راه گفت‌وگو با جامعهٔ مدنی."
          },
          {
            "speaker": "Б",
            "ru": "А если оппозиция этим воспользуется?",
            "fa": "اگر مخالفان از این سوءاستفاده کنند؟"
          },
          {
            "speaker": "А",
            "ru": "Демократия предполагает наличие оппозиции.",
            "fa": "دموکراسی وجود مخالفان را پیش‌فرض دارد."
          },
          {
            "speaker": "Б",
            "ru": "Вопрос в методах и в сроках.",
            "fa": "مسئله در روش‌ها و زمان‌بندی است."
          }
        ]
      }
    },
    {
      "id": "c1l13",
      "title": "Economic Analysis",
      "titleFa": "تحلیل اقتصادی",
      "level": "C1",
      "unit": "c1-economics",
      "vocabulary": [
        {
          "id": "c1l13v1",
          "ru": "рынок",
          "fa": "بازار",
          "ipa": "[ˈrɨnək]",
          "category": "nouns"
        },
        {
          "id": "c1l13v2",
          "ru": "спрос",
          "fa": "تقاضا",
          "ipa": "[spros]",
          "category": "nouns"
        },
        {
          "id": "c1l13v3",
          "ru": "предложение",
          "fa": "عرضه",
          "ipa": "[prʲɪdlɐˈʐenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l13v4",
          "ru": "инфляция",
          "fa": "تورم",
          "ipa": "[ɪnflʲˈatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l13v5",
          "ru": "рецессия",
          "fa": "رکود",
          "ipa": "[rʲɪˈtsɛsʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l13v6",
          "ru": "стагнация",
          "fa": "ایستا/رکود ماندگار",
          "ipa": "[stɐɡˈnatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l13v7",
          "ru": "девальвация",
          "fa": "ارزش‌کاهش پول",
          "ipa": "[dʲɪvəlʲvɐˈtsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l13v8",
          "ru": "монетарная политика",
          "fa": "سیاست پولی",
          "ipa": "[mənʲɪˈtarnəjə pəlʲɪˈtʲikə]",
          "category": "phrases"
        },
        {
          "id": "c1l13v9",
          "ru": "фискальная политика",
          "fa": "سیاست مالی",
          "ipa": "[fʲɪsˈkalʲnəjə pəlʲɪˈtʲikə]",
          "category": "phrases"
        },
        {
          "id": "c1l13v10",
          "ru": "валовой внутренний продукт",
          "fa": "تولید ناخالص داخلی",
          "ipa": "[vɐˈlovəj vˈnutrʲɪnɨj prɐˈdukt]",
          "category": "phrases"
        },
        {
          "id": "c1l13v11",
          "ru": "платёжный баланс",
          "fa": "تراز پرداخت",
          "ipa": "[plʊˈtʲoʐnɨj bɐˈlans]",
          "category": "phrases"
        },
        {
          "id": "c1l13v12",
          "ru": "внешний долг",
          "fa": "بدهی خارجی",
          "ipa": "[ˈvnʲeʂnʲɪj dolk]",
          "category": "phrases"
        },
        {
          "id": "c1l13v13",
          "ru": "бюджетный дефицит",
          "fa": "کسری بودجه",
          "ipa": "[bʊdˈʐʐɪtnɨj dʲɪfʲɪˈtsɨt]",
          "category": "phrases"
        },
        {
          "id": "c1l13v14",
          "ru": "либерализация",
          "fa": "آزادسازی",
          "ipa": "[lʲɪbʲɪrəlʲɪˈzatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l13v15",
          "ru": "стимулировать",
          "fa": "تحریک/مشوق دادن",
          "ipa": "[stʲɪmʊˈlʲirəvətʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l13v16",
          "ru": "сдерживать",
          "fa": "مهار کردن",
          "ipa": "[sˈdʲerʐɪvətʲ]",
          "category": "verbs"
        }
      ],
      "grammar": {
        "title": "Economic Collocations",
        "titleFa": "هم‌آیندهای اقتصادی",
        "explanation": "صفت‌های تخصصی با اسم‌های اقتصادی ثابت‌اند: валовой продукт, платёжный баланс; افعال: расти/падать/снизить.",
        "table": [
          {
            "ru": "ВВП вырос на два процента.",
            "fa": "تولید ناخالص داخلی دو درصد رشد کرد"
          },
          {
            "ru": "Инфляция снизилась до трёх процентов.",
            "fa": "تورم به سه درصد کاهش یافت"
          },
          {
            "ru": "Центробанк проводит жёсткую политику.",
            "fa": "بانک مرکزی سیاست سختگیرانه اجرا می‌کند"
          },
          {
            "ru": "Рецессия вызвана падением спроса.",
            "fa": "رکود ناشی از افت تقاضا است"
          }
        ],
        "examples": [
          {
            "ru": "Монетарная политика направлена на сдерживание инфляции.",
            "fa": "سیاست پولی بر مهار تورم متمرکز است."
          },
          {
            "ru": "Правительство стимулирует экономику.",
            "fa": "دولت اقتصاد را تحریک می‌کند."
          },
          {
            "ru": "Бюджетный дефицит сокращается.",
            "fa": "کسری بودجه در حال کاهش است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Инфляция достигла критического уровня.",
            "fa": "تورم به سطح بحرانی رسیده است."
          },
          {
            "speaker": "Б",
            "ru": "Какие меры вы предлагаете принять?",
            "fa": "چه اقداماتی پیشنهاد می‌کنید؟"
          },
          {
            "speaker": "А",
            "ru": "Ужесточение монетарной политики.",
            "fa": "سخت‌گیری در سیاست پولی."
          },
          {
            "speaker": "Б",
            "ru": "Это не вызовет рецессию?",
            "fa": "این رکود ایجاد نمی‌کند؟"
          },
          {
            "speaker": "А",
            "ru": "Риск есть, но инфляция опаснее.",
            "fa": "ریسک هست، اما تورم خطرناک‌تر است."
          },
          {
            "speaker": "Б",
            "ru": "Как это повлияет на валовой продукт?",
            "fa": "این بر تولید ناخالص چه اثری دارد؟"
          },
          {
            "speaker": "А",
            "ru": "Временное замедление роста неизбежно.",
            "fa": "کندی موقت رشد اجتناب‌ناپذیر است."
          },
          {
            "speaker": "Б",
            "ru": "Нужен сбалансированный подход.",
            "fa": "به رویکرد متوازن نیاز است."
          }
        ]
      }
    },
    {
      "id": "c1l14",
      "title": "Legal Terminology",
      "titleFa": "اصطلاحات حقوقی",
      "level": "C1",
      "unit": "c1-law",
      "vocabulary": [
        {
          "id": "c1l14v1",
          "ru": "право",
          "fa": "حقوق/حق",
          "ipa": "[ˈpravə]",
          "category": "nouns"
        },
        {
          "id": "c1l14v2",
          "ru": "закон",
          "fa": "قانون",
          "ipa": "[zɐˈkon]",
          "category": "nouns"
        },
        {
          "id": "c1l14v3",
          "ru": "правонарушение",
          "fa": "تخلف قانونی",
          "ipa": "[prəvənərʊˈʂenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l14v4",
          "ru": "преступление",
          "fa": "جرم",
          "ipa": "[prʲɪstʊpˈlʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l14v5",
          "ru": "истец",
          "fa": "خواهان/شاکی",
          "ipa": "[ɪˈstʲets]",
          "category": "people"
        },
        {
          "id": "c1l14v6",
          "ru": "ответчик",
          "fa": "خوانده/متهم",
          "ipa": "[ɐtˈvʲetɕɪk]",
          "category": "people"
        },
        {
          "id": "c1l14v7",
          "ru": "обвиняемый",
          "fa": "متهم",
          "ipa": "[əbvʲɪˈnʲæjɪməj]",
          "category": "people"
        },
        {
          "id": "c1l14v8",
          "ru": "потерпевший",
          "fa": "زیان‌دیده",
          "ipa": "[pəˈtʲerʲpʲefʂɪj]",
          "category": "people"
        },
        {
          "id": "c1l14v9",
          "ru": "приговор",
          "fa": "حکم",
          "ipa": "[prʲɪɡɐˈvor]",
          "category": "nouns"
        },
        {
          "id": "c1l14v10",
          "ru": "обжаловать",
          "fa": "تجدیدنظر خواستن",
          "ipa": "[əbʐɪˈvatʲ]",
          "category": "verbs"
        },
        {
          "id": "c1l14v11",
          "ru": "апелляция",
          "fa": "استیناف",
          "ipa": "[ɛpʲɪˈlʲatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l14v12",
          "ru": "юрисдикция",
          "fa": "صلاحیت قضایی",
          "ipa": "[jʊrʲɪsˈdʲiktsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l14v13",
          "ru": "презумпция невиновности",
          "fa": "اصل برائت",
          "ipa": "[prʲɪˈzumptsɨjə nʲɪvʲɪˈnovnəstʲɪ]",
          "category": "phrases"
        },
        {
          "id": "c1l14v14",
          "ru": "бремя доказательства",
          "fa": "بار اثبات",
          "ipa": "[ˈbrʲemə dəkəˈzatʲɪlʲstvə]",
          "category": "phrases"
        },
        {
          "id": "c1l14v15",
          "ru": "смягчающие обстоятельства",
          "fa": "جهت تخفیف",
          "ipa": "[smʲɪɡˈtɕæjʊɕːɪjə əpstɐˈjætʲɪlʲstvə]",
          "category": "phrases"
        },
        {
          "id": "c1l14v16",
          "ru": "свидетель",
          "fa": "شاهد",
          "ipa": "[svʲɪˈdʲetʲɪlʲ]",
          "category": "people"
        }
      ],
      "grammar": {
        "title": "Legal Participles",
        "titleFa": "صفت‌های فعلی حقوقی",
        "explanation": "در زبان حقوقی صفت فاعلی و مفعولی فراوان است: лицо, совершившее преступление; обвиняемый в краже.",
        "table": [
          {
            "ru": "Лицо, совершившее преступление.",
            "fa": "شخصی که جرم مرتکب شده (صفت فاعلی)"
          },
          {
            "ru": "Обвиняемый в краже.",
            "fa": "متهم به سرقت (صفت مفعولی + ژنیتیف)"
          },
          {
            "ru": "Приговор был обжалован.",
            "fa": "حکم تجدیدنظر خواسته شد"
          },
          {
            "ru": "Смягчающие обстоятельства учтены.",
            "fa": "جهت‌های تخفیف در نظر گرفته شده‌اند"
          }
        ],
        "examples": [
          {
            "ru": "Презумпция невиновности гарантируется законом.",
            "fa": "اصل برائت توسط قانون تضمین می‌شود."
          },
          {
            "ru": "Бремя доказательства лежит на обвинении.",
            "fa": "بار اثبات بر دوش دادستان است."
          },
          {
            "ru": "Суд учёл все обстоятельства дела.",
            "fa": "دادگاه همهٔ شرایط پرونده را در نظر گرفت."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Подсудимый признаёт свою вину?",
            "fa": "متهم گناه خود را قبول دارد؟"
          },
          {
            "speaker": "Б",
            "ru": "Мой подзащитный полностью невиновен.",
            "fa": "موکل من کاملاً بی‌گناه است."
          },
          {
            "speaker": "А",
            "ru": "Улики говорят об обратном.",
            "fa": "شواهد خلاف آن را می‌گوید."
          },
          {
            "speaker": "Б",
            "ru": "Бремя доказательства на обвинении.",
            "fa": "بار اثبات بر عهدهٔ دادستان است."
          },
          {
            "speaker": "А",
            "ru": "Мы представили достаточно доказательств.",
            "fa": "ما شاهد کافی ارائه کردیم."
          },
          {
            "speaker": "Б",
            "ru": "Имеются смягчающие обстоятельства.",
            "fa": "جهت‌های تخفیف وجود دارد."
          },
          {
            "speaker": "А",
            "ru": "Суд учтёт все обстоятельства дела.",
            "fa": "دادگاه همهٔ شرایط پرونده را لحاظ خواهد کرد."
          },
          {
            "speaker": "Б",
            "ru": "Оставляем право на апелляцию.",
            "fa": "حق استیناف را برای خود محفوظ می‌داریم."
          }
        ]
      }
    },
    {
      "id": "c1l15",
      "title": "Media and Journalism",
      "titleFa": "رسانه و روزنامه‌نگاری",
      "level": "C1",
      "unit": "c1-media",
      "vocabulary": [
        {
          "id": "c1l15v1",
          "ru": "журналистика",
          "fa": "روزنامه‌نگاری",
          "ipa": "[ʐʊrnəˈlʲistʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c1l15v2",
          "ru": "средства массовой информации",
          "fa": "رسانه‌های جمعی",
          "ipa": "[ˈsrʲetstvə ˈmasəvəj ɪnfɐrˈmatsɨjɪ]",
          "category": "phrases"
        },
        {
          "id": "c1l15v3",
          "ru": "объективность",
          "fa": "بی‌طرفی/عینیت",
          "ipa": "[ɐbʲjɪkˈtʲivnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l15v4",
          "ru": "манипуляция",
          "fa": "دست‌کاری/تطمیع",
          "ipa": "[mənʲɪpʊˈlʲatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l15v5",
          "ru": "пропаганда",
          "fa": "تبلیغات یک‌طرفه",
          "ipa": "[prəpɐˈɡandə]",
          "category": "nouns"
        },
        {
          "id": "c1l15v6",
          "ru": "цензура",
          "fa": "سانسور",
          "ipa": "[tsɪnˈzurə]",
          "category": "nouns"
        },
        {
          "id": "c1l15v7",
          "ru": "свобода слова",
          "fa": "آزادی بیان",
          "ipa": "[svɐˈbodə ˈslovə]",
          "category": "phrases"
        },
        {
          "id": "c1l15v8",
          "ru": "репортаж",
          "fa": "گزارش تصویری",
          "ipa": "[rʲɪpɐrˈtaʂ]",
          "category": "nouns"
        },
        {
          "id": "c1l15v9",
          "ru": "расследование",
          "fa": "تحقیق/پرونده‌پژوهی",
          "ipa": "[rəslʲɪˈdɐvənʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l15v10",
          "ru": "редакция",
          "fa": "سردبیری",
          "ipa": "[rʲɪˈdaktɕɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l15v11",
          "ru": "публикация",
          "fa": "انتشار",
          "ipa": "[pʊblʲɪˈkatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l15v12",
          "ru": "тираж",
          "fa": "تیراژ",
          "ipa": "[tʲɪˈraʂ]",
          "category": "nouns"
        },
        {
          "id": "c1l15v13",
          "ru": "рейтинг",
          "fa": "میزان بیننده/رتبه",
          "ipa": "[ˈrejtʲɪŋk]",
          "category": "nouns"
        },
        {
          "id": "c1l15v14",
          "ru": "скандал",
          "fa": "رسوایی",
          "ipa": "[skɐnˈdal]",
          "category": "nouns"
        },
        {
          "id": "c1l15v15",
          "ru": "сенсация",
          "fa": "خبر جنجالی",
          "ipa": "[sʲɪnsɐˈtsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l15v16",
          "ru": "источник",
          "fa": "منبع",
          "ipa": "[ɪsˈtotɕnʲɪk]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Attribution in News",
        "titleFa": "منبع‌دهی در خبر",
        "explanation": "در خبر برای نقل‌قول از по словам + ژنیتیف، согласно + داتیف، как сообщил استفاده می‌شود.",
        "table": [
          {
            "ru": "По словам свидетеля, он скрылся.",
            "fa": "به گفتهٔ شاهد، او فرار کرد"
          },
          {
            "ru": "Согласно источникам, переговоры сорвались.",
            "fa": "به‌گفتهٔ منابع، مذاکرات به بنبست خورد"
          },
          {
            "ru": "Как сообщил корреспондент...",
            "fa": "همان‌طور که خبرنگار گزارش داد..."
          },
          {
            "ru": "Президент заявил, что реформы продолжатся.",
            "fa": "رئیس‌جمهور اعلام کرد اصلاحات ادامه خواهد یافت"
          }
        ],
        "examples": [
          {
            "ru": "Журналисты провели расследование коррупции.",
            "fa": "روزنامه‌نگاران تحقیق فساد را انجام دادند."
          },
          {
            "ru": "СМИ обязаны соблюдать объективность.",
            "fa": "رسانه‌ها موظف به رعایت بی‌طرفی هستند."
          },
          {
            "ru": "Публикация вызвала скандал.",
            "fa": "انتشار باعث رسوایی شد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Нужно проверить достоверность источников.",
            "fa": "باید صحت منابع را بررسی کنیم."
          },
          {
            "speaker": "Б",
            "ru": "Я связался с тремя независимыми свидетелями.",
            "fa": "با سه شاهد مستقل تماس گرفته‌ام."
          },
          {
            "speaker": "А",
            "ru": "Это может стать настоящей сенсацией.",
            "fa": "این می‌تواند خبر جنجالی شود."
          },
          {
            "speaker": "Б",
            "ru": "Но важнее объективность подачи.",
            "fa": "اما بی‌طرفی در ارائه مهم‌تر است."
          },
          {
            "speaker": "А",
            "ru": "Согласен, избегайте манипуляций.",
            "fa": "موافقم، از دست‌کاری بپرهیزید."
          },
          {
            "speaker": "Б",
            "ru": "Публикация запланирована на завтра.",
            "fa": "انتشار برای فردا برنامه‌ریزی شده."
          },
          {
            "speaker": "А",
            "ru": "Готовьтесь к возможному скандалу.",
            "fa": "برای رسوایی احتمالی آماده باشید."
          },
          {
            "speaker": "Б",
            "ru": "Свобода слова того стоит.",
            "fa": "آزادی بیان ارزشش را دارد."
          }
        ]
      }
    },
    {
      "id": "c1l16",
      "title": "Advanced Rhetoric",
      "titleFa": "بلاغت پیشرفته",
      "level": "C1",
      "unit": "c1-rhetoric",
      "vocabulary": [
        {
          "id": "c1l16v1",
          "ru": "риторика",
          "fa": "خطابت/بلاغت",
          "ipa": "[rʲɪˈtorʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c1l16v2",
          "ru": "красноречие",
          "fa": "فصاحت/سخنوری",
          "ipa": "[krɐsnɐˈrʲetɕɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l16v3",
          "ru": "убедительность",
          "fa": "اقناع‌کنندگی",
          "ipa": "[ʊbʲɪdʲɪˈtʲelʲnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l16v4",
          "ru": "аргументация",
          "fa": "استدلال‌پردازی",
          "ipa": "[ərɡʊmʲɪnˈtatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l16v5",
          "ru": "логичность",
          "fa": "منطقی بودن",
          "ipa": "[lɐˈɡʲitɕnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l16v6",
          "ru": "последовательность",
          "fa": "پیوستگی/توالی",
          "ipa": "[pəslʲɪˈdovətʲɪlʲnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l16v7",
          "ru": "выразительность",
          "fa": "روشنایی/رسایی",
          "ipa": "[vɨrəzʲɪˈtelʲnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c1l16v8",
          "ru": "эмоциональное воздействие",
          "fa": "اثر عاطفی",
          "ipa": "[ɪmətsɨəˈnalʲnəjə vəzˈdʲejstvʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c1l16v9",
          "ru": "риторический вопрос",
          "fa": "پرسش بلاغی",
          "ipa": "[rʲɪˈtorʲɪtɕɪskʲɪj vɐˈpros]",
          "category": "phrases"
        },
        {
          "id": "c1l16v10",
          "ru": "антитеза",
          "fa": "تقابل‌آرایی",
          "ipa": "[əntʲɪˈtʲezə]",
          "category": "nouns"
        },
        {
          "id": "c1l16v11",
          "ru": "градация",
          "fa": "پلکانی‌آرایی",
          "ipa": "[ɡrɐˈdatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c1l16v12",
          "ru": "повтор",
          "fa": "تکرار",
          "ipa": "[pɐˈftor]",
          "category": "nouns"
        },
        {
          "id": "c1l16v13",
          "ru": "параллелизм",
          "fa": "موازی‌آرایی",
          "ipa": "[pərəˈlʲelʲizm]",
          "category": "nouns"
        },
        {
          "id": "c1l16v14",
          "ru": "инверсия",
          "fa": "جابه‌جایی واژگان",
          "ipa": "[ɪnˈvʲersʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c1l16v15",
          "ru": "эвфемизм",
          "fa": "نرمی‌واژه",
          "ipa": "[ɛvfʲɪˈmʲizm]",
          "category": "nouns"
        },
        {
          "id": "c1l16v16",
          "ru": "гипербола",
          "fa": "اغراق",
          "ipa": "[ɡʲɪˈpʲerbələ]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Rhetorical Figures",
        "titleFa": "آرایه‌های بلاغی",
        "explanation": "ساختارهای بلاغی: رиторический вопрос، антитеза (противопоставление)، градация (нарастание).",
        "table": [
          {
            "ru": "Кто же этого не знает?",
            "fa": "چه کسی این را نمی‌داند؟ (پرسش بلاغی)"
          },
          {
            "ru": "Не словом, а делом.",
            "fa": "نه با گفتار بلکه با کردار (تقابل)"
          },
          {
            "ru": "Пришёл, увидел, победил.",
            "fa": "آمدم، دیدم، پیروز شدم (پلکان)"
          },
          {
            "ru": "Один за всех, все за одного.",
            "fa": "یکی به‌خاطر همه، همه به‌خاطر یکی (موازی)"
          }
        ],
        "examples": [
          {
            "ru": "Не спрашивай, что дала тебе страна.",
            "fa": "مپرس کشور چه به تو داده است."
          },
          {
            "ru": "Мы боремся не против людей, а против несправедливости.",
            "fa": "ما علیه مردم نیستیم بلکه علیه بی‌عدالتی‌ایم."
          },
          {
            "ru": "Путь к успеху долог, труден, но возможен.",
            "fa": "راه موفقیت دراز و دشوار است، اما ممکن."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Граждане! Настало время перемен.",
            "fa": "شهروندان! زمان دگرگونی فرا رسیده است."
          },
          {
            "speaker": "Б",
            "ru": "Не словами, а делами докажем верность.",
            "fa": "نه با سخن، با عمل وفاداری را ثابت می‌کنیم."
          },
          {
            "speaker": "А",
            "ru": "Кто, если не мы? Когда, если не сейчас?",
            "fa": "چه کسی اگر نه ما؟ کِی اگر نه اکنون؟"
          },
          {
            "speaker": "Б",
            "ru": "Мы построим, создадим, достигнем!",
            "fa": "خواهیم ساخت، خواهیم آفرید، خواهیم رسید!"
          },
          {
            "speaker": "А",
            "ru": "Путь труден, но мы не отступим.",
            "fa": "راه دشوار است، اما عقب نخواهیم نشست."
          },
          {
            "speaker": "Б",
            "ru": "Один за всех, все за одного!",
            "fa": "یکی به‌خاطر همه، همه به‌خاطر یکی!"
          },
          {
            "speaker": "А",
            "ru": "Вместе мы сила, вместе непобедимы.",
            "fa": "با هم نیرویی، با هم شکست‌ناپذیریم."
          },
          {
            "speaker": "Б",
            "ru": "Будущее начинается сегодня!",
            "fa": "آینده از امروز آغاز می‌شود!"
          }
        ]
      }
    },
    {
      "id": "c2l9",
      "title": "Linguistic Theory",
      "titleFa": "نظریهٔ زبان‌شناسی",
      "level": "C2",
      "unit": "c2-linguistics",
      "vocabulary": [
        {
          "id": "c2l9v1",
          "ru": "лингвистика",
          "fa": "زبان‌شناسی",
          "ipa": "[lʲɪŋɡˈvʲistʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v2",
          "ru": "семантика",
          "fa": "معناشناسی",
          "ipa": "[sʲɪˈmantʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v3",
          "ru": "прагматика",
          "fa": "کاربردشناسی",
          "ipa": "[prɐɡˈmatʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v4",
          "ru": "синтаксис",
          "fa": "نحو",
          "ipa": "[sɪnˈtaksʲɪs]",
          "category": "nouns"
        },
        {
          "id": "c2l9v5",
          "ru": "морфология",
          "fa": "صرف",
          "ipa": "[morfɐˈloɡʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v6",
          "ru": "фонетика",
          "fa": "آواشناسی",
          "ipa": "[fɐˈnʲetʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v7",
          "ru": "дискурс",
          "fa": "گفتمان",
          "ipa": "[dʲɪsˈkurs]",
          "category": "nouns"
        },
        {
          "id": "c2l9v8",
          "ru": "референция",
          "fa": "ارجاع‌گذاری",
          "ipa": "[rʲɪfʲɪˈrʲentsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v9",
          "ru": "денотация",
          "fa": "معنای لغوی",
          "ipa": "[dʲɪnɐˈtatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v10",
          "ru": "коннотация",
          "fa": "معنای ضمنی",
          "ipa": "[kɐnɐˈtatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v11",
          "ru": "полисемия",
          "fa": "چندمعنیتی",
          "ipa": "[pəlʲɪsʲɪˈmʲijə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v12",
          "ru": "омонимия",
          "fa": "هم‌شکلی",
          "ipa": "[ɐmɐˈnʲimʲijə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v13",
          "ru": "синонимия",
          "fa": "مترادفی",
          "ipa": "[sʲɪnɐˈnʲimʲijə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v14",
          "ru": "антонимия",
          "fa": "تضادواژگانی",
          "ipa": "[ɐntɐˈnʲimʲijə]",
          "category": "nouns"
        },
        {
          "id": "c2l9v15",
          "ru": "языковая компетенция",
          "fa": "صلاحیت زبانی",
          "ipa": "[jɪzɨkɐˈvajə kəmpʲɪˈtʲentsɨjə]",
          "category": "phrases"
        },
        {
          "id": "c2l9v16",
          "ru": "языковая картина мира",
          "fa": "تصویر زبانی جهان",
          "ipa": "[jɪzɨkɐˈvajə kɐrˈtʲinə ˈmʲirə]",
          "category": "phrases"
        }
      ],
      "grammar": {
        "title": "Metalinguistic Description",
        "titleFa": "توصیف فرازبانی",
        "explanation": "زبان دربارهٔ خود زبان: термин обозначает, понятие включает, конструкция характерна для.",
        "table": [
          {
            "ru": "Термин «полисемия» обозначает многозначность.",
            "fa": "اصطلاح «چندمعنیتی» به چندانlamی دلالت می‌کند"
          },
          {
            "ru": "Понятие референции сложно для понимания.",
            "fa": "مفهوم ارجاع فهمش دشوار است"
          },
          {
            "ru": "Эта конструкция характерна для русского языка.",
            "fa": "این ساختار ویژهٔ زبان روسی است"
          },
          {
            "ru": "Грамматическая категория рода.",
            "fa": "مقولهٔ دستوری جنسیت"
          }
        ],
        "examples": [
          {
            "ru": "Семантика изучает значение языковых единиц.",
            "fa": "معناشناسی معنای یکاهای زبانی را بررسی می‌کند."
          },
          {
            "ru": "Дискурс включает текст и контекст.",
            "fa": "گفتمان متن و زمینه را در بر می‌گیرد."
          },
          {
            "ru": "Языковая картина мира отражает мировоззрение.",
            "fa": "تصویر زبانی جهان، جهان‌بینی را بازنمایی می‌کند."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Прагматика выходит за рамки чистой семантики.",
            "fa": "کاربردشناسی از چارچوب معناشناسی صرف فراتر می‌رود."
          },
          {
            "speaker": "Б",
            "ru": "Согласен, контекст определяет значение.",
            "fa": "موافقم، زمینه معنا را معین می‌کند."
          },
          {
            "speaker": "А",
            "ru": "Особенно в случае полисемии.",
            "fa": "به‌ویژه در مورد چندمعنیتی."
          },
          {
            "speaker": "Б",
            "ru": "А как быть с омонимией?",
            "fa": "با هم‌شکلی چه باید کرد؟"
          },
          {
            "speaker": "А",
            "ru": "Там дискурс ещё важнее.",
            "fa": "آنجا گفتمان مهم‌تر است."
          },
          {
            "speaker": "Б",
            "ru": "Языковая компетенция носителя помогает.",
            "fa": "صلاحیت زبانی گوینده کمک می‌کند."
          },
          {
            "speaker": "А",
            "ru": "Верно, это интуитивное знание.",
            "fa": "درست است، این دانش شهودی است."
          },
          {
            "speaker": "Б",
            "ru": "Часть языковой картины мира.",
            "fa": "بخشی از تصویر زبانی جهان."
          }
        ]
      }
    },
    {
      "id": "c2l10",
      "title": "Cognitive Science",
      "titleFa": "علوم شناختی",
      "level": "C2",
      "unit": "c2-cognitive",
      "vocabulary": [
        {
          "id": "c2l10v1",
          "ru": "когнитивистика",
          "fa": "شناخت‌گرایی",
          "ipa": "[kəɡnʲɪtʲɪˈvʲistʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c2l10v2",
          "ru": "восприятие",
          "fa": "ادراک",
          "ipa": "[vəsprʲɪˈjatʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l10v3",
          "ru": "мышление",
          "fa": "اندیشه/تفکر",
          "ipa": "[ˈmɨʂlʲenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l10v4",
          "ru": "память",
          "fa": "حافظه",
          "ipa": "[ˈpamʲətʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l10v5",
          "ru": "внимание",
          "fa": "توجه",
          "ipa": "[vnʲɪˈmanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l10v6",
          "ru": "нейробиология",
          "fa": "زیست‌شناسی اعصاب",
          "ipa": "[nɪjərabʲɪɐˈloɡʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l10v7",
          "ru": "синапс",
          "fa": "هم‌ورزی عصبی",
          "ipa": "[sʲɪˈnaps]",
          "category": "nouns"
        },
        {
          "id": "c2l10v8",
          "ru": "нейропластичность",
          "fa": "انعطاف عصبی",
          "ipa": "[nɪjəroplɐsˈtʲitɕnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l10v9",
          "ru": "когнитивное искажение",
          "fa": "سوگیری شناختی",
          "ipa": "[kəɡnʲɪˈtʲivənəjə ɪskrʲɪˈʐenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l10v10",
          "ru": "эвристика",
          "fa": "میان‌بُر/حدس راه‌گشا",
          "ipa": "[ɪvrʲɪsˈtʲikə]",
          "category": "nouns"
        },
        {
          "id": "c2l10v11",
          "ru": "метакогниция",
          "fa": "فراشناخت",
          "ipa": "[mʲɪtəkɐɡˈnʲitsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l10v12",
          "ru": "рабочая память",
          "fa": "حافظهٔ کاری",
          "ipa": "[rɐˈbotɕəjə ˈpamʲətʲ]",
          "category": "phrases"
        },
        {
          "id": "c2l10v13",
          "ru": "долговременная память",
          "fa": "حافظهٔ بلندمدت",
          "ipa": "[dəɫɡɐvrʲɪˈmenːəjə ˈpamʲətʲ]",
          "category": "phrases"
        },
        {
          "id": "c2l10v14",
          "ru": "семантическая сеть",
          "fa": "شبکهٔ معنایی",
          "ipa": "[sʲɪmənˈtʲitɕɪskəjə sʲeʹtʲ]",
          "category": "phrases"
        },
        {
          "id": "c2l10v15",
          "ru": "концептуализация",
          "fa": "مفهوم‌سازی",
          "ipa": "[kəntɕɪptuəlʲɪˈzatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l10v16",
          "ru": "категоризация",
          "fa": "مقوله‌بندی",
          "ipa": "[kətʲɪɡərʲɪˈzatsɨjə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Impersonal Scientific Constructions",
        "titleFa": "ساختارهای بی‌شخص علمی",
        "explanation": "در متن علمی از constructions بی‌شخص استفاده می‌شود: установлено, что…; следует учитывать…",
        "table": [
          {
            "ru": "Установлено, что память пластична.",
            "fa": "نشان داده شده که حافظه انعطاف دارد"
          },
          {
            "ru": "Следует учитывать когнитивные искажения.",
            "fa": "باید سوگیری‌های شناختی را در نظر گرفت"
          },
          {
            "ru": "Восприятие зависит от контекста.",
            "fa": "ادراک به زمینه بستگی دارد"
          },
          {
            "ru": "Эффект был обнаружен случайно.",
            "fa": "این اثر تصادفاً کشف شد"
          }
        ],
        "examples": [
          {
            "ru": "Нейропластичность позволяет мозгу адаптироваться.",
            "fa": "انعطاف عصبی به مغز امکان سازگاری می‌دهد."
          },
          {
            "ru": "Когнитивные искажения влияют на решения.",
            "fa": "سوگیری‌های شناختی بر تصمیم‌ها اثر می‌گذارند."
          },
          {
            "ru": "Метакогниция — это мышление о мышлении.",
            "fa": "فراشناخت، اندیشیدن دربارهٔ اندیشیدن است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Нейропластичность открывает новые возможности.",
            "fa": "انعطاف عصبی افق تازه‌ای می‌گشاید."
          },
          {
            "speaker": "Б",
            "ru": "Особенно для реабилитации после травм.",
            "fa": "به‌ویژه برای توان‌بخشی پس از آسیب‌ها."
          },
          {
            "speaker": "А",
            "ru": "Рабочая память ограничена семью элементами.",
            "fa": "حافظهٔ کاری به هفت جزء محدود است."
          },
          {
            "speaker": "Б",
            "ru": "Это объясняет когнитивные ограничения.",
            "fa": "این محدودیت‌های شناختی را توضیح می‌دهد."
          },
          {
            "speaker": "А",
            "ru": "А когнитивные искажения неизбежны?",
            "fa": "آیا سوگیری‌های شناختی اجتناب‌ناپذیرند؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, но метакогниция помогает контролировать.",
            "fa": "بله، اما فراشناخت به کنترل کمک می‌کند."
          },
          {
            "speaker": "А",
            "ru": "Эвристика ускоряет процесс мышления.",
            "fa": "میان‌بُر فرایند تفکر را تند می‌کند."
          },
          {
            "speaker": "Б",
            "ru": "Но повышает риск систематических ошибок.",
            "fa": "اما خطر خطاهای نظام‌مند را بالا می‌برد."
          }
        ]
      }
    },
    {
      "id": "c2l11",
      "title": "Historical Methodology",
      "titleFa": "روش‌شناسی تاریخی",
      "level": "C2",
      "unit": "c2-history",
      "vocabulary": [
        {
          "id": "c2l11v1",
          "ru": "историография",
          "fa": "تاریخ‌نگاری",
          "ipa": "[ɪstərʲɪəɡrɐˈfʲijə]",
          "category": "nouns"
        },
        {
          "id": "c2l11v2",
          "ru": "исторический источник",
          "fa": "منبع تاریخی",
          "ipa": "[ɪstɐˈrʲitʲɪskʲɪj ɪsˈtotɕnʲɪk]",
          "category": "phrases"
        },
        {
          "id": "c2l11v3",
          "ru": "критика источников",
          "fa": "نقد منابع",
          "ipa": "[ˈkrʲitʲɪkə ɪsˈtotɕnʲɪkəf]",
          "category": "phrases"
        },
        {
          "id": "c2l11v4",
          "ru": "архивные данные",
          "fa": "داده‌های بایگانی",
          "ipa": "[ɐrˈxʲivnɨjə ˈdanːɨjə]",
          "category": "phrases"
        },
        {
          "id": "c2l11v5",
          "ru": "летопись",
          "fa": "سال‌نامه",
          "ipa": "[ˈlʲetəpʲɪsʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l11v6",
          "ru": "хроника",
          "fa": "وقایع‌نگاری",
          "ipa": "[ˈxronʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c2l11v7",
          "ru": "мемуары",
          "fa": "خاطرات",
          "ipa": "[mʲɪmuˈarɨ]",
          "category": "nouns"
        },
        {
          "id": "c2l11v8",
          "ru": "эпоха",
          "fa": "دوره/عصر",
          "ipa": "[ˈepəxə]",
          "category": "nouns"
        },
        {
          "id": "c2l11v9",
          "ru": "периодизация",
          "fa": "دوره‌بندی",
          "ipa": "[pʲɪrʲɪədʲɪˈzatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l11v10",
          "ru": "закономерность",
          "fa": "قانونمندی",
          "ipa": "[zəkənɐˈmʲernəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l11v11",
          "ru": "историческая обусловленность",
          "fa": "مشروطیت تاریخی",
          "ipa": "[ɪstɐˈrʲitɕɪskəjə ɐpˈsɫovlʲɪnəstʲ]",
          "category": "phrases"
        },
        {
          "id": "c2l11v12",
          "ru": "объективность",
          "fa": "عینیت",
          "ipa": "[ɐbʲjɪkˈtʲivnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l11v13",
          "ru": "интерпретация",
          "fa": "تفسیر",
          "ipa": "[ɪntʲɪrprʲɪˈtatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l11v14",
          "ru": "ревизионизм",
          "fa": "بازنگری‌گرایی",
          "ipa": "[rʲɪvʲɪzʲɪəˈnʲizm]",
          "category": "nouns"
        },
        {
          "id": "c2l11v15",
          "ru": "свидетельство эпохи",
          "fa": "گواه دوران",
          "ipa": "[svʲɪˈdʲetʲɪlʲstvə ˈepəxɪ]",
          "category": "phrases"
        },
        {
          "id": "c2l11v16",
          "ru": "документально",
          "fa": "سندمحور/مستندانه",
          "ipa": "[dəkʊmʲɪnˈtalʲnə]",
          "category": "adverbs"
        }
      ],
      "grammar": {
        "title": "Narrative Past in Historiography",
        "titleFa": "گذشتهٔ روایی در تاریخ‌نگاری",
        "explanation": "ناتمام برای پس‌زمینه و توصیف، تام برای رویداد معین؛ با نشانگرهای زمان: в то время, в 1917 году.",
        "table": [
          {
            "ru": "В то время страна переживала кризис.",
            "fa": "در آن زمان کشور بحران را تجربه می‌کرد (پس‌زمینه)"
          },
          {
            "ru": "В 1917 году произошла революция.",
            "fa": "در ۱۹۱۷ انقلاب رخ داد (رویداد)"
          },
          {
            "ru": "Сначала началась война, затем голод.",
            "fa": "نخست جنگ آغاز شد، سپس قحطی"
          },
          {
            "ru": "Вследствие реформ экономика окрепла.",
            "fa": "به‌دلیل اصلاحات اقتصاد نیرو گرفت"
          }
        ],
        "examples": [
          {
            "ru": "Историк должен критически анализировать источники.",
            "fa": "تاریخ‌نگار باید منابع را انتقادی بسنجد."
          },
          {
            "ru": "Достоверность летописи подвергается сомнению.",
            "fa": "صحت سال‌نامه مورد تردید قرار می‌گیرد."
          },
          {
            "ru": "Периодизация структурирует исторический материал.",
            "fa": "دوره‌بندی، مواد تاریخی را نظام می‌دهد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Летопись содержит противоречивые сведения.",
            "fa": "سال‌نامهٔ تاریخی اطلاعات متناقض دارد."
          },
          {
            "speaker": "Б",
            "ru": "Необходима тщательная критика источников.",
            "fa": "نقد دقیق منابع لازم است."
          },
          {
            "speaker": "А",
            "ru": "Архивные данные подтверждают одну версию.",
            "fa": "اسناد بایگانی یک روایت را تأیید می‌کنند."
          },
          {
            "speaker": "Б",
            "ru": "А мемуары современников — другую.",
            "fa": "و خاطرات معاصران روایت دیگر را."
          },
          {
            "speaker": "А",
            "ru": "Как обеспечить научную объективность?",
            "fa": "عینیت علمی را چگونه تضمین کنیم؟"
          },
          {
            "speaker": "Б",
            "ru": "Сопоставлением разных источников.",
            "fa": "با مقابلهٔ منابع گوناگون."
          },
          {
            "speaker": "А",
            "ru": "И учётом исторической обусловленности.",
            "fa": "و با لحاظ مشروطیت تاریخی."
          },
          {
            "speaker": "Б",
            "ru": "Иначе интерпретация будет предвзятой.",
            "fa": "وگرنه تفسیر پیش‌داوری‌شده خواهد بود."
          }
        ]
      }
    },
    {
      "id": "c2l12",
      "title": "Aesthetic Theory",
      "titleFa": "نظریهٔ زیبایی‌شناسی",
      "level": "C2",
      "unit": "c2-aesthetics",
      "vocabulary": [
        {
          "id": "c2l12v1",
          "ru": "эстетика",
          "fa": "زیبایی‌شناسی",
          "ipa": "[ɛsˈtʲetʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c2l12v2",
          "ru": "прекрасное",
          "fa": "زیبایی والای",
          "ipa": "[prʲɪˈkrasnəjə]",
          "category": "nouns"
        },
        {
          "id": "c2l12v3",
          "ru": "возвышенное",
          "fa": "متعالی/برتر",
          "ipa": "[vəzvɨˈʂenːəjə]",
          "category": "nouns"
        },
        {
          "id": "c2l12v4",
          "ru": "трагическое",
          "fa": "تراژیک",
          "ipa": "[trəˈɡʲitɕɪskəjə]",
          "category": "nouns"
        },
        {
          "id": "c2l12v5",
          "ru": "комическое",
          "fa": "طنز/خنده‌آور",
          "ipa": "[kɐˈmʲitɕɪskəjə]",
          "category": "nouns"
        },
        {
          "id": "c2l12v6",
          "ru": "гармония",
          "fa": "هماهنگی",
          "ipa": "[ɡɐrˈmonʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l12v7",
          "ru": "симметрия",
          "fa": "تقارن",
          "ipa": "[sʲɪmʲɪˈtrʲijə]",
          "category": "nouns"
        },
        {
          "id": "c2l12v8",
          "ru": "пропорция",
          "fa": "تناسب",
          "ipa": "[prɐˈportsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l12v9",
          "ru": "художественный образ",
          "fa": "تصویر هنری",
          "ipa": "[xʊdɐˈʐɨstvʲɪnɨj ˈobras]",
          "category": "phrases"
        },
        {
          "id": "c2l12v10",
          "ru": "эстетическое переживание",
          "fa": "تجربهٔ زیبایی‌شناختی",
          "ipa": "[ɛsˈtʲetʲɪtɕɪskəjə pʲɪrʲɪʐɨˈvanʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l12v11",
          "ru": "катарсис",
          "fa": "پالایش/تزکیه",
          "ipa": "[kɐˈtarsʲɪs]",
          "category": "nouns"
        },
        {
          "id": "c2l12v12",
          "ru": "мимесис",
          "fa": "تقلید/بازنمایی",
          "ipa": "[mʲɪˈmʲezʲɪs]",
          "category": "nouns"
        },
        {
          "id": "c2l12v13",
          "ru": "искусство ради искусства",
          "fa": "هنر برای هنر",
          "ipa": "[ɪsˈkustvə ˈradʲɪ ɪsˈkustvə]",
          "category": "phrases"
        },
        {
          "id": "c2l12v14",
          "ru": "эстетическое суждение",
          "fa": "حکم زیبایی‌شناختی",
          "ipa": "[ɛsˈtʲetʲɪtɕɪskəjə suˈʐdʲenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l12v15",
          "ru": "вкус",
          "fa": "سلیقه",
          "ipa": "[fkus]",
          "category": "nouns"
        },
        {
          "id": "c2l12v16",
          "ru": "канон",
          "fa": "کانون/سنجه",
          "ipa": "[kɐˈnon]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Substantivized Adjectives",
        "titleFa": "صفت‌های اسم‌شده",
        "explanation": "صفت‌های مفرد خنثی به‌عنوان اسم فلسفی: прекрасное, возвышенное, трагическое — با حرف تعریف نمی‌آیند.",
        "table": [
          {
            "ru": "Прекрасное бывает объективным.",
            "fa": "زیبایی والای ممکن است عینی باشد"
          },
          {
            "ru": "Возвышенное вызывает благоговение.",
            "fa": "امر متعالی احترام برمی‌انگیزد"
          },
          {
            "ru": "Трагическое ведёт к катарсису.",
            "fa": "تراژیک به پالایش می‌انجامد"
          },
          {
            "ru": "Комическое основано на несоответствии.",
            "fa": "خنده‌آور بر ناسازگاری استوار است"
          }
        ],
        "examples": [
          {
            "ru": "Гармония достигается через пропорцию.",
            "fa": "هماهنگی از راه تناسب به دست می‌آید."
          },
          {
            "ru": "Художественный образ воплощает идею.",
            "fa": "تصویر هنری ایده را مجسم می‌کند."
          },
          {
            "ru": "Эстетическое суждение зависит от вкуса.",
            "fa": "حکم زیبایی‌شناختی به سلیقه بستگی دارد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Прекрасное — свойство или восприятие?",
            "fa": "زیبایی والای صفت شیء است یا ادراک ما؟"
          },
          {
            "speaker": "Б",
            "ru": "Кант утверждал, что это суждение вкуса.",
            "fa": "کانت می‌گفت این حکم سلیقه است."
          },
          {
            "speaker": "А",
            "ru": "Но ведь существуют универсальные каноны.",
            "fa": "اما کانون‌های جهانی وجود دارند."
          },
          {
            "speaker": "Б",
            "ru": "Гармония, пропорция, симметрия.",
            "fa": "هماهنگی، تناسب، تقارن."
          },
          {
            "speaker": "А",
            "ru": "А возвышенное отличается от прекрасного?",
            "fa": "آیا متعالی با والای زیبا فرق دارد؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, возвышенное превосходит меру.",
            "fa": "بله، متعالی از هر اندازه فراتر می‌رود."
          },
          {
            "speaker": "А",
            "ru": "И вызывает иное переживание.",
            "fa": "و تجربه‌ای دیگر برمی‌انگیزد."
          },
          {
            "speaker": "Б",
            "ru": "Смесь восхищения и благоговейного трепета.",
            "fa": "آمیزه‌ای از شگفتی و لرز احترام."
          }
        ]
      }
    },
    {
      "id": "c2l13",
      "title": "Sociology of Culture",
      "titleFa": "جامعه‌شناسی فرهنگ",
      "level": "C2",
      "unit": "c2-sociology",
      "vocabulary": [
        {
          "id": "c2l13v1",
          "ru": "социология",
          "fa": "جامعه‌شناسی",
          "ipa": "[sətsɨjɐˈloɡʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l13v2",
          "ru": "социальная стратификация",
          "fa": "طبقه‌بندی اجتماعی",
          "ipa": "[sətsɨˈalʲnəjə strətʲɪfʲɪˈkatsɨjə]",
          "category": "phrases"
        },
        {
          "id": "c2l13v3",
          "ru": "социализация",
          "fa": "اجتماعی‌شدن",
          "ipa": "[sətsɨəlʲɪˈzatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l13v4",
          "ru": "социальная мобильность",
          "fa": "تحرک اجتماعی",
          "ipa": "[sətsɨˈalʲnəjə mɐbʲɪlʲˈnəstʲ]",
          "category": "phrases"
        },
        {
          "id": "c2l13v5",
          "ru": "культурный капитал",
          "fa": "سرمایهٔ فرهنگی",
          "ipa": "[kʊlʲˈturnɨj kɐpʲɪˈtal]",
          "category": "phrases"
        },
        {
          "id": "c2l13v6",
          "ru": "символический капитал",
          "fa": "سرمایهٔ نمادین",
          "ipa": "[sʲɪmvɐˈlʲitɕɪskʲɪj kɐpʲɪˈtal]",
          "category": "phrases"
        },
        {
          "id": "c2l13v7",
          "ru": "габитус",
          "fa": "نهاد/عادت‌واره",
          "ipa": "[ɡɐˈbʲitʊs]",
          "category": "nouns"
        },
        {
          "id": "c2l13v8",
          "ru": "социальное поле",
          "fa": "میدان اجتماعی",
          "ipa": "[sətsɨˈalʲnəjə ˈpolʲe]",
          "category": "phrases"
        },
        {
          "id": "c2l13v9",
          "ru": "легитимация",
          "fa": "مشروعیت‌بخشی",
          "ipa": "[lʲɪɡʲɪtʲɪˈmatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l13v10",
          "ru": "социальный конструктивизм",
          "fa": "ساخت‌گرایی اجتماعی",
          "ipa": "[sətsɨˈalʲnɨj kənrʊkʲtvʲɪˈzm]",
          "category": "nouns"
        },
        {
          "id": "c2l13v11",
          "ru": "культурная гегемония",
          "fa": "هژمونی فرهنگی",
          "ipa": "[kʊlʲˈturnəjə ɣʲɪɡʲɪˈmonʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l13v12",
          "ru": "дискурс власти",
          "fa": "گفتمان قدرت",
          "ipa": "[dʲɪsˈkurs ˈvlasʲtʲɪ]",
          "category": "phrases"
        },
        {
          "id": "c2l13v13",
          "ru": "идеология",
          "fa": "ایدئولوژی",
          "ipa": "[ɪdʲɪjɐˈloɡʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l13v14",
          "ru": "воспроизводство",
          "fa": "بازتولید",
          "ipa": "[vəsprəɪzvɐˈdotstvə]",
          "category": "nouns"
        },
        {
          "id": "c2l13v15",
          "ru": "доминирование",
          "fa": "غلبه/سلطه",
          "ipa": "[dɐmʲɪnʲɪˈranʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l13v16",
          "ru": "сопротивление",
          "fa": "مقاومت",
          "ipa": "[səprətʲɪvˈlʲenʲɪjə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Sociological Compound Terms",
        "titleFa": "اصطلاحات مرکب جامعه‌شناختی",
        "explanation": "صفت + اسم با هم معنا می‌سازند: культурный капитал, социальное поле; اسم + ژنیتیف: дискурс власти.",
        "table": [
          {
            "ru": "Социальная стратификация порождает неравенство.",
            "fa": "طبقه‌بندی اجتماعی نابرابری می‌آفریند"
          },
          {
            "ru": "Дискурс власти формирует сознание.",
            "fa": "گفتمان قدرت آگاهی را می‌سازد"
          },
          {
            "ru": "Габитус воспроизводит социальный порядок.",
            "fa": "نهاد، نظم اجتماعی را بازتولید می‌کند"
          },
          {
            "ru": "Легитимация власти через культуру.",
            "fa": "مشروعیت‌بخشی به قدرت از راه فرهنگ"
          }
        ],
        "examples": [
          {
            "ru": "Культурный капитал передаётся при социализации.",
            "fa": "سرمایهٔ فرهنگی در اجتماعی‌شدن منتقل می‌شود."
          },
          {
            "ru": "Мобильность ограничена структурными барьерами.",
            "fa": "تحرک با موانع ساختاری محدود است."
          },
          {
            "ru": "Гегемония обеспечивает доминирование.",
            "fa": "هژمونی سلطه را تضمین می‌کند."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Бурдьё ввёл понятие культурного капитала.",
            "fa": "بوردیو مفهوم سرمایهٔ فرهنگی را وارد کرد."
          },
          {
            "speaker": "Б",
            "ru": "Как он соотносится с экономическим?",
            "fa": "این با سرمایهٔ اقتصادی چه نسبتی دارد؟"
          },
          {
            "speaker": "А",
            "ru": "Оба определяют социальную стратификацию.",
            "fa": "هر دو طبقه‌بندی اجتماعی را معین می‌کنند."
          },
          {
            "speaker": "Б",
            "ru": "А габитус — что это такое?",
            "fa": "نهاد (габитус) چیست؟"
          },
          {
            "speaker": "А",
            "ru": "Система диспозиций, формирующая практики.",
            "fa": "نظام گرایش‌ها که عمل‌ها را می‌سازد."
          },
          {
            "speaker": "Б",
            "ru": "Значит, он воспроизводит структуру?",
            "fa": "پس همان ساختار را بازتولید می‌کند؟"
          },
          {
            "speaker": "А",
            "ru": "Именно, но возможно и сопротивление.",
            "fa": "دقیقاً، اما مقاومت هم ممکن است."
          },
          {
            "speaker": "Б",
            "ru": "Через изменение культурного кода.",
            "fa": "از راه دگرگونی رمز فرهنگی."
          }
        ]
      }
    },
    {
      "id": "c2l14",
      "title": "Epistemology",
      "titleFa": "معرفت‌شناسی",
      "level": "C2",
      "unit": "c2-epistemology",
      "vocabulary": [
        {
          "id": "c2l14v1",
          "ru": "эпистемология",
          "fa": "شناخت‌شناسی/معرفت‌شناسی",
          "ipa": "[ɛpʲɪstʲɪməlɐˈloɡʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l14v2",
          "ru": "знание",
          "fa": "دانش/شناخت",
          "ipa": "[ˈznanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l14v3",
          "ru": "истина",
          "fa": "حقیقت",
          "ipa": "[ˈistʲɪnə]",
          "category": "nouns"
        },
        {
          "id": "c2l14v4",
          "ru": "достоверность",
          "fa": "یقین/صحت",
          "ipa": "[dəstɐˈvʲernəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l14v5",
          "ru": "скептицизм",
          "fa": "شک‌گرایی",
          "ipa": "[skʲɪpʲtʲɪˈtsɨzm]",
          "category": "nouns"
        },
        {
          "id": "c2l14v6",
          "ru": "рационализм",
          "fa": "عقل‌گرایی",
          "ipa": "[ratsɨjənɐˈlʲizm]",
          "category": "nouns"
        },
        {
          "id": "c2l14v7",
          "ru": "эмпиризм",
          "fa": "تجربه‌گرایی",
          "ipa": "[ɛmpʲɪˈrʲizm]",
          "category": "nouns"
        },
        {
          "id": "c2l14v8",
          "ru": "априорное знание",
          "fa": "شناخت پیشینی",
          "ipa": "[aprʲɪˈornəjə ˈznanʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l14v9",
          "ru": "апостериорное знание",
          "fa": "شناخت پسینی",
          "ipa": "[apəstʲɪrʲɪˈornəjə ˈznanʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l14v10",
          "ru": "обоснование",
          "fa": "توجیه/استناد",
          "ipa": "[ɐpəsnɐˈvanʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l14v11",
          "ru": "верификация",
          "fa": "صدق‌آزمایی",
          "ipa": "[vʲɪrʲɪfʲɪˈkatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l14v12",
          "ru": "фальсификация",
          "fa": "کذب‌آزمایی/ابطال‌پذیری",
          "ipa": "[fɐlʲsʲɪfʲɪˈkatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l14v13",
          "ru": "когерентность",
          "fa": "هم‌بستگی/انسجام",
          "ipa": "[kəɡʲɪˈrʲentnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l14v14",
          "ru": "корреспондентная теория",
          "fa": "نظریهٔ تطابق",
          "ipa": "[kərʲɪspɐnˈdʲentnəjə tʲɪˈorʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l14v15",
          "ru": "прагматическая теория",
          "fa": "نظریهٔ عمل‌گرایی",
          "ipa": "[prɐɡmɐˈtʲitɕɪskəjə tʲɪˈorʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l14v16",
          "ru": "солипсизм",
          "fa": "خودمحوری/وهم‌گرایی",
          "ipa": "[səlʲɪpˈsʲizm]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Philosophical Definition Patterns",
        "titleFa": "الگوهای تعریف فلسفی",
        "explanation": "تعریف با «есть/представляет собой + ابزار» و شرط با «при условии, что…».",
        "table": [
          {
            "ru": "Знание есть обоснованное истинное мнение.",
            "fa": "دانش، باور راستینِ توجیه‌شده است (есть + ابزار)"
          },
          {
            "ru": "Истина представляет собой соответствие.",
            "fa": "حقیقت همان انطباق است (представлять собой)"
          },
          {
            "ru": "Верификация отличается от фальсификации.",
            "fa": "صدق‌آزمایی با ابطال‌پذیری فرق دارد"
          },
          {
            "ru": "Скептик сомневается в возможности знания.",
            "fa": "شک‌گرا در امکان دانش تردید می‌کند (ژنیتیف)"
          }
        ],
        "examples": [
          {
            "ru": "Рационалисты утверждают существование априорного знания.",
            "fa": "عقل‌گرایان به وجود شناخت پیشینی اعتقاد دارند."
          },
          {
            "ru": "Эмпирики настаивают на опыте.",
            "fa": "تجربه‌گرایان بر تجربه پای می‌فشارند."
          },
          {
            "ru": "Критерий истины — практика.",
            "fa": "معیار حقیقت، عمل است."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Что такое знание по своей сути?",
            "fa": "دانش از آنجهٔ خود چیست؟"
          },
          {
            "speaker": "Б",
            "ru": "Обоснованное истинное мнение.",
            "fa": "باور راستینِ توجیه‌شده."
          },
          {
            "speaker": "А",
            "ru": "Но примеры Геттиера это опровергают.",
            "fa": "اما مثال‌های گتیر آن را باطل می‌کنند."
          },
          {
            "speaker": "Б",
            "ru": "Значит, нужен дополнительный критерий.",
            "fa": "پس معیار دیگری لازم است."
          },
          {
            "speaker": "А",
            "ru": "Корреспондентной теории достаточно?",
            "fa": "نظریهٔ تطابق کافی است؟"
          },
          {
            "speaker": "Б",
            "ru": "Не всегда, когерентность тоже важна.",
            "fa": "همیشه نه، انسجام هم مهم است."
          },
          {
            "speaker": "А",
            "ru": "А как преодолеть скептицизм?",
            "fa": "شک‌گرایی را چگونه پشت سر گذاریم؟"
          },
          {
            "speaker": "Б",
            "ru": "Прагматически: знание работает.",
            "fa": "عمل‌گرایانه: دانش کار می‌کند."
          }
        ]
      }
    },
    {
      "id": "c2l15",
      "title": "Rhetoric and Persuasion",
      "titleFa": "بلاغت و اقناع",
      "level": "C2",
      "unit": "c2-persuasion",
      "vocabulary": [
        {
          "id": "c2l15v1",
          "ru": "аргументация",
          "fa": "استدلال‌پردازی",
          "ipa": "[ərɡʊmʲɪnˈtatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l15v2",
          "ru": "софистика",
          "fa": "مغالطه‌گری",
          "ipa": "[sɐˈfʲistʲɪkə]",
          "category": "nouns"
        },
        {
          "id": "c2l15v3",
          "ru": "логическая ошибка",
          "fa": "مغالطهٔ منطقی",
          "ipa": "[lɐˈɡʲitɕɪskəjə ɐˈʂɨpkə]",
          "category": "phrases"
        },
        {
          "id": "c2l15v4",
          "ru": "аргумент к личности",
          "fa": "مغالطهٔ حملهٔ شخصی",
          "ipa": "[ˈarɡʊmʲɪnt k lʲɪˈnʲitsə]",
          "category": "phrases"
        },
        {
          "id": "c2l15v5",
          "ru": "соломенное чучело",
          "fa": "ترساک/مغالطهٔ پوشالی",
          "ipa": "[sɐlɐˈmʲenːəjə ˈtɕutɕɪlə]",
          "category": "phrases"
        },
        {
          "id": "c2l15v6",
          "ru": "ложная дилемма",
          "fa": "دوراهی نادرست",
          "ipa": "[ˈloʐnəjə dʲɪˈlʲemə]",
          "category": "phrases"
        },
        {
          "id": "c2l15v7",
          "ru": "апелляция к авторитету",
          "fa": "استناد به مرجع",
          "ipa": "[ɐpʲɪˈlʲatsɨjə k ɐftɐˈrʲitʲɪtʊ]",
          "category": "phrases"
        },
        {
          "id": "c2l15v8",
          "ru": "круговая аргументация",
          "fa": "استدلال دوری",
          "ipa": "[krʊɡɐˈvajə ərɡʊmʲɪnˈtatsɨjə]",
          "category": "phrases"
        },
        {
          "id": "c2l15v9",
          "ru": "скользкий склон",
          "fa": "سرازیری لغزنده",
          "ipa": "[ˈskolʲzkʲɪj sklon]",
          "category": "phrases"
        },
        {
          "id": "c2l15v10",
          "ru": "поспешное обобщение",
          "fa": "تعمیم شتاب‌زده",
          "ipa": "[pɐsˈpʲeʂnəjə ɐbɐbˈɕenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l15v11",
          "ru": "ложная причина",
          "fa": "علت نادرست",
          "ipa": "[ˈloʐnəjə prʲɪˈtɕinə]",
          "category": "phrases"
        },
        {
          "id": "c2l15v12",
          "ru": "демагогия",
          "fa": "عوام‌فریبی",
          "ipa": "[dʲɪməɡɐˈɡoɡʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l15v13",
          "ru": "манипуляция",
          "fa": "دست‌کاری ذهنی",
          "ipa": "[mənʲɪpʊˈlʲatsɨjə]",
          "category": "nouns"
        },
        {
          "id": "c2l15v14",
          "ru": "контраргумент",
          "fa": "استدلال مخالف",
          "ipa": "[kɐntrərɡʊˈment]",
          "category": "nouns"
        },
        {
          "id": "c2l15v15",
          "ru": "опровержение",
          "fa": "ابطال/ردّ",
          "ipa": "[ɐprəvʲɪrˈʐenʲɪjə]",
          "category": "nouns"
        },
        {
          "id": "c2l15v16",
          "ru": "убеждение",
          "fa": "باور/اقناع",
          "ipa": "[ʊbʲɪˈʐdʲenʲɪjə]",
          "category": "nouns"
        }
      ],
      "grammar": {
        "title": "Refutation Patterns",
        "titleFa": "الگوهای ابطال",
        "explanation": "ساختار ردّ: данный аргумент содержит ошибку; из этого не следует; это подмена тезиса.",
        "table": [
          {
            "ru": "Этот аргумент содержит логическую ошибку.",
            "fa": "این استدلال مغالطهٔ منطقی دارد"
          },
          {
            "ru": "Из этого не следует данное заключение.",
            "fa": "این نتیجه از آن نمی‌آید"
          },
          {
            "ru": "Здесь подмена тезиса.",
            "fa": "اینجا جایگزینی ادعاست (تبدیل موضوع)"
          },
          {
            "ru": "Это аргумент к личности, а не к делу.",
            "fa": "حمله به شخص است نه به مسئله"
          }
        ],
        "examples": [
          {
            "ru": "Соломенное чучело искажает позицию оппонента.",
            "fa": "ترساک، موضع حریف را تحریف می‌کند."
          },
          {
            "ru": "Ложная дилемма предлагает лишь две крайности.",
            "fa": "دوراهی نادرست فقط دو حد افراط می‌دهد."
          },
          {
            "ru": "Круговая аргументация ничего не доказывает.",
            "fa": "استدلال دوری چیزی ثابت نمی‌کند."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Определите логическую ошибку в аргументе.",
            "fa": "مغالطهٔ منطقی موجود در استدلال را بیابید."
          },
          {
            "speaker": "Б",
            "ru": "Это аргумент к личности, ad hominem.",
            "fa": "این حمله به شخص است، مغالطهٔ شخصی."
          },
          {
            "speaker": "А",
            "ru": "Верно. А в следующем примере?",
            "fa": "درست. در مثال بعدی چه؟"
          },
          {
            "speaker": "Б",
            "ru": "Соломенное чучело — искажение позиции.",
            "fa": "ترساک، یعنی تحریف موضع طرف."
          },
          {
            "speaker": "А",
            "ru": "Как построить сильный контраргумент?",
            "fa": "چگونه استدلال مخالفِ استوار بسازیم؟"
          },
          {
            "speaker": "Б",
            "ru": "Опровергнуть тезис логически, не личность.",
            "fa": "ادعا را منطقی باطل کنیم نه شخص را."
          },
          {
            "speaker": "А",
            "ru": "И избегать собственных ошибок.",
            "fa": "و از مغالطه‌های خود پرهیز کنیم."
          },
          {
            "speaker": "Б",
            "ru": "Иначе это будет чистой софистикой.",
            "fa": "وگرنه این صرفاً مغالطه‌گری است."
          }
        ]
      }
    },
    {
      "id": "c2l16",
      "title": "Language Mastery Review",
      "titleFa": "مرور تسلط زبانی",
      "level": "C2",
      "unit": "c2-mastery",
      "vocabulary": [
        {
          "id": "c2l16v1",
          "ru": "владение языком",
          "fa": "تسلط بر زبان",
          "ipa": "[vlɐˈdʲenʲɪjə jɪˈzɨkəm]",
          "category": "phrases"
        },
        {
          "id": "c2l16v2",
          "ru": "беглость",
          "fa": "روانی کلام",
          "ipa": "[ˈbʲeɡləsʲtʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l16v3",
          "ru": "точность",
          "fa": "دقت",
          "ipa": "[ˈtotɕnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l16v4",
          "ru": "уместность",
          "fa": "به‌جا بودن",
          "ipa": "[ʊmʲɪsˈtnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l16v5",
          "ru": "нюанс",
          "fa": "نکتهٔ ظریف",
          "ipa": "[nʊˈans]",
          "category": "nouns"
        },
        {
          "id": "c2l16v6",
          "ru": "идиоматичность",
          "fa": "اصطلاحی بودن",
          "ipa": "[ɪdʲɪəmɐˈtʲitɕnəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l16v7",
          "ru": "стилистический регистр",
          "fa": "رجیستر سبکی",
          "ipa": "[stʲɪlʲɪsˈtʲitɕɪskʲɪj rʲɪˈɡʲistr]",
          "category": "phrases"
        },
        {
          "id": "c2l16v8",
          "ru": "функциональный стиль",
          "fa": "سبک کارکردی",
          "ipa": "[fʊnktɕɪəˈnalʲnɨj stʲilʲ]",
          "category": "phrases"
        },
        {
          "id": "c2l16v9",
          "ru": "дискурсивная компетенция",
          "fa": "صلاحیت گفتمانی",
          "ipa": "[dʲɪsˈkursʲɪvnəjə kəmpʲɪˈtʲentsɨjə]",
          "category": "phrases"
        },
        {
          "id": "c2l16v10",
          "ru": "межкультурная коммуникация",
          "fa": "ارتباط بین‌فرهنگی",
          "ipa": "[mʲɪjkʊlʲˈturnəjə kəmʊnʲɪkˈatsɨjə]",
          "category": "phrases"
        },
        {
          "id": "c2l16v11",
          "ru": "автономное владение",
          "fa": "تسلط خودمختار",
          "ipa": "[ɐvtɐˈnomnəjə vlɐˈdʲenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l16v12",
          "ru": "спонтанность",
          "fa": "خودانگیختگی",
          "ipa": "[spɐnˈtanəstʲ]",
          "category": "nouns"
        },
        {
          "id": "c2l16v13",
          "ru": "связность текста",
          "fa": "پیوستگی متن",
          "ipa": "[svʲaznəstʲ ˈtekstə]",
          "category": "phrases"
        },
        {
          "id": "c2l16v14",
          "ru": "логика изложения",
          "fa": "نظم بیان",
          "ipa": "[ˈloɡʲɪkə ɪzlɐˈʐenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l16v15",
          "ru": "оттенки значения",
          "fa": "سایه‌های معنا",
          "ipa": "[ɐtˈtʲenkʲɪ znɐˈtɕenʲɪjə]",
          "category": "phrases"
        },
        {
          "id": "c2l16v16",
          "ru": "свобода самовыражения",
          "fa": "آزادی بیان خلاق",
          "ipa": "[svɐˈbodə səmvɨrɐˈʒenʲɪjə]",
          "category": "phrases"
        }
      ],
      "grammar": {
        "title": "Register Shifting",
        "titleFa": "جابه‌جایی سطح رسمی",
        "explanation": "توانایی C2 یعنی تغییر سبک: разговорный → нейтральный → официальный → научный.",
        "table": [
          {
            "ru": "Давай посмотрим на это дело.",
            "fa": "خودمانی: بیا به این کار نگاه کنیم"
          },
          {
            "ru": "Прошу вас рассмотреть этот вопрос.",
            "fa": "خنثی: خواهش می‌کنم این پرسش را بررسی کنید"
          },
          {
            "ru": "Настоятельно рекомендуем изучить данный аспект.",
            "fa": "رسمی: اکیداً توصیه می‌شود این جنبه بررسی شود"
          },
          {
            "ru": "Целесообразно проанализировать указанный феномен.",
            "fa": "علمی: تحلیل پدیدهٔ مذکور شایسته است"
          }
        ],
        "examples": [
          {
            "ru": "Владение нюансами передаёт тончайшие оттенки.",
            "fa": "تسلط بر ظرافت‌ها، دقیق‌ترین سایه‌ها را منتقل می‌کند."
          },
          {
            "ru": "Идиоматичность речи показывает глубокое знание.",
            "fa": "اصطلاحی بودن گفتار، دانش ژرف را نشان می‌دهد."
          },
          {
            "ru": "Дискурсивная компетенция включает связность текста.",
            "fa": "صلاحیت گفتمانی، پیوستگی متن را در بر می‌گیرد."
          }
        ]
      },
      "dialogue": {
        "lines": [
          {
            "speaker": "А",
            "ru": "Опишите ваш уровень владения русским.",
            "fa": "سطح تسلط خود را بر زبان روسی توصیف کنید."
          },
          {
            "speaker": "Б",
            "ru": "Достиг автономного владения с беглостью.",
            "fa": "به تسلط خودمختار همراه با روانی رسیده‌ام."
          },
          {
            "speaker": "А",
            "ru": "Какие аспекты развиты наиболее сильно?",
            "fa": "کدام جنبه‌ها را بسیار قوی‌تر توسعه داده‌اید؟"
          },
          {
            "speaker": "Б",
            "ru": "Дискурсивная и межкультурная компетенции.",
            "fa": "صلاحیت گفتمانی و بین‌فرهنگی."
          },
          {
            "speaker": "А",
            "ru": "Можете варьировать стилистический регистр?",
            "fa": "می‌توانید سبک رسمی را تغییر دهید؟"
          },
          {
            "speaker": "Б",
            "ru": "Да, от разговорного до научного стиля.",
            "fa": "بله، از سبک محاوره تا سبک علمی."
          },
          {
            "speaker": "А",
            "ru": "А как насчёт идиоматичности речи?",
            "fa": "دربارهٔ اصطلاحی بودن گفتار چه؟"
          },
          {
            "speaker": "Б",
            "ru": "Улавливаю тончайшие оттенки значения.",
            "fa": "دقیق‌ترین سایه‌های معنا را می‌فهمم."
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
