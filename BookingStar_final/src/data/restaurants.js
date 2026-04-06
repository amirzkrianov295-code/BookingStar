export const restaurants = [
  {
    id: 1,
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
      { id: "T1", seats: 2, time: "18:00" }, { id: "T2", seats: 4, time: "18:00" },
      { id: "T3", seats: 6, time: "19:00" }, { id: "T4", seats: 4, time: "19:30" },
      { id: "T5", seats: 8, time: "20:00" }, { id: "T6", seats: 2, time: "20:30" },
    ],
    menu: {
      "Холодные закуски": [
        { id: "c1", name: "Карпаччо из говядины", price: 2800, description: "С трюфельным маслом и пармезаном" },
        { id: "c2", name: "Тартар из лосося", price: 3200, description: "С авокадо и икрой тобико" },
        { id: "c3", name: "Плато с сырами", price: 4500, description: "5 видов сыра, виноград, мёд, крекеры" },
        { id: "c4", name: "Ассорти сэашими", price: 5200, description: "Лосось, тунец, дорадо, гребешок" },
        { id: "c5", name: "Бастурма с лепёшкой", price: 1800, description: "Казахская вяленая говядина" },
      ],
      "Горячее": [
        { id: "h1", name: "Бешбармак классический", price: 4200, description: "Конина, баранина, нарын, сорпа" },
        { id: "h2", name: "Томагавк-стейк", price: 12500, description: "600г, соус демиглас, картофель гратен" },
        { id: "h3", name: "Морской окунь на гриле", price: 5800, description: "С соусом из шафрана и овощами" },
        { id: "h4", name: "Утка конфи", price: 6200, description: "С вишнёвым соусом и пюре из пастернака" },
        { id: "h5", name: "Паста с трюфелем", price: 3800, description: "Тальятелле, летний трюфель, пармезан" },
      ],
      "Напитки": [
        { id: "d1", name: "Коктейль «Астана»", price: 1800, description: "Авторский коктейль с саке и юзу" },
        { id: "d2", name: "Мохито с базиликом", price: 1600, description: "Белый ром, базилик, лайм" },
        { id: "d3", name: "Свежевыжатый сок", price: 900, description: "Апельсин, грейпфрут или яблоко" },
        { id: "d4", name: "Чай казахский", price: 600, description: "С молоком и лепёшкой баурсак" },
        { id: "d5", name: "Минеральная вода", price: 400, description: "Borjomi или Evian, 0.5л" },
      ]
    }
  },
  {
    id: 2,
    name: "Mozhem Restaurant",
    cuisine: "Европейская / Fusion",
    avgCheck: 6500,
    rating: 9.0,
    address: "ул. Кенесары, 40",
    city: "Астана",
    tagline: "Можем всё — и это правда",
    description: "Трендовый ресторан с открытой кухней и сезонным меню от шеф-повара Алмаса Нуркенова. Популярен у молодёжи и бизнес-класса.",
    image: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&q=80",
    tables: [
      { id: "T1", seats: 2, time: "12:00" }, { id: "T2", seats: 2, time: "13:00" },
      { id: "T3", seats: 4, time: "13:30" }, { id: "T4", seats: 4, time: "19:00" },
      { id: "T5", seats: 6, time: "19:30" }, { id: "T6", seats: 8, time: "20:00" },
    ],
    menu: {
      "Холодные закуски": [
        { id: "c1", name: "Брускетты с томатами", price: 1400, description: "Томаты конкасе, базиль, страчателла" },
        { id: "c2", name: "Салат «Mozhem»", price: 2400, description: "Рукола, груша, горгонзола, орехи" },
        { id: "c3", name: "Крудите с хумусом", price: 1800, description: "Сезонные овощи, хумус домашний" },
        { id: "c4", name: "Seviche из тигровых креветок", price: 3600, description: "Маринад из лайма и чили" },
        { id: "c5", name: "Яйцо пашот с трюфелем", price: 2200, description: "На тосте бриошь, трюфельное масло" },
      ],
      "Горячее": [
        { id: "h1", name: "Рибай на углях", price: 8900, description: "350г, соус блю чиз, картофель фри" },
        { id: "h2", name: "Лосось на мисо", price: 5400, description: "200г, эдамаме, юдзу соус" },
        { id: "h3", name: "Цыплёнок тандури", price: 3800, description: "Полупорция, чатни из манго" },
        { id: "h4", name: "Ризотто с белыми грибами", price: 4200, description: "Пармезан, трюфельное масло" },
        { id: "h5", name: "Баранья корейка", price: 7200, description: "3 котлетки, соус чимичурри" },
      ],
      "Напитки": [
        { id: "d1", name: "Нат. вино «Orange»", price: 2200, description: "Бокал, грузинская амбра" },
        { id: "d2", name: "Craft-пиво", price: 1200, description: "Местная варня, светлое или тёмное" },
        { id: "d3", name: "Комбуча домашняя", price: 850, description: "Имбирь-лимон или малина-мята" },
        { id: "d4", name: "Матча латте", price: 950, description: "Церемониальная матча, овсяное молоко" },
        { id: "d5", name: "Лимонад «Летний»", price: 700, description: "Огурец, мята, лимон" },
      ]
    }
  },
  {
    id: 3,
    name: "Nomad Kitchen",
    cuisine: "Казахская авторская",
    avgCheck: 4500,
    rating: 8.8,
    address: "пр. Мангілік Ел, 8",
    city: "Астана",
    tagline: "Степь на тарелке",
    description: "Гастрономическая интерпретация казахской кухни. Деревянный интерьер в стиле юрты, живые музыканты с домброй по пятницам.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    coverImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
    tables: [
      { id: "T1", seats: 4, time: "12:00" }, { id: "T2", seats: 4, time: "13:00" },
      { id: "T3", seats: 6, time: "14:00" }, { id: "T4", seats: 8, time: "18:00" },
      { id: "T5", seats: 4, time: "19:00" }, { id: "T6", seats: 10, time: "20:00" },
    ],
    menu: {
      "Холодные закуски": [
        { id: "c1", name: "Шужык домашний", price: 2200, description: "Конская колбаса с луком-акатом" },
        { id: "c2", name: "Курт ассорти", price: 1200, description: "3 вида сушёного творога" },
        { id: "c3", name: "Салат «Степной»", price: 1800, description: "Конина, редька, лук, зелень" },
        { id: "c4", name: "Копчёная баранина", price: 2800, description: "Холодного копчения, горчица" },
        { id: "c5", name: "Куырдак", price: 2400, description: "Жареные субпродукты, лук-шалот" },
      ],
      "Горячее": [
        { id: "h1", name: "Бешбармак «Номад»", price: 5200, description: "Конина, баранина, нарын тонкий, сорпа" },
        { id: "h2", name: "Плов «Астана»", price: 2800, description: "Баранина, морковь, чеснок, нут" },
        { id: "h3", name: "Казы на мангале", price: 4200, description: "Конская колбаса, печёные овощи" },
        { id: "h4", name: "Сорпа с наурызкоком", price: 1800, description: "Бульон из баранины, лапша, зелень" },
        { id: "h5", name: "Куырдак авторский", price: 3200, description: "Печень, сердце, почки, лук" },
      ],
      "Напитки": [
        { id: "d1", name: "Кумыс", price: 800, description: "Натуральный, 0.3л" },
        { id: "d2", name: "Шубат", price: 900, description: "Верблюжий кефир, 0.3л" },
        { id: "d3", name: "Чай «Номад»", price: 700, description: "Чёрный с молоком, чабрецом и бадьяном" },
        { id: "d4", name: "Айран домашний", price: 600, description: "Свежий, 0.3л" },
        { id: "d5", name: "Квас хлебный", price: 500, description: "Домашний, 0.5л" },
      ]
    }
  }
];
