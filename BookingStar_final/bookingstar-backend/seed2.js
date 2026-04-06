require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('./models/Event');
const Hotel = require('./models/Hotel');
const Movie = require('./models/Movie');
const Restaurant = require('./models/Restaurant');

const events = [
  {
    category: "sports",
    title: "Barys — Avangard",
    subtitle: "KHL · Регулярный чемпионат",
    date: "2025-04-12",
    time: "19:30",
    venue: "Barys Arena",
    address: "пр. Туран, 57, Астана",
    city: "Астана",
    price: 4500,
    priceMax: 28000,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1400&q=80",
    description: "Легендарное противостояние «Барыса» и омского «Авангарда» — хоккейный матч, который нельзя пропустить. «Барыс» борется за место в плей-офф КХЛ. Горячая атмосфера, 12 000 болельщиков и два сильнейших состава.",
    tags: ["Хоккей", "КХЛ", "Barys Arena"],
    seatsTotal: 12000,
    seatsLeft: 3240,
    sections: [
      { name: "Трибуна A", price: 4500,  color: "#3B82F6", available: 1500, total: 1500 },
      { name: "Трибуна B", price: 6800,  color: "#8B5CF6", available: 1200, total: 1200 },
      { name: "VIP-ложи",  price: 28000, color: "#F59E0B", available: 540,  total: 540  }
    ]
  },
  {
    category: "sports",
    title: "Barys — Dinamo Riga",
    subtitle: "KHL · Плей-офф · 1/4 финала",
    date: "2025-04-19",
    time: "18:00",
    venue: "Barys Arena",
    address: "пр. Туран, 57, Астана",
    city: "Астана",
    price: 6000,
    priceMax: 35000,
    image: "https://images.unsplash.com/photo-1515703407324-5f753afd8be8?w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1515703407324-5f753afd8be8?w=1400&q=80",
    description: "Плей-офф КХЛ — «Барыс» встречает «Динамо Рига» в борьбе за полуфинал. Каждый гол на вес золота. Поддержи свою команду вживую! Арена вместимостью 12 000 зрителей будет переполнена — бронируй заранее.",
    tags: ["Хоккей", "КХЛ", "Плей-офф"],
    seatsTotal: 12000,
    seatsLeft: 1890,
    sections: [
      { name: "Трибуна A", price: 6000,  color: "#3B82F6", available: 900,  total: 1500 },
      { name: "Трибуна B", price: 9500,  color: "#8B5CF6", available: 750,  total: 1200 },
      { name: "VIP-ложи",  price: 35000, color: "#F59E0B", available: 240,  total: 540  }
    ]
  },
  {
    category: "concert",
    title: "Dimash World Tour: Astana",
    subtitle: "Сольный концерт · Мировое турне 2025",
    date: "2025-05-03",
    time: "20:00",
    venue: "Astana Arena",
    address: "ул. Туран, 57/1, Астана",
    city: "Астана",
    price: 15000,
    priceMax: 120000,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1400&q=80",
    description: "Казахстанский певец с феноменальным диапазоном голоса возвращается домой в рамках мирового турне 2025. Dimash Kudaibergen выступит на главной арене страны. 30 000 зрителей, грандиозное световое шоу и эксклюзивная программа.",
    tags: ["Концерт", "Димаш", "Astana Arena", "Мировое турне"],
    seatsTotal: 30000,
    seatsLeft: 8500,
    sections: [
      { name: "Фан-зона (стоячие)",   price: 15000,  color: "#10B981", available: 5000, total: 8000  },
      { name: "Трибуна",              price: 28000,  color: "#3B82F6", available: 2800, total: 12000 },
      { name: "Партер (сидячие)",     price: 55000,  color: "#8B5CF6", available: 600,  total: 6000  },
      { name: "VIP Platinum",         price: 120000, color: "#F59E0B", available: 100,  total: 500   }
    ]
  },
  {
    category: "concert",
    title: "Massive Attack: Mezzanine XXV",
    subtitle: "Электронная музыка · Тур в честь 25-летия альбома",
    date: "2025-05-17",
    time: "21:00",
    venue: "Barys Arena",
    address: "пр. Туран, 57, Астана",
    city: "Астана",
    price: 18000,
    priceMax: 85000,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80",
    heroImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1400&q=80",
    description: "Легенды трип-хопа Massive Attack привозят в Астану своё культовое шоу в честь 25-летия альбома Mezzanine. Незабываемое аудиовизуальное путешествие с треками Angel, Teardrop и Risingson живьём.",
    tags: ["Концерт", "Электронная музыка", "Трип-хоп", "Barys Arena"],
    seatsTotal: 12000,
    seatsLeft: 4200,
    sections: [
      { name: "Стоячий партер",       price: 18000, color: "#10B981", available: 2500, total: 4000 },
      { name: "Сидячая трибуна",      price: 32000, color: "#3B82F6", available: 1400, total: 5000 },
      { name: "Премиум сектор",       price: 55000, color: "#8B5CF6", available: 250,  total: 2000 },
      { name: "VIP",                  price: 85000, color: "#F59E0B", available: 50,   total: 500  }
    ]
  }
];

