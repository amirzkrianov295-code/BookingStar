require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const Restaurant = require('./models/Restaurant');

const movies = [
  {
    title: "Дюна: Часть вторая",
    genre: "Фантастика / Приключения",
    rating: 8.5,
    duration: "166 мин",
    year: 2024,
    poster: "https://upload.wikimedia.org/wikipedia/ru/6/61/%D0%94%D1%8E%D0%BD%D0%B0_%E2%80%94_%D0%A7%D0%B0%D1%81%D1%82%D1%8C_%D0%B2%D1%82%D0%BE%D1%80%D0%B0%D1%8F_%28%D0%BF%D0%BE%D1%81%D1%82%D0%B5%D1%80%29.jpg",
    backdrop: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&q=80",
    description: "Пол Атрейдес объединяется с фременами в войне против Дома Харконненов, защищая великий план, который его мать ему предназначила.",
    price: 3500,
    ageRating: "16+",
    director: "Дени Вильнёв",
    cast: ["Тимоти Шаламе", "Зендая", "Ребекка Фергюсон"],
    cinemas: [
      {
        name: "Kinopark 8 IMAX",
        address: "ТРЦ Хан Шатыр, пр. Туран, 37",
        sessions: [
          { time: "09:30", label: "Утренний", hall: "IMAX Зал 1", seats: 120, available: 95 },
          { time: "13:00", label: "Дневной",  hall: "IMAX Зал 1", seats: 120, available: 72 },
          { time: "19:45", label: "Вечерний", hall: "IMAX Зал 1", seats: 120, available: 30 }
        ]
      },
      {
        name: "Lumiera Cinema",
        address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 3", seats: 80, available: 60 },
          { time: "14:30", label: "Дневной",  hall: "Зал 3", seats: 80, available: 45 },
          { time: "20:00", label: "Вечерний", hall: "Зал 3", seats: 80, available: 12 }
        ]
      },
      {
        name: "Cinemax Expo",
        address: "EXPO, пр. Мангилик Ел, 55",
        sessions: [
          { time: "11:00", label: "Утренний", hall: "Зал 5", seats: 90, available: 78 },
          { time: "15:00", label: "Дневной",  hall: "Зал 5", seats: 90, available: 50 },
          { time: "21:00", label: "Вечерний", hall: "Зал 5", seats: 90, available: 20 }
        ]
      },
      {
        name: "Bekmambetov Cinema",
        address: "ул. Кенесары, 40",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "Зал 2", seats: 70, available: 55 },
          { time: "16:00", label: "Дневной",  hall: "Зал 2", seats: 70, available: 35 },
          { time: "20:30", label: "Вечерний", hall: "Зал 2", seats: 70, available: 10 }
        ]
      },
      {
        name: "Forum Cinema",
        address: "ТРЦ Forum Astana, ул. Достык, 5",
        sessions: [
          { time: "09:00", label: "Утренний", hall: "Зал 1", seats: 100, available: 85 },
          { time: "13:30", label: "Дневной",  hall: "Зал 1", seats: 100, available: 60 },
          { time: "19:00", label: "Вечерний", hall: "Зал 1", seats: 100, available: 25 }
        ]
      }
    ]
  },
  {
    title: "Оппенгеймер",
    genre: "Биография / Драма",
    rating: 9.0,
    duration: "180 мин",
    year: 2023,
    poster: "https://avatars.mds.yandex.net/get-kinopoisk-image/4486454/c5292109-642c-4ab0-894a-cc304e1bcec4/600x900",
    backdrop: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&q=80",
    description: "История отца атомной бомбы, его внутренних противоречий и последствий величайшего открытия человечества.",
    price: 3200,
    ageRating: "16+",
    director: "Кристофер Нолан",
    cast: ["Киллиан Мёрфи", "Эмили Блант", "Мэтт Дэймон"],
    cinemas: [
      {
        name: "Kinopark 8 IMAX",
        address: "ТРЦ Хан Шатыр, пр. Туран, 37",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "IMAX Зал 2", seats: 120, available: 100 },
          { time: "14:00", label: "Дневной",  hall: "IMAX Зал 2", seats: 120, available: 80 },
          { time: "18:30", label: "Вечерний", hall: "IMAX Зал 2", seats: 120, available: 40 }
        ]
      },
      {
        name: "Lumiera Cinema",
        address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1",
        sessions: [
          { time: "11:30", label: "Утренний", hall: "Зал 1", seats: 80, available: 65 },
          { time: "15:30", label: "Дневной",  hall: "Зал 1", seats: 80, available: 40 },
          { time: "20:00", label: "Вечерний", hall: "Зал 1", seats: 80, available: 18 }
        ]
      },
      {
        name: "Cinemax Expo",
        address: "EXPO, пр. Мангилик Ел, 55",
        sessions: [
          { time: "10:00", label: "Утренний", hall: "Зал 2", seats: 90, available: 70 },
          { time: "14:30", label: "Дневной",  hall: "Зал 2", seats: 90, available: 55 },
          { time: "19:00", label: "Вечерний", hall: "Зал 2", seats: 90, available: 22 }
        ]
      },
      {
        name: "Bekmambetov Cinema",
        address: "ул. Кенесары, 40",
        sessions: [
          { time: "09:30", label: "Утренний", hall: "Зал 3", seats: 70, available: 58 },
          { time: "13:00", label: "Дневной",  hall: "Зал 3", seats: 70, available: 42 },
          { time: "17:30", label: "Вечерний", hall: "Зал 3", seats: 70, available: 15 }
        ]
      },
      {
        name: "Forum Cinema",
        address: "ТРЦ Forum Astana, ул. Достык, 5",
        sessions: [
          { time: "10:30", label: "Утренний", hall: "Зал 4", seats: 100, available: 88 },
          { time: "15:00", label: "Дневной",  hall: "Зал 4", seats: 100, available: 66 },
          { time: "20:30", label: "Вечерний", hall: "Зал 4", seats: 100, available: 30 }
        ]
      }
    ]
  },
  {
    title: "Прошлые жизни",
    genre: "Мелодрама",
    rating: 7.9,
    duration: "106 мин",
    year: 2023,
    poster: "https://upload.wikimedia.org/wikipedia/ru/3/3d/%D0%9F%D1%80%D0%BE%D1%88%D0%BB%D1%8B%D0%B5_%D0%B6%D0%B8%D0%B7%D0%BD%D0%B8.webp",
    backdrop: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80",
    description: "Нора и Хэ Сон встречаются после 20 лет разлуки. История о любви, выборе и о том, кем мы могли бы быть.",
    price: 2800,
    ageRating: "12+",
    director: "Селин Сон",
    cast: ["Гreta Ли", "Тео Ю", "Джон Мэги"],
    cinemas: [
      { name: "Kinopark 8 IMAX",      address: "ТРЦ Хан Шатыр, пр. Туран, 37",          sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 3", seats: 80, available: 70 }, { time: "14:00", label: "Дневной", hall: "Зал 3", seats: 80, available: 50 }, { time: "18:00", label: "Вечерний", hall: "Зал 3", seats: 80, available: 25 }] },
      { name: "Lumiera Cinema",        address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1",    sessions: [{ time: "11:00", label: "Утренний", hall: "Зал 2", seats: 80, available: 60 }, { time: "15:00", label: "Дневной", hall: "Зал 2", seats: 80, available: 40 }, { time: "19:00", label: "Вечерний", hall: "Зал 2", seats: 80, available: 20 }] },
      { name: "Cinemax Expo",          address: "EXPO, пр. Мангилик Ел, 55",              sessions: [{ time: "10:30", label: "Утренний", hall: "Зал 4", seats: 90, available: 75 }, { time: "14:30", label: "Дневной", hall: "Зал 4", seats: 90, available: 55 }, { time: "20:00", label: "Вечерний", hall: "Зал 4", seats: 90, available: 18 }] },
      { name: "Bekmambetov Cinema",    address: "ул. Кенесары, 40",                       sessions: [{ time: "09:00", label: "Утренний", hall: "Зал 1", seats: 70, available: 62 }, { time: "13:30", label: "Дневной", hall: "Зал 1", seats: 70, available: 44 }, { time: "17:00", label: "Вечерний", hall: "Зал 1", seats: 70, available: 12 }] },
      { name: "Forum Cinema",          address: "ТРЦ Forum Astana, ул. Достык, 5",        sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 2", seats: 100, available: 90 }, { time: "14:00", label: "Дневной", hall: "Зал 2", seats: 100, available: 70 }, { time: "19:30", label: "Вечерний", hall: "Зал 2", seats: 100, available: 35 }] }
    ]
  },
  {
    title: "Анатомия падения",
    genre: "Триллер / Драма",
    rating: 7.8,
    duration: "152 мин",
    year: 2023,
    poster: "https://upload.wikimedia.org/wikipedia/ru/0/00/%D0%90%D0%BD%D0%B0%D1%82%D0%BE%D0%BC%D0%B8%D1%8F_%D0%BF%D0%B0%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F.jpeg",
    backdrop: "https://images.unsplash.com/photo-1488372759477-a7f4aa078cb6?w=1200&q=80",
    description: "Женщину обвиняют в убийстве мужа. Единственный свидетель — их сын-подросток.",
    price: 3000,
    ageRating: "18+",
    director: "Жюстин Трие",
    cast: ["Сандра Хюллер", "Суан Ардо"],
    cinemas: [
      { name: "Kinopark 8 IMAX",   address: "ТРЦ Хан Шатыр, пр. Туран, 37",       sessions: [{ time: "10:30", label: "Утренний", hall: "Зал 4", seats: 80, available: 68 }, { time: "15:00", label: "Дневной", hall: "Зал 4", seats: 80, available: 45 }, { time: "20:00", label: "Вечерний", hall: "Зал 4", seats: 80, available: 22 }] },
      { name: "Lumiera Cinema",     address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1", sessions: [{ time: "11:00", label: "Утренний", hall: "Зал 4", seats: 80, available: 70 }, { time: "15:30", label: "Дневной", hall: "Зал 4", seats: 80, available: 48 }, { time: "20:30", label: "Вечерний", hall: "Зал 4", seats: 80, available: 15 }] },
      { name: "Cinemax Expo",       address: "EXPO, пр. Мангилик Ел, 55",           sessions: [{ time: "09:30", label: "Утренний", hall: "Зал 1", seats: 90, available: 80 }, { time: "14:00", label: "Дневной", hall: "Зал 1", seats: 90, available: 60 }, { time: "19:30", label: "Вечерний", hall: "Зал 1", seats: 90, available: 28 }] },
      { name: "Bekmambetov Cinema", address: "ул. Кенесары, 40",                    sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 4", seats: 70, available: 58 }, { time: "14:30", label: "Дневной", hall: "Зал 4", seats: 70, available: 40 }, { time: "19:00", label: "Вечерний", hall: "Зал 4", seats: 70, available: 18 }] },
      { name: "Forum Cinema",       address: "ТРЦ Forum Astana, ул. Достык, 5",     sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 3", seats: 100, available: 88 }, { time: "14:30", label: "Дневной", hall: "Зал 3", seats: 100, available: 65 }, { time: "19:00", label: "Вечерний", hall: "Зал 3", seats: 100, available: 32 }] }
    ]
  },
  {
    title: "Зона интересов",
    genre: "Драма / История",
    rating: 7.6,
    duration: "105 мин",
    year: 2023,
    poster: "https://upload.wikimedia.org/wikipedia/ru/3/3e/%D0%97%D0%BE%D0%BD%D0%B0_%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D0%BE%D0%B2_%28%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%29.webp",
    backdrop: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=80",
    description: "Семья коменданта Освенцима живёт в доме рядом с лагерем, наслаждаясь идиллической жизнью.",
    price: 2900,
    ageRating: "18+",
    director: "Джонатан Глейзер",
    cast: ["Кристиан Фридель", "Сандра Хюллер"],
    cinemas: [
      { name: "Kinopark 8 IMAX",   address: "ТРЦ Хан Шатыр, пр. Туран, 37",       sessions: [{ time: "11:00", label: "Утренний", hall: "Зал 5", seats: 80, available: 72 }, { time: "15:30", label: "Дневной", hall: "Зал 5", seats: 80, available: 55 }, { time: "20:00", label: "Вечерний", hall: "Зал 5", seats: 80, available: 30 }] },
      { name: "Lumiera Cinema",     address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1", sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 5", seats: 80, available: 68 }, { time: "14:00", label: "Дневной", hall: "Зал 5", seats: 80, available: 50 }, { time: "19:30", label: "Вечерний", hall: "Зал 5", seats: 80, available: 22 }] },
      { name: "Cinemax Expo",       address: "EXPO, пр. Мангилик Ел, 55",           sessions: [{ time: "10:30", label: "Утренний", hall: "Зал 3", seats: 90, available: 82 }, { time: "14:30", label: "Дневной", hall: "Зал 3", seats: 90, available: 60 }, { time: "20:30", label: "Вечерний", hall: "Зал 3", seats: 90, available: 25 }] },
      { name: "Bekmambetov Cinema", address: "ул. Кенесары, 40",                    sessions: [{ time: "09:30", label: "Утренний", hall: "Зал 2", seats: 70, available: 60 }, { time: "13:30", label: "Дневной", hall: "Зал 2", seats: 70, available: 45 }, { time: "18:00", label: "Вечерний", hall: "Зал 2", seats: 70, available: 18 }] },
      { name: "Forum Cinema",       address: "ТРЦ Forum Astana, ул. Достык, 5",     sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 5", seats: 100, available: 90 }, { time: "15:00", label: "Дневной", hall: "Зал 5", seats: 100, available: 72 }, { time: "20:00", label: "Вечерний", hall: "Зал 5", seats: 100, available: 38 }] }
    ]
  },
  {
    title: "Бедные-несчастные",
    genre: "Комедия / Фэнтези",
    rating: 8.0,
    duration: "141 мин",
    year: 2023,
    poster: "https://upload.wikimedia.org/wikipedia/ru/d/d3/%D0%91%D0%B5%D0%B4%D0%BD%D1%8B%D0%B5-%D0%BD%D0%B5%D1%81%D1%87%D0%B0%D1%81%D1%82%D0%BD%D1%8B%D0%B5.jpeg",
    backdrop: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=1200&q=80",
    description: "Белла Бакстер — молодая женщина с мозгом ребёнка — отправляется в путешествие по Европе, открывая для себя мир.",
    price: 3100,
    ageRating: "18+",
    director: "Йоргос Лантимос",
    cast: ["Эмма Стоун", "Марк Руффало", "Уиллем Дефо"],
    cinemas: [
      { name: "Kinopark 8 IMAX",   address: "ТРЦ Хан Шатыр, пр. Туран, 37",       sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 6", seats: 80, available: 65 }, { time: "14:30", label: "Дневной", hall: "Зал 6", seats: 80, available: 48 }, { time: "19:00", label: "Вечерний", hall: "Зал 6", seats: 80, available: 20 }] },
      { name: "Lumiera Cinema",     address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1", sessions: [{ time: "11:30", label: "Утренний", hall: "Зал 6", seats: 80, available: 70 }, { time: "16:00", label: "Дневной", hall: "Зал 6", seats: 80, available: 52 }, { time: "20:30", label: "Вечерний", hall: "Зал 6", seats: 80, available: 18 }] },
      { name: "Cinemax Expo",       address: "EXPO, пр. Мангилик Ел, 55",           sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 6", seats: 90, available: 78 }, { time: "14:00", label: "Дневной", hall: "Зал 6", seats: 90, available: 58 }, { time: "18:30", label: "Вечерний", hall: "Зал 6", seats: 90, available: 24 }] },
      { name: "Bekmambetov Cinema", address: "ул. Кенесары, 40",                    sessions: [{ time: "10:30", label: "Утренний", hall: "Зал 5", seats: 70, available: 62 }, { time: "15:00", label: "Дневной", hall: "Зал 5", seats: 70, available: 44 }, { time: "20:00", label: "Вечерний", hall: "Зал 5", seats: 70, available: 16 }] },
      { name: "Forum Cinema",       address: "ТРЦ Forum Astana, ул. Достык, 5",     sessions: [{ time: "09:30", label: "Утренний", hall: "Зал 6", seats: 100, available: 88 }, { time: "14:00", label: "Дневной", hall: "Зал 6", seats: 100, available: 68 }, { time: "19:30", label: "Вечерний", hall: "Зал 6", seats: 100, available: 35 }] }
    ]
  },
  {
    title: "Мастер и Маргарита",
    genre: "Фэнтези / Драма",
    rating: 7.7,
    duration: "158 мин",
    year: 2024,
    poster: "https://avatars.mds.yandex.net/get-kinopoisk-image/10671465/b5540f06-e7bf-418b-9f94-07e5a31a68ca/600x900",
    backdrop: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1200&q=80",
    description: "Экранизация культового романа Булгакова о визите дьявола в советскую Москву и вечной любви Мастера и Маргариты.",
    price: 3300,
    ageRating: "16+",
    director: "Михаил Локшин",
    cast: ["Аугуст Диль", "Юлия Снигирь", "Евгений Цыганов"],
    cinemas: [
      { name: "Kinopark 8 IMAX",   address: "ТРЦ Хан Шатыр, пр. Туран, 37",       sessions: [{ time: "09:30", label: "Утренний", hall: "Зал 7", seats: 80, available: 72 }, { time: "14:00", label: "Дневной", hall: "Зал 7", seats: 80, available: 55 }, { time: "19:30", label: "Вечерний", hall: "Зал 7", seats: 80, available: 28 }] },
      { name: "Lumiera Cinema",     address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1", sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 7", seats: 80, available: 68 }, { time: "14:30", label: "Дневной", hall: "Зал 7", seats: 80, available: 50 }, { time: "20:00", label: "Вечерний", hall: "Зал 7", seats: 80, available: 20 }] },
      { name: "Cinemax Expo",       address: "EXPO, пр. Мангилик Ел, 55",           sessions: [{ time: "11:00", label: "Утренний", hall: "Зал 7", seats: 90, available: 80 }, { time: "15:30", label: "Дневной", hall: "Зал 7", seats: 90, available: 62 }, { time: "20:30", label: "Вечерний", hall: "Зал 7", seats: 90, available: 30 }] },
      { name: "Bekmambetov Cinema", address: "ул. Кенесары, 40",                    sessions: [{ time: "09:00", label: "Утренний", hall: "Зал 6", seats: 70, available: 60 }, { time: "13:00", label: "Дневной", hall: "Зал 6", seats: 70, available: 45 }, { time: "18:00", label: "Вечерний", hall: "Зал 6", seats: 70, available: 15 }] },
      { name: "Forum Cinema",       address: "ТРЦ Forum Astana, ул. Достык, 5",     sessions: [{ time: "10:30", label: "Утренний", hall: "Зал 7", seats: 100, available: 90 }, { time: "15:00", label: "Дневной", hall: "Зал 7", seats: 100, available: 72 }, { time: "20:00", label: "Вечерний", hall: "Зал 7", seats: 100, available: 40 }] }
    ]
  },
  {
    title: "Гладиатор II",
    genre: "Боевик / История",
    rating: 7.2,
    duration: "148 мин",
    year: 2024,
    poster: "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=600&q=80",
    backdrop: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=1200&q=80",
    description: "Продолжение эпической саги о Риме. Новый герой встаёт на арену Колизея, чтобы изменить судьбу империи.",
    price: 3600,
    ageRating: "16+",
    director: "Ридли Скотт",
    cast: ["Пол Мескал", "Педро Паскаль", "Дензел Вашингтон"],
    cinemas: [
      { name: "Kinopark 8 IMAX",   address: "ТРЦ Хан Шатыр, пр. Туран, 37",       sessions: [{ time: "10:00", label: "Утренний", hall: "IMAX Зал 3", seats: 120, available: 98 }, { time: "14:30", label: "Дневной", hall: "IMAX Зал 3", seats: 120, available: 70 }, { time: "19:00", label: "Вечерний", hall: "IMAX Зал 3", seats: 120, available: 35 }] },
      { name: "Lumiera Cinema",     address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1", sessions: [{ time: "11:00", label: "Утренний", hall: "Зал 8", seats: 80, available: 72 }, { time: "15:30", label: "Дневной", hall: "Зал 8", seats: 80, available: 55 }, { time: "20:00", label: "Вечерний", hall: "Зал 8", seats: 80, available: 22 }] },
      { name: "Cinemax Expo",       address: "EXPO, пр. Мангилик Ел, 55",           sessions: [{ time: "10:30", label: "Утренний", hall: "Зал 8", seats: 90, available: 82 }, { time: "15:00", label: "Дневной", hall: "Зал 8", seats: 90, available: 65 }, { time: "20:30", label: "Вечерний", hall: "Зал 8", seats: 90, available: 28 }] },
      { name: "Bekmambetov Cinema", address: "ул. Кенесары, 40",                    sessions: [{ time: "09:30", label: "Утренний", hall: "Зал 7", seats: 70, available: 62 }, { time: "14:00", label: "Дневной", hall: "Зал 7", seats: 70, available: 48 }, { time: "19:00", label: "Вечерний", hall: "Зал 7", seats: 70, available: 20 }] },
      { name: "Forum Cinema",       address: "ТРЦ Forum Astana, ул. Достык, 5",     sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 8", seats: 100, available: 92 }, { time: "14:30", label: "Дневной", hall: "Зал 8", seats: 100, available: 75 }, { time: "19:30", label: "Вечерний", hall: "Зал 8", seats: 100, available: 38 }] }
    ]
  },
  {
    title: "Субстанция",
    genre: "Ужасы / Фантастика",
    rating: 7.3,
    duration: "141 мин",
    year: 2024,
    poster: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600&q=80",
    backdrop: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1200&q=80",
    description: "Стареющая звезда использует загадочное вещество, создающее молодую копию её самой. Но у каждой медали есть оборотная сторона.",
    price: 2900,
    ageRating: "18+",
    director: "Корали Фаржа",
    cast: ["Деми Мур", "Маргарет Куолли", "Деннис Куэйд"],
    cinemas: [
      { name: "Kinopark 8 IMAX",   address: "ТРЦ Хан Шатыр, пр. Туран, 37",       sessions: [{ time: "10:30", label: "Утренний", hall: "Зал 8", seats: 80, available: 70 }, { time: "15:00", label: "Дневной", hall: "Зал 8", seats: 80, available: 52 }, { time: "20:30", label: "Вечерний", hall: "Зал 8", seats: 80, available: 25 }] },
      { name: "Lumiera Cinema",     address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1", sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 9", seats: 80, available: 65 }, { time: "14:30", label: "Дневной", hall: "Зал 9", seats: 80, available: 48 }, { time: "19:30", label: "Вечерний", hall: "Зал 9", seats: 80, available: 18 }] },
      { name: "Cinemax Expo",       address: "EXPO, пр. Мангилик Ел, 55",           sessions: [{ time: "11:30", label: "Утренний", hall: "Зал 9", seats: 90, available: 80 }, { time: "16:00", label: "Дневной", hall: "Зал 9", seats: 90, available: 60 }, { time: "21:00", label: "Вечерний", hall: "Зал 9", seats: 90, available: 22 }] },
      { name: "Bekmambetov Cinema", address: "ул. Кенесары, 40",                    sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 8", seats: 70, available: 60 }, { time: "15:30", label: "Дневной", hall: "Зал 8", seats: 70, available: 45 }, { time: "20:00", label: "Вечерний", hall: "Зал 8", seats: 70, available: 15 }] },
      { name: "Forum Cinema",       address: "ТРЦ Forum Astana, ул. Достык, 5",     sessions: [{ time: "09:30", label: "Утренний", hall: "Зал 9", seats: 100, available: 88 }, { time: "14:00", label: "Дневной", hall: "Зал 9", seats: 100, available: 68 }, { time: "19:00", label: "Вечерний", hall: "Зал 9", seats: 100, available: 32 }] }
    ]
  },
  {
    title: "Конклав",
    genre: "Триллер / Драма",
    rating: 7.5,
    duration: "120 мин",
    year: 2024,
    poster: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&q=80",
    backdrop: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80",
    description: "Один из самых сокровенных ритуалов мира — выборы нового Папы Римского — превращается в смертельно опасное противостояние.",
    price: 3000,
    ageRating: "12+",
    director: "Эдвард Бергер",
    cast: ["Ральф Файнс", "Стэнли Туччи", "Изабелла Росселлини"],
    cinemas: [
      { name: "Kinopark 8 IMAX",   address: "ТРЦ Хан Шатыр, пр. Туран, 37",       sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 9", seats: 80, available: 72 }, { time: "14:00", label: "Дневной", hall: "Зал 9", seats: 80, available: 56 }, { time: "19:30", label: "Вечерний", hall: "Зал 9", seats: 80, available: 30 }] },
      { name: "Lumiera Cinema",     address: "ТРЦ Mega Silk Way, пр. Сарыарка, 1", sessions: [{ time: "11:00", label: "Утренний", hall: "Зал 10", seats: 80, available: 70 }, { time: "15:00", label: "Дневной", hall: "Зал 10", seats: 80, available: 52 }, { time: "20:00", label: "Вечерний", hall: "Зал 10", seats: 80, available: 24 }] },
      { name: "Cinemax Expo",       address: "EXPO, пр. Мангилик Ел, 55",           sessions: [{ time: "10:30", label: "Утренний", hall: "Зал 10", seats: 90, available: 82 }, { time: "14:30", label: "Дневной", hall: "Зал 10", seats: 90, available: 62 }, { time: "20:00", label: "Вечерний", hall: "Зал 10", seats: 90, available: 28 }] },
      { name: "Bekmambetov Cinema", address: "ул. Кенесары, 40",                    sessions: [{ time: "09:30", label: "Утренний", hall: "Зал 9", seats: 70, available: 62 }, { time: "14:00", label: "Дневной", hall: "Зал 9", seats: 70, available: 46 }, { time: "18:30", label: "Вечерний", hall: "Зал 9", seats: 70, available: 18 }] },
      { name: "Forum Cinema",       address: "ТРЦ Forum Astana, ул. Достык, 5",     sessions: [{ time: "10:00", label: "Утренний", hall: "Зал 10", seats: 100, available: 90 }, { time: "15:30", label: "Дневной", hall: "Зал 10", seats: 100, available: 74 }, { time: "20:30", label: "Вечерний", hall: "Зал 10", seats: 100, available: 40 }] }
    ]
  }
];

const restaurants = [
  {
    name: "1100 Karaoke & Restaurant",
    cuisine: "Паназиатская / Казахская",
    avgCheck: 8500,
    rating: 9.2,
    address: "пр. Туран, 24, 11 этаж",
    city: "Астана",
    tagline: "Пой. Ешь. Живи",
    description: "Ресторан на 11-м этаже с панорамным видом на ночную Астану. VIP-залы для пения, живая музыка и богатое меню.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=1200&q=80",
    tables: [
      { tableId: "T1", seats: 2,  time: "18:00", available: true },
      { tableId: "T2", seats: 4,  time: "18:00", available: true },
      { tableId: "T3", seats: 6,  time: "19:00", available: true },
      { tableId: "T4", seats: 4,  time: "19:30", available: true },
      { tableId: "T5", seats: 8,  time: "20:00", available: true },
      { tableId: "T6", seats: 2,  time: "20:30", available: true }
    ],
    menu: {
      "Холодные закуски": [
        { name: "Карпаччо из говядины",    price: 2800, description: "С трюфельным маслом и пармезаном" },
        { name: "Тартар из лосося",         price: 3200, description: "С авокадо и икрой тобико" },
        { name: "Плато с сырами",           price: 4500, description: "5 видов сыра, виноград, мёд, крекеры" },
        { name: "Ассорти сашими",           price: 5200, description: "Лосось, тунец, дорадо, гребешок" },
        { name: "Бастурма с лепёшкой",      price: 1800, description: "Казахская вяленая говядина" }
      ],
      "Горячее": [
        { name: "Бешбармак классический",   price: 4200,  description: "Конина, баранина, нарын, сорпа" },
        { name: "Томагавк-стейк",           price: 12500, description: "600г, соус демиглас, картофель гратен" },
        { name: "Морской окунь на гриле",   price: 5800,  description: "С соусом из шафрана и овощами" },
        { name: "Утка конфи",               price: 6200,  description: "С вишнёвым соусом и пюре из пастернака" },
        { name: "Паста с трюфелем",         price: 3800,  description: "Тальятелле, летний трюфель, пармезан" }
      ],
      "Напитки": [
        { name: "Коктейль «Астана»",        price: 1800, description: "Авторский коктейль с саке и юзу" },
        { name: "Мохито с базиликом",       price: 1600, description: "Белый ром, базилик, лайм" },
        { name: "Свежевыжатый сок",         price: 900,  description: "Апельсин, грейпфрут или яблоко" },
        { name: "Чай казахский",            price: 600,  description: "С молоком и лепёшкой баурсак" },
        { name: "Минеральная вода",         price: 400,  description: "Borjomi или Evian, 0.5л" }
      ]
    }
  },
  {
    name: "Mozhem Restaurant",
    cuisine: "Европейская / Fusion",
    avgCheck: 6500,
    rating: 9.0,
    address: "ул. Кенесары, 40",
    city: "Астана",
    tagline: "Всё возможно",
    description: "Авторская кухня от шеф-повара Антона Кима. Открытая кухня, уютные кабинки, лучший бранч в Астане по выходным.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1200&q=80",
    tables: [
      { tableId: "T1", seats: 2,  time: "18:00", available: true },
      { tableId: "T2", seats: 2,  time: "18:30", available: true },
      { tableId: "T3", seats: 4,  time: "19:00", available: true },
      { tableId: "T4", seats: 4,  time: "19:30", available: true },
      { tableId: "T5", seats: 6,  time: "20:00", available: true },
      { tableId: "T6", seats: 8,  time: "20:30", available: true }
    ],
    menu: {
      "Закуски": [
        { name: "Крудите с хумусом",         price: 1800, description: "Свежие овощи, домашний хумус, питта" },
        { name: "Брускетта с рикоттой",      price: 1500, description: "Томаты конкасе, базиликовое масло" },
        { name: "Тартар из говядины",        price: 3500, description: "С каперсами, желтком и горчицей дижон" },
        { name: "Гребешок с горошком",       price: 4200, description: "Морской гребешок, крем-пюре из горошка" },
        { name: "Суп мисо с тофу",           price: 1200, description: "Классический японский суп" }
      ],
      "Основные блюда": [
        { name: "Рибай на кости",            price: 9800,  description: "400г, зелёное масло, кукуруза гриль" },
        { name: "Лосось с мисо",             price: 5500,  description: "Филе лосося, мисо-глазурь, эдамаме" },
        { name: "Ризотто с грибами",         price: 3800,  description: "Арборио, белые грибы, трюфельное масло" },
        { name: "Куриное бедро конфи",       price: 4200,  description: "С печёным чесноком и гратеном" },
        { name: "Паста карбонара",           price: 2900,  description: "Спагетти, панчетта, яйцо, пармезан" }
      ],
      "Напитки": [
        { name: "Авторский лимонад",         price: 1200, description: "Клубника, базилик, лимон" },
        { name: "Эспрессо",                  price: 700,  description: "Двойной шот арабики" },
        { name: "Матча латте",               price: 1100, description: "Японский чай маття с молоком" },
        { name: "Сангрия белая",             price: 1600, description: "Белое вино, персик, мята" },
        { name: "Вода с огурцом",            price: 400,  description: "Детокс-вода, 0.5л" }
      ]
    }
  },
  {
    name: "Nauryz Ethno Restaurant",
    cuisine: "Казахская / Центральноазиатская",
    avgCheck: 5500,
    rating: 8.8,
    address: "пр. Республики, 5",
    city: "Астана",
    tagline: "Вкус степи в сердце столицы",
    description: "Аутентичный казахский ресторан в юрте-ресторане площадью 800 кв.м. Живая домбра каждый вечер, традиционные казахские блюда.",
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
    tables: [
      { tableId: "T1", seats: 4,  time: "18:00", available: true },
      { tableId: "T2", seats: 6,  time: "18:00", available: true },
      { tableId: "T3", seats: 8,  time: "19:00", available: true },
      { tableId: "T4", seats: 10, time: "19:00", available: true },
      { tableId: "T5", seats: 4,  time: "20:00", available: true },
      { tableId: "T6", seats: 6,  time: "20:30", available: true }
    ],
    menu: {
      "Традиционные закуски": [
        { name: "Казы с луком",              price: 2200, description: "Конская колбаса, домашние маринованные огурцы" },
        { name: "Жент",                      price: 800,  description: "Традиционное казахское угощение из проса" },
        { name: "Курт",                      price: 600,  description: "Сухой кисломолочный продукт" },
        { name: "Самса с бараниной",         price: 1200, description: "Слоёная самса из тандыра, 3 штуки" },
        { name: "Чак-чак",                   price: 900,  description: "Медовое казахское лакомство" }
      ],
      "Основные блюда": [
        { name: "Бешбармак Гранд",           price: 5500,  description: "Конина + баранина + нарын + сорпа в чаше" },
        { name: "Куырдак",                   price: 3800,  description: "Жареные субпродукты с картофелем" },
        { name: "Манты",                     price: 2400,  description: "10 штук с бараниной и луком, со сметаной" },
        { name: "Шашлык из баранины",        price: 4500,  description: "1 кг, маринованный в специях" },
        { name: "Плов по-казахски",          price: 3200,  description: "С бараниной, морковью и изюмом" }
      ],
      "Напитки": [
        { name: "Кумыс",                     price: 700,  description: "Традиционный кисломолочный напиток из кобыльего молока" },
        { name: "Шубат",                     price: 800,  description: "Кисломолочный напиток из верблюжьего молока" },
        { name: "Чай по-казахски",           price: 500,  description: "С молоком, баурсаками и ак-нан" },
        { name: "Квас домашний",             price: 600,  description: "Холодный квас на ржаном хлебе" },
        { name: "Компот из сухофруктов",     price: 400,  description: "Яблоко, слива, курага, изюм" }
      ]
    }
  }
];

const seedDB2 = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected. Seeding partially 2...');
  
  await Movie.deleteMany({});
  await Movie.insertMany(movies);
  
  await Restaurant.deleteMany({});
  await Restaurant.insertMany(restaurants);
  
  console.log('Partial seeding 2 done.');
  mongoose.connection.close();
};

seedDB2();
