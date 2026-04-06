require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const Hotel = require('./models/Hotel');
const Restaurant = require('./models/Restaurant');

// ─── Additional Movies ────────────────────────────────────────────────────────
const additionalMovies = [
  {
    title: "Дюна: Пророчество",
    genre: "Фантастика / Драма",
    rating: 8.1,
    duration: "145 мин",
    year: 2024,
    poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80",
    backdrop: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&q=80",
    description: "Предыстория мира Дюны — история сестёр Бене Гессерит, которые противостоят загадочной тёмной силе, угрожающей будущему человечества.",
    price: 3400,
    ageRating: "16+",
    director: "Дианна Адлер",
    cast: ["Эмили Уотсон", "Трэвис Фиммель", "Манн Ядав"],
    cinemas: [
      {
        name: "Kinopark 8 IMAX",
        address: "ТРЦ Хан Шатыр, пр. Туран, 37",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "IMAX Зал 1", seats: 120, available: 88 },
          { time: "14:30", label: "Дневной", hall: "IMAX Зал 1", seats: 120, available: 60 },
          { time: "20:00", label: "Вечерний", hall: "IMAX Зал 1", seats: 120, available: 22 }
        ]
      },
      {
        name: "Lumiera Cinema",
        address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1",
        sessions: [
          { time: "11:00", label: "Утренний", hall: "Зал 2", seats: 80, available: 65 },
          { time: "15:30", label: "Дневной", hall: "Зал 2", seats: 80, available: 40 },
          { time: "21:00", label: "Вечерний", hall: "Зал 2", seats: 80, available: 10 }
        ]
      },
      {
        name: "Cinemax Expo",
        address: "EXPO, пр. Мангилик Ел, 55",
        sessions: [
          { time: "09:30", label: "Утренний", hall: "Зал 3", seats: 90, available: 75 },
          { time: "13:30", label: "Дневной", hall: "Зал 3", seats: 90, available: 52 },
          { time: "19:30", label: "Вечерний", hall: "Зал 3", seats: 90, available: 18 }
        ]
      },
      {
        name: "Bekmambetov Cinema",
        address: "ул. Кенесары, 40",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "Зал 1", seats: 70, available: 58 },
          { time: "16:00", label: "Дневной", hall: "Зал 1", seats: 70, available: 36 },
          { time: "20:30", label: "Вечерний", hall: "Зал 1", seats: 70, available: 12 }
        ]
      },
      {
        name: "Forum Cinema",
        address: "ТРЦ Forum Astana, ул. Достык, 5",
        sessions: [
          { time: "09:00", label: "Утренний", hall: "Зал 4", seats: 100, available: 88 },
          { time: "13:00", label: "Дневной", hall: "Зал 4", seats: 100, available: 63 },
          { time: "18:30", label: "Вечерний", hall: "Зал 4", seats: 100, available: 30 }
        ]
      },
      {
        name: "Showcase Cinema Astana",
        address: "ТРЦ Keruen, пр. Сейфуллина, 3",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 2", seats: 85, available: 70 },
          { time: "14:00", label: "Дневной", hall: "Зал 2", seats: 85, available: 45 },
          { time: "20:00", label: "Вечерний", hall: "Зал 2", seats: 85, available: 15 }
        ]
      }
    ]
  },
  {
    title: "Чужой: Ромул",
    genre: "Ужасы / Фантастика",
    rating: 7.4,
    duration: "119 мин",
    year: 2024,
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80",
    backdrop: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1200&q=80",
    description: "Молодые колонисты на заброшенной космической станции сталкиваются с самым страшным видом во вселенной. Новая глава в легендарной франшизе.",
    price: 3200,
    ageRating: "18+",
    director: "Фед Альварес",
    cast: ["Кейли Спейни", "Дэвид Джонссон", "Арчи Рено"],
    cinemas: [
      {
        name: "Kinopark 8 IMAX",
        address: "ТРЦ Хан Шатыр, пр. Туран, 37",
        sessions: [
          { time: "11:00", label: "Утренний", hall: "Зал 2", seats: 120, available: 100 },
          { time: "15:00", label: "Дневной", hall: "Зал 2", seats: 120, available: 75 },
          { time: "21:30", label: "Вечерний", hall: "Зал 2", seats: 120, available: 35 }
        ]
      },
      {
        name: "Lumiera Cinema",
        address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "Зал 3", seats: 80, available: 68 },
          { time: "14:30", label: "Дневной", hall: "Зал 3", seats: 80, available: 50 },
          { time: "20:30", label: "Вечерний", hall: "Зал 3", seats: 80, available: 20 }
        ]
      },
      {
        name: "Forum Cinema",
        address: "ТРЦ Forum Astana, ул. Достык, 5",
        sessions: [
          { time: "09:30", label: "Утренний", hall: "Зал 2", seats: 100, available: 90 },
          { time: "13:30", label: "Дневной", hall: "Зал 2", seats: 100, available: 70 },
          { time: "19:00", label: "Вечерний", hall: "Зал 2", seats: 100, available: 28 }
        ]
      },
      {
        name: "Showcase Cinema Astana",
        address: "ТРЦ Keruen, пр. Сейфуллина, 3",
        sessions: [
          { time: "11:30", label: "Утренний", hall: "Зал 1", seats: 85, available: 72 },
          { time: "16:30", label: "Дневной", hall: "Зал 1", seats: 85, available: 45 },
          { time: "21:00", label: "Вечерний", hall: "Зал 1", seats: 85, available: 15 }
        ]
      },
      {
        name: "Cinemax Expo",
        address: "EXPO, пр. Мангилик Ел, 55",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 5", seats: 90, available: 80 },
          { time: "15:00", label: "Дневной", hall: "Зал 5", seats: 90, available: 58 },
          { time: "20:00", label: "Вечерний", hall: "Зал 5", seats: 90, available: 22 }
        ]
      },
      {
        name: "Bekmambetov Cinema",
        address: "ул. Кенесары, 40",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 3", seats: 70, available: 62 },
          { time: "14:00", label: "Дневной", hall: "Зал 3", seats: 70, available: 40 },
          { time: "18:00", label: "Вечерний", hall: "Зал 3", seats: 70, available: 14 }
        ]
      }
    ]
  },
  {
    title: "Хищник: Бэдлэндс",
    genre: "Боевик / Фантастика",
    rating: 7.1,
    duration: "126 мин",
    year: 2024,
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80",
    backdrop: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=1200&q=80",
    description: "В постапокалиптическом будущем девушка-охотница встречает легендарного Хищника — начинается жестокая борьба за выживание среди руин цивилизации.",
    price: 3100,
    ageRating: "18+",
    director: "Дэн Трахтенберг",
    cast: ["Эмма Корин", "Дэ-хён Лю", "Брэндон Скьянарди"],
    cinemas: [
      {
        name: "Kinopark 8 IMAX",
        address: "ТРЦ Хан Шатыр, пр. Туран, 37",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "IMAX Зал 2", seats: 120, available: 95 },
          { time: "14:00", label: "Дневной", hall: "IMAX Зал 2", seats: 120, available: 68 },
          { time: "19:30", label: "Вечерний", hall: "IMAX Зал 2", seats: 120, available: 32 }
        ]
      },
      {
        name: "Showcase Cinema Astana",
        address: "ТРЦ Keruen, пр. Сейфуллина, 3",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 3", seats: 85, available: 70 },
          { time: "15:00", label: "Дневной", hall: "Зал 3", seats: 85, available: 48 },
          { time: "20:30", label: "Вечерний", hall: "Зал 3", seats: 85, available: 18 }
        ]
      },
      {
        name: "Lumiera Cinema",
        address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1",
        sessions: [
          { time: "11:00", label: "Утренний", hall: "Зал 4", seats: 80, available: 65 },
          { time: "16:00", label: "Дневной", hall: "Зал 4", seats: 80, available: 45 },
          { time: "21:00", label: "Вечерний", hall: "Зал 4", seats: 80, available: 12 }
        ]
      },
      {
        name: "Forum Cinema",
        address: "ТРЦ Forum Astana, ул. Достык, 5",
        sessions: [
          { time: "09:00", label: "Утренний", hall: "Зал 5", seats: 100, available: 85 },
          { time: "13:00", label: "Дневной", hall: "Зал 5", seats: 100, available: 62 },
          { time: "18:30", label: "Вечерний", hall: "Зал 5", seats: 100, available: 28 }
        ]
      },
      {
        name: "Cinemax Expo",
        address: "EXPO, пр. Мангилик Ел, 55",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "Зал 2", seats: 90, available: 78 },
          { time: "15:30", label: "Дневной", hall: "Зал 2", seats: 90, available: 55 },
          { time: "20:30", label: "Вечерний", hall: "Зал 2", seats: 90, available: 20 }
        ]
      },
      {
        name: "Bekmambetov Cinema",
        address: "ул. Кенесары, 40",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 2", seats: 70, available: 60 },
          { time: "14:30", label: "Дневной", hall: "Зал 2", seats: 70, available: 42 },
          { time: "19:00", label: "Вечерний", hall: "Зал 2", seats: 70, available: 16 }
        ]
      }
    ]
  },
  {
    title: "Внутри мозга (Inside Out 2)",
    genre: "Анимация / Комедия",
    rating: 7.8,
    duration: "100 мин",
    year: 2024,
    poster: "https://images.unsplash.com/photo-1620428268482-cf1851a36764?w=600&q=80",
    backdrop: "https://images.unsplash.com/photo-1573455494060-c5595004fb6c?w=1200&q=80",
    description: "Райли стала подростком, и в её голове появились новые эмоции. Радость, Грусть и команда должны найти общий язык с Тревогой и её друзьями.",
    price: 2500,
    ageRating: "0+",
    director: "Келси Манн",
    cast: ["Эми Полер", "Майя Хоук", "Лиза Лапира"],
    cinemas: [
      {
        name: "Kinopark 8 IMAX",
        address: "ТРЦ Хан Шатыр, пр. Туран, 37",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 3", seats: 120, available: 90 },
          { time: "13:30", label: "Дневной", hall: "Зал 3", seats: 120, available: 72 },
          { time: "17:00", label: "Вечерний", hall: "Зал 3", seats: 120, available: 45 }
        ]
      },
      {
        name: "Lumiera Cinema",
        address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "Зал 5", seats: 80, available: 72 },
          { time: "14:00", label: "Дневной", hall: "Зал 5", seats: 80, available: 58 },
          { time: "18:00", label: "Вечерний", hall: "Зал 5", seats: 80, available: 35 }
        ]
      },
      {
        name: "Showcase Cinema Astana",
        address: "ТРЦ Keruen, пр. Сейфуллина, 3",
        sessions: [
          { time: "09:30", label: "Утренний", hall: "Зал 4", seats: 85, available: 78 },
          { time: "12:30", label: "Дневной", hall: "Зал 4", seats: 85, available: 62 },
          { time: "16:00", label: "Вечерний", hall: "Зал 4", seats: 85, available: 40 }
        ]
      },
      {
        name: "Forum Cinema",
        address: "ТРЦ Forum Astana, ул. Достык, 5",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 1", seats: 100, available: 92 },
          { time: "13:00", label: "Дневной", hall: "Зал 1", seats: 100, available: 78 },
          { time: "16:30", label: "Вечерний", hall: "Зал 1", seats: 100, available: 50 }
        ]
      },
      {
        name: "Cinemax Expo",
        address: "EXPO, пр. Мангилик Ел, 55",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 1", seats: 90, available: 85 },
          { time: "13:00", label: "Дневной", hall: "Зал 1", seats: 90, available: 70 },
          { time: "17:00", label: "Вечерний", hall: "Зал 1", seats: 90, available: 48 }
        ]
      },
      {
        name: "Bekmambetov Cinema",
        address: "ул. Кенесары, 40",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 1", seats: 70, available: 65 },
          { time: "13:00", label: "Дневной", hall: "Зал 1", seats: 70, available: 52 },
          { time: "16:30", label: "Вечерний", hall: "Зал 1", seats: 70, available: 30 }
        ]
      }
    ]
  },
  {
    title: "Моана 2",
    genre: "Анимация / Приключения",
    rating: 7.2,
    duration: "100 мин",
    year: 2024,
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&q=80",
    backdrop: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80",
    description: "Моана отправляется в новое океанское приключение, встречая незнакомые острова и раскрывая тайны своих предков.",
    price: 2600,
    ageRating: "0+",
    director: "Дэйв Деррик мл.",
    cast: ["Аули'и Кравальо", "Дуэйн Джонсон", "Рэйчел Хаус"],
    cinemas: [
      {
        name: "Kinopark 8 IMAX",
        address: "ТРЦ Хан Шатыр, пр. Туран, 37",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 4", seats: 120, available: 95 },
          { time: "12:30", label: "Дневной", hall: "Зал 4", seats: 120, available: 80 },
          { time: "15:00", label: "Вечерний", hall: "Зал 4", seats: 120, available: 55 }
        ]
      },
      {
        name: "Forum Cinema",
        address: "ТРЦ Forum Astana, ул. Достык, 5",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "Зал 6", seats: 100, available: 90 },
          { time: "13:00", label: "Дневной", hall: "Зал 6", seats: 100, available: 75 },
          { time: "16:00", label: "Вечерний", hall: "Зал 6", seats: 100, available: 50 }
        ]
      },
      {
        name: "Showcase Cinema Astana",
        address: "ТРЦ Keruen, пр. Сейфуллина, 3",
        sessions: [
          { time: "09:30", label: "Утренний", hall: "Зал 5", seats: 85, available: 80 },
          { time: "12:00", label: "Дневной", hall: "Зал 5", seats: 85, available: 68 },
          { time: "14:30", label: "Вечерний", hall: "Зал 5", seats: 85, available: 45 }
        ]
      },
      {
        name: "Lumiera Cinema",
        address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 6", seats: 80, available: 75 },
          { time: "12:30", label: "Дневной", hall: "Зал 6", seats: 80, available: 62 },
          { time: "15:30", label: "Вечерний", hall: "Зал 6", seats: 80, available: 40 }
        ]
      },
      {
        name: "Cinemax Expo",
        address: "EXPO, пр. Мангилик Ел, 55",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "Зал 6", seats: 90, available: 85 },
          { time: "13:30", label: "Дневной", hall: "Зал 6", seats: 90, available: 72 },
          { time: "16:30", label: "Вечерний", hall: "Зал 6", seats: 90, available: 48 }
        ]
      },
      {
        name: "Bekmambetov Cinema",
        address: "ул. Кенесары, 40",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 5", seats: 70, available: 65 },
          { time: "12:30", label: "Дневной", hall: "Зал 5", seats: 70, available: 55 },
          { time: "15:00", label: "Вечерний", hall: "Зал 5", seats: 70, available: 35 }
        ]
      }
    ]
  }
];

