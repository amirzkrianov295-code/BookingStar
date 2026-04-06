export const hotels = [
  {
    id: 1,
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
      { type: "Стандарт", price: 45000, available: 10, size: "32 кв.м", beds: "2 односпальных" },
      { type: "Делюкс", price: 68000, available: 10, size: "45 кв.м", beds: "Двуспальная" },
      { type: "Люкс", price: 120000, available: 10, size: "68 кв.м", beds: "Кинг-сайз" },
      { type: "Премиум люкс", price: 185000, available: 10, size: "95 кв.м", beds: "Кинг-сайз + диван" },
      { type: "Суперлюкс", price: 280000, available: 10, size: "150 кв.м", beds: "Кинг-сайз" },
      { type: "Президентский", price: 550000, available: 10, size: "320 кв.м", beds: "Кинг-сайз" }
    ]
  },
  {
    id: 2,
    name: "Hilton Astana",
    stars: 5,
    rating: 9.1,
    location: "пр. Достык, 2",
    city: "Астана",
    tagline: "Современный комфорт в центре города",
    description: "Отель в 30-этажной башне с панорамным видом на Байтерек. Конференц-залы, ExecutiveLounge, инфинити-бассейн на крыше.",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Парковка", "Завтрак", "Бассейн", "Фитнес", "Ресторан", "Консьерж"],
    rooms: [
      { type: "Стандарт", price: 38000, available: 10, size: "30 кв.м", beds: "2 односпальных" },
      { type: "Делюкс", price: 58000, available: 10, size: "42 кв.м", beds: "Двуспальная" },
      { type: "Люкс", price: 98000, available: 10, size: "62 кв.м", beds: "Кинг-сайз" },
      { type: "Премиум люкс", price: 155000, available: 10, size: "88 кв.м", beds: "Кинг-сайз" },
      { type: "Суперлюкс", price: 240000, available: 10, size: "135 кв.м", beds: "Кинг-сайз" },
      { type: "Исполнительный", price: 420000, available: 10, size: "280 кв.м", beds: "Кинг-сайз" }
    ]
  },
  {
    id: 3,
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
      { type: "Стандарт", price: 42000, available: 10, size: "34 кв.м", beds: "2 односпальных" },
      { type: "Делюкс", price: 65000, available: 10, size: "48 кв.м", beds: "Двуспальная" },
      { type: "Люкс", price: 110000, available: 10, size: "70 кв.м", beds: "Кинг-сайз" },
      { type: "Семейный люкс", price: 165000, available: 10, size: "110 кв.м", beds: "2 кинг-сайз" },
      { type: "Суперлюкс", price: 260000, available: 10, size: "145 кв.м", beds: "Кинг-сайз" },
      { type: "Президентский", price: 500000, available: 10, size: "300 кв.м", beds: "Кинг-сайз" }
    ]
  },
  {
    id: 4,
    name: "Hotel Kazakhstan",
    stars: 4,
    rating: 8.5,
    location: "пр. Достык, 52",
    city: "Астана",
    tagline: "Классика советского величия",
    description: "Легендарный отель в центре Алматы с видом на горы Тянь-Шань. Панорамный ресторан на 26-м этаже, обновлённые номера.",
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80",
      "https://images.unsplash.com/photo-1587985064135-0366536eab42?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Парковка", "Завтрак", "Ресторан", "Фитнес", "Конференц-зал"],
    rooms: [
      { type: "Стандарт", price: 22000, available: 10, size: "28 кв.м", beds: "2 односпальных" },
      { type: "Делюкс", price: 35000, available: 10, size: "38 кв.м", beds: "Двуспальная" },
      { type: "Люкс", price: 62000, available: 10, size: "55 кв.м", beds: "Кинг-сайз" },
      { type: "Люкс панорама", price: 85000, available: 10, size: "65 кв.м", beds: "Кинг-сайз" },
      { type: "Суперлюкс", price: 130000, available: 10, size: "90 кв.м", beds: "Кинг-сайз" },
      { type: "Апартаменты", price: 195000, available: 10, size: "160 кв.м", beds: "Кинг-сайз" }
    ]
  },
  {
    id: 5,
    name: "Wyndham Astana",
    stars: 4,
    rating: 8.3,
    location: "ул. Бейбітшілік, 18",
    city: "Астана",
    tagline: "Деловой комфорт без лишнего",
    description: "Отель для деловых путешественников. Быстрый Wi-Fi, ранний завтрак, трансфер до аэропорта, зоны для работы в номерах.",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80",
      "https://images.unsplash.com/photo-1553653924-39b70295f8da?w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80"
    ],
    amenities: ["Wi-Fi", "Трансфер", "Завтрак", "Ресторан", "Фитнес", "Бизнес-центр"],
    rooms: [
      { type: "Стандарт", price: 18000, available: 10, size: "26 кв.м", beds: "2 односпальных" },
      { type: "Делюкс", price: 28000, available: 10, size: "35 кв.м", beds: "Двуспальная" },
      { type: "Люкс", price: 52000, available: 10, size: "50 кв.м", beds: "Кинг-сайз" },
      { type: "Бизнес люкс", price: 74000, available: 10, size: "65 кв.м", beds: "Кинг-сайз" },
      { type: "Суперлюкс", price: 115000, available: 10, size: "88 кв.м", beds: "Кинг-сайз" },
      { type: "Апартаменты", price: 170000, available: 10, size: "140 кв.м", beds: "Кинг-сайз" }
    ]
  }
];