const hotels = [
  {
    name: "The Ritz-Carlton Astana",
    stars: 5,
    rating: 9.4,
    location: "пр. Дипломатический, 3",
    city: "Астана",
    tagline: "Легендарная роскошь в сердце столицы",
    description: "Флагманский отель Астаны в здании «Пирамиды знаний». Бассейн с видом на EXPO, спа на 2 500 кв.м, ресторан с авторской кухней.",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Парковка", "Завтрак", "Спа", "Бассейн", "Фитнес", "Ресторан", "Бар"],
    rooms: [
      { type: "Стандарт",       price: 45000,  available: 10, total: 10, size: "32 кв.м",  beds: "2 односпальных" },
      { type: "Делюкс",         price: 68000,  available: 10, total: 10, size: "45 кв.м",  beds: "Двуспальная" },
      { type: "Люкс",           price: 120000, available: 10, total: 10, size: "68 кв.м",  beds: "Кинг-сайз" },
      { type: "Премиум люкс",   price: 185000, available: 10, total: 10, size: "95 кв.м",  beds: "Кинг-сайз + диван" },
      { type: "Суперлюкс",      price: 280000, available: 10, total: 10, size: "150 кв.м", beds: "Кинг-сайз" },
      { type: "Президентский",  price: 550000, available: 10, total: 10, size: "320 кв.м", beds: "Кинг-сайз" }
    ]
  },
  {
    name: "Hilton Astana",
    stars: 5,
    rating: 9.1,
    location: "пр. Достык, 2",
    city: "Астана",
    tagline: "Современный комфорт в центре города",
    description: "Отель в 30-этажной башне с панорамным видом на Байтерек. Конференц-залы, Executive Lounge, инфинити-бассейн на крыше.",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Парковка", "Завтрак", "Бассейн", "Фитнес", "Ресторан", "Консьерж"],
    rooms: [
      { type: "Стандарт",       price: 38000,  available: 10, total: 10, size: "30 кв.м",  beds: "2 односпальных" },
      { type: "Делюкс",         price: 58000,  available: 10, total: 10, size: "42 кв.м",  beds: "Двуспальная" },
      { type: "Люкс",           price: 98000,  available: 10, total: 10, size: "62 кв.м",  beds: "Кинг-сайз" },
      { type: "Премиум люкс",   price: 155000, available: 10, total: 10, size: "88 кв.м",  beds: "Кинг-сайз" },
      { type: "Суперлюкс",      price: 240000, available: 10, total: 10, size: "135 кв.м", beds: "Кинг-сайз" },
      { type: "Исполнительный", price: 420000, available: 10, total: 10, size: "280 кв.м", beds: "Кинг-сайз" }
    ]
  },
  {
    name: "Rixos President Astana",
    stars: 5,
    rating: 9.0,
    location: "пр. Абылай хана, 2",
    city: "Астана",
    tagline: "Турецкое гостеприимство в казахской столице",
    description: "Величественный отель в стиле неоклассицизма рядом с Акордой. Аквапарк, хаммам, семейные апартаменты.",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=800&q=80",
      "https://images.unsplash.com/photo-1549294413-26f195471a28?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Парковка", "Завтрак", "Аквапарк", "Хаммам", "Фитнес", "5 ресторанов"],
    rooms: [
      { type: "Стандарт",       price: 42000,  available: 10, total: 10, size: "34 кв.м",  beds: "2 односпальных" },
      { type: "Делюкс",         price: 65000,  available: 10, total: 10, size: "48 кв.м",  beds: "Двуспальная" },
      { type: "Люкс",           price: 110000, available: 10, total: 10, size: "70 кв.м",  beds: "Кинг-сайз" },
      { type: "Семейный люкс",  price: 165000, available: 10, total: 10, size: "110 кв.м", beds: "2 кинг-сайз" },
      { type: "Суперлюкс",      price: 260000, available: 10, total: 10, size: "145 кв.м", beds: "Кинг-сайз" },
      { type: "Президентский",  price: 500000, available: 10, total: 10, size: "300 кв.м", beds: "Кинг-сайз" }
    ]
  },
  {
    name: "Hotel Kazakhstan",
    stars: 4,
    rating: 8.5,
    location: "ул. Бейбитшилик, 57",
    city: "Астана",
    tagline: "Казахстанское гостеприимство с историей",
    description: "Знаковый отель, открытый в 1977 году и полностью реновированный. Центр города, вид на площадь Республики, конференц-залы.",
    images: [
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80",
      "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Парковка", "Завтрак", "Фитнес", "Ресторан", "Конференц-зал", "Бизнес-центр"],
    rooms: [
      { type: "Стандарт",       price: 22000, available: 10, total: 10, size: "28 кв.м",  beds: "2 односпальных" },
      { type: "Улучшенный",     price: 32000, available: 10, total: 10, size: "35 кв.м",  beds: "Двуспальная" },
      { type: "Делюкс",         price: 48000, available: 10, total: 10, size: "45 кв.м",  beds: "Кинг-сайз" },
      { type: "Бизнес люкс",    price: 75000, available: 10, total: 10, size: "65 кв.м",  beds: "Кинг-сайз" },
      { type: "Люкс",           price: 120000,available: 10, total: 10, size: "90 кв.м",  beds: "Кинг-сайз + диван" },
      { type: "Апартаменты",    price: 180000,available: 10, total: 10, size: "160 кв.м", beds: "2 кинг-сайз" }
    ]
  },
  {
    name: "Ramada by Wyndham Astana",
    stars: 4,
    rating: 8.2,
    location: "пр. Сарыарка, 28",
    city: "Астана",
    tagline: "Комфорт и стиль для деловых путешественников",
    description: "Современный бизнес-отель рядом с аэропортом и деловым центром. Конференц-залы вместимостью до 500 человек, трансфер 24/7.",
    images: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80",
      "https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Парковка", "Завтрак", "Фитнес", "Бизнес-центр", "Трансфер", "Ресторан"],
    rooms: [
      { type: "Стандарт",        price: 18000, available: 10, total: 10, size: "26 кв.м",  beds: "2 односпальных" },
      { type: "Улучшенный",      price: 26000, available: 10, total: 10, size: "32 кв.м",  beds: "Двуспальная" },
      { type: "Бизнес",          price: 38000, available: 10, total: 10, size: "40 кв.м",  beds: "Кинг-сайз" },
      { type: "Джуниор сьют",    price: 58000, available: 10, total: 10, size: "55 кв.м",  beds: "Кинг-сайз" },
      { type: "Сьют",            price: 90000, available: 10, total: 10, size: "80 кв.м",  beds: "Кинг-сайз + диван" },
      { type: "Панорамный сьют", price: 140000,available: 10, total: 10, size: "120 кв.м", beds: "Кинг-сайз" }
    ]
  }
];

const seedDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected. Seeding partially...');
  
  await Event.deleteMany({});
  await Event.insertMany(events);
  
  await Hotel.deleteMany({});
  await Hotel.insertMany(hotels);
  
  console.log('Partial seeding done.');
  mongoose.connection.close();
};

seedDB();