// ─── Additional Hotels ─────────────────────────────────────────────────────────
const additionalHotels = [
  {
    name: "InterContinental Astana",
    stars: 5,
    rating: 9.2,
    location: "пр. Кабанбай батыра, 12",
    city: "Астана",
    tagline: "Безупречный сервис на берегу Ишима",
    description: "Роскошный отель с видом на реку Ишим. Спа-центр площадью 1800 кв.м, трёхуровневый атриум и авторский ресторан Silk Route.",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
      "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=800&q=80",
      "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800&q=80",
      "https://images.unsplash.com/photo-1517840901100-8179e982acb7?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Парковка", "Завтрак", "Спа", "Бассейн", "Фитнес", "Ресторан", "Консьерж", "Трансфер"],
    rooms: [
      { type: "Делюкс с видом на реку", price: 55000,  available: 10, total: 10, size: "40 кв.м",  beds: "Кинг-сайз" },
      { type: "Клубный номер",          price: 85000,  available: 10, total: 10, size: "52 кв.м",  beds: "Кинг-сайз" },
      { type: "Люкс",                   price: 130000, available: 10, total: 10, size: "72 кв.м",  beds: "Кинг-сайз + диван" },
      { type: "Гранд Люкс",             price: 200000, available: 10, total: 10, size: "110 кв.м", beds: "Кинг-сайз" },
      { type: "Президентский люкс",     price: 480000, available: 10, total: 10, size: "290 кв.м", beds: "Кинг-сайз" }
    ]
  },
  {
    name: "Only Boutique Hotel",
    stars: 4,
    rating: 8.9,
    location: "ул. Иманова, 18",
    city: "Астана",
    tagline: "Бутик-отель в самом центре Астаны",
    description: "Дизайнерский бутик-отель с авторским интерьером и персональным сервисом. Каждый номер — уникальное произведение искусства.",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Завтрак", "Фитнес", "Консьерж", "Барная стойка", "Йога-студия"],
    rooms: [
      { type: "Design Standard", price: 28000, available: 10, total: 10, size: "28 кв.м",  beds: "Двуспальная" },
      { type: "Design Deluxe",   price: 42000, available: 10, total: 10, size: "38 кв.м",  beds: "Кинг-сайз" },
      { type: "Art Suite",       price: 68000, available: 10, total: 10, size: "56 кв.м",  beds: "Кинг-сайз" },
      { type: "Penthouse Suite", price: 120000,available: 10, total: 10, size: "90 кв.м",  beds: "Кинг-сайз" }
    ]
  }
];

// ─── Additional Restaurants ───────────────────────────────────────────────────
const additionalRestaurants = [
  {
    name: "The Smoke BBQ",
    cuisine: "Американская / Барбекю",
    avgCheck: 5500,
    rating: 8.7,
    address: "ул. Жубанова, 10",
    city: "Астана",
    tagline: "Настоящий smoke с Техаса",
    description: "Ресторан с дровяными коптильнями прямо в зале. Брискет, рёбра, тягучий соус и крафтовое пиво. Лучший BBQ в Казахстане.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1200&q=80",
    tables: [
      { tableId: "T1", seats: 4,  time: "18:00", available: true },
      { tableId: "T2", seats: 4,  time: "18:00", available: true },
      { tableId: "T3", seats: 6,  time: "19:00", available: true },
      { tableId: "T4", seats: 8,  time: "19:30", available: true },
      { tableId: "T5", seats: 2,  time: "20:00", available: true },
      { tableId: "T6", seats: 10, time: "20:30", available: true }
    ],
    menu: {
      "Коптильня": [
        { name: "Брискет (говяжья грудинка)", price: 5500, description: "12 часов копчения, 300г, соус BBQ" },
        { name: "Рёбра свиные",               price: 4800, description: "Полная стойка (1кг), сухой маринад" },
        { name: "Pulled Pork",                 price: 3200, description: "Тянутая свинина, бриошь, коул слоу" },
        { name: "Куриные крылья",              price: 2800, description: "1кг, Buffalo или мёд-горчица" }
      ],
      "Бургеры и сэндвичи": [
        { name: "Smash Burger Double",   price: 2200, description: "Двойная котлета смэш, чеддер, пиклы, BBQ" },
        { name: "Brisket Sandwich",      price: 2800, description: "Брискет, халапеньо, маринованный лук" },
        { name: "Chicken Sandwich",      price: 1900, description: "Хрустящая курица, кимчи-майо, авокадо" }
      ],
      "Напитки": [
        { name: "Крафт IPA «Степной»",    price: 1200, description: "Местное крафтовое пиво, 0.5л" },
        { name: "Лимонад «Копчёный»",     price: 800,  description: "Копчёная соль, лимон, розмарин" },
        { name: "Бурбон-колок",           price: 1400, description: "Jim Beam, кола, лёд, лимон" }
      ]
    }
  },
  {
    name: "Sakura Japanese Restaurant",
    cuisine: "Японская / Паназиатская",
    avgCheck: 7000,
    rating: 9.1,
    address: "пр. Достык, 14",
    city: "Астана",
    tagline: "Япония в каждом вкусе",
    description: "Аутентичный японский ресторан с шеф-поваром Хироши Таниaka. Омакасе на 8 персон, суши-бар, традиционные горячие блюда и японские виски.",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    tables: [
      { tableId: "T1", seats: 2,  time: "18:00", available: true },
      { tableId: "T2", seats: 2,  time: "18:30", available: true },
      { tableId: "T3", seats: 4,  time: "19:00", available: true },
      { tableId: "T4", seats: 4,  time: "19:30", available: true },
      { tableId: "T5", seats: 6,  time: "20:00", available: true },
      { tableId: "T6", seats: 8,  time: "20:30", available: true }
    ],
    menu: {
      "Суши и роллы": [
        { name: "Сашими премиум",          price: 5800, description: "Тунец, лосось, палтус, гребешок — 12 шт" },
        { name: "Ролл Dragon",             price: 3200, description: "Угорь, авокадо, икра тобико" },
        { name: "Нигири ассорти",          price: 4200, description: "8 шт: лосось, тунец, креветка, гребешок" },
        { name: "Ролл Philadelphia EX",    price: 2800, description: "Лосось, сливочный сыр, огурец" }
      ],
      "Горячие блюда": [
        { name: "Рамен Тонкоцу",           price: 3400,  description: "Свиной бульон 12ч, яйцо аджитама, чашу" },
        { name: "Тэппаняки из говядины",   price: 7500,  description: "Вагю А4, овощи гриль, соус понзу" },
        { name: "Гюдон (рис с говядиной)", price: 2200,  description: "Маринованная говядина, рис, маринованный имбирь" }
      ],
      "Напитки": [
        { name: "Японский виски Hibiki",   price: 4500, description: "Бленд 17-летней выдержки, 50мл" },
        { name: "Сакэ Junmai Daiginjo",    price: 2800, description: "Холодное/горячее, 180мл" },
        { name: "Матча лате",              price: 900,  description: "Японский маття, молоко овсяное" }
      ]
    }
  }
];

// ─── Seed Function ─────────────────────────────────────────────────────────────
const seedDB4 = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ Connected — adding extra data (seed4)...');

  // Add movies (don't overwrite existing)
  await Movie.insertMany(additionalMovies);
  console.log(`🎬 Added ${additionalMovies.length} new movies`);

  // Add hotels (don't overwrite existing)
  await Hotel.insertMany(additionalHotels);
  console.log(`🏨 Added ${additionalHotels.length} new hotels`);

  // Add restaurants (don't overwrite existing)
  await Restaurant.insertMany(additionalRestaurants);
  console.log(`🍽  Added ${additionalRestaurants.length} new restaurants`);

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  Seed4 Complete ✅');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

  mongoose.connection.close();
};

seedDB4();
