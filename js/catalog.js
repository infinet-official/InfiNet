/* ============================================================
   InfiNet (I/NET) — Shared Winter Update Catalog & Snow Engine
   Synchronized 1-to-1 with ZeroX-Server accessory_store.h (RU)
   ============================================================ */

(function () {
    const CATEGORIES = [
        { id: 'all',      label: 'Все',               icon: 'fa-snowflake' },
        { id: 'vip',      label: 'VIP / VIP+',        icon: 'fa-crown' },
        { id: 'weapons',  label: 'Оружия',            icon: 'fa-gun' },
        { id: 'pets',     label: 'Питомцы',           icon: 'fa-paw' },
        { id: 'fpv',      label: 'FPV',               icon: 'fa-jet-fighter-up' },
        { id: 'avatars',  label: 'Аватары',           icon: 'fa-robot' },
        { id: 'hats',     label: 'Шляпы',             icon: 'fa-hat-wizard' },
        { id: 'effects',  label: 'Эффекты',           icon: 'fa-wand-magic-sparkles' },
        { id: 'fishing',  label: 'Рыбалка',           icon: 'fa-fish' },
        { id: 'trails',   label: 'Следы',             icon: 'fa-wind' },
        { id: 'death',    label: 'Смерть',            icon: 'fa-skull' },
        { id: 'spawn',    label: 'Появление',         icon: 'fa-bolt' },
        { id: 'afk',      label: 'АФК-эффекты',       icon: 'fa-moon' },
        { id: 'toys',     label: 'Развлечения',       icon: 'fa-fire' },
        { id: 'other',    label: 'Прочее',            icon: 'fa-shield-halved' }
    ];

    const CAT_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

    // Complete 1-to-1 mirror of ZeroX-Server accessory_store.h (86 active items + VIP / VIP+, all 30 days)
    const CATALOG = [
        // VIP / VIP+
        { key: 'vip',  accessory_id: 0, name: 'VIP Статус',  name_en: 'VIP',  price: 500000,  required_level: 0, duration: '30 days', category: 'vip', badge: 'ХИТ', description: 'VIP на 30 дней. Фарм-бонус: +1 XP и +2$ с тика, ускоренная прокачка.' },
        { key: 'vip+', accessory_id: 0, name: 'VIP+ Статус', name_en: 'VIP+', price: 1000000, required_level: 0, duration: '30 days', category: 'vip', badge: 'ТОП', description: 'VIP+ на 30 дней. Максимальный фарм-бонус: +3 XP и +4$, доступ в VIP+ зоны.' },

        // Pets (Питомцы)
        { key: 'acc_86', accessory_id: 86, name: 'Питомец «Пиксель»', name_en: 'Pixel',      price: 450000, required_level: 24, duration: '30 days', category: 'pets', badge: 'NEW', description: 'Пиксельная змейка + 5 мини-игр в AFK/фризе: Pong, Breakout, Tetris, Invaders и Змейка.' },
        { key: 'acc_80', accessory_id: 80, name: 'Звезда Смерти',     name_en: 'Death Star', price: 320000, required_level: 20, duration: '30 days', category: 'pets', description: 'Боевая сфера на орбите, следующая за тобой.' },
        { key: 'acc_79', accessory_id: 79, name: 'Питомец «Сердце»',  name_en: 'Heart Pet',  price: 220000, required_level: 16, duration: '30 days', category: 'pets', description: 'Крылатое сердце-спутник, летящее рядом с тобой.' },

        // Weapons (Оружия)
        { key: 'acc_87', accessory_id: 87, name: 'Дик-ган',             name_en: 'Dick Gun',        price: 500000, required_level: 25, duration: '30 days', category: 'weapons', badge: 'ТОП', description: 'Легендарный кастом-пистолет с самонаведением и конфетти.' },
        { key: 'acc_46', accessory_id: 46, name: 'Сердечный пистолет',  name_en: 'Heart Gun',       price: 180000, required_level: 14, duration: '30 days', category: 'weapons', description: 'Пистолет стреляет объёмными сердечками.' },
        { key: 'acc_48', accessory_id: 48, name: 'Смешанный пистолет',  name_en: 'Mixed Gun',       price: 180000, required_level: 14, duration: '30 days', category: 'weapons', description: 'Чередующиеся выстрелы сердцами и щитами.' },
        { key: 'acc_40', accessory_id: 40, name: 'Призрачный пистолет', name_en: 'Spooky Gun',      price: 130000, required_level: 11, duration: '30 days', category: 'weapons', description: 'Призрачные выстрелы пистолета.' },
        { key: 'acc_41', accessory_id: 41, name: 'Снежный пистолет',    name_en: 'Snowflake Gun',   price: 130000, required_level: 11, duration: '30 days', category: 'weapons', badge: 'ЗИМА', description: 'Морозные выстрелы снежинками.' },
        { key: 'acc_42', accessory_id: 42, name: 'Звёздный прицел',     name_en: 'Cursor Star Gun', price: 130000, required_level: 11, duration: '30 days', category: 'weapons', description: 'Прицельный указатель + звёздные выстрелы.' },
        { key: 'acc_45', accessory_id: 45, name: 'Звёздный пистолет',   name_en: 'Star Gun',        price: 130000, required_level: 11, duration: '30 days', category: 'weapons', description: 'Выстрелы яркими звёздами.' },
        { key: 'acc_47', accessory_id: 47, name: 'Лазерный пистолет',   name_en: 'Laser Gun',       price: 130000, required_level: 11, duration: '30 days', category: 'weapons', description: 'Чёткий лазерный выстрел вместо обычной пули.' },
        { key: 'acc_43', accessory_id: 43, name: 'Пистолет-прицел',     name_en: 'Cursor Gun',      price: 90000,  required_level: 8,  duration: '30 days', category: 'weapons', description: 'Стильный лазерный указатель направления выстрела.' },
        { key: 'acc_44', accessory_id: 44, name: 'Злой пистолет',       name_en: 'Evil Gun',        price: 90000,  required_level: 8,  duration: '30 days', category: 'weapons', description: 'Тёмные агрессивные заряды пистолета.' },
        { key: 'acc_49', accessory_id: 49, name: 'Нуб-пистолет',        name_en: 'Noob Gun',        price: 90000,  required_level: 8,  duration: '30 days', category: 'weapons', description: 'Забавный эффект «NOOB» при стрельбе.' },

        // Fishing (Рыбалка)
        { key: 'acc_25', accessory_id: 25, name: 'Удочка',                     name_en: 'Fishing Rod',      price: 35000, required_level: 2, duration: '30 days', category: 'fishing', badge: 'NEW', description: 'Длинная удочка с забросом до 27 тайлов и уловом до 450$.' },
        { key: 'acc_23', accessory_id: 23, name: 'Обычная наживка',            name_en: 'Common Bait',      price: 10000, required_level: 0, duration: '30 days', category: 'fishing', description: 'Клёв 3.5–8с, выше шанс хорошей рыбы и реже срыв.' },
        { key: 'acc_24', accessory_id: 24, name: 'Редкая наживка',             name_en: 'Rare Bait',        price: 45000, required_level: 5, duration: '30 days', category: 'fishing', description: 'Клёв 2.5–6с, частая редкая рыба до 380$.' },
        { key: 'acc_20', accessory_id: 20, name: 'Элитная наживка',            name_en: 'Elite Bait',       price: 90000, required_level: 8, duration: '30 days', category: 'fishing', badge: 'ХИТ', description: 'Быстрый клёв 1.8–4.2с, редкие трофеи до 450$.' },
        { key: 'acc_19', accessory_id: 19, name: 'Поплавок «Лазерное кольцо»', name_en: 'Laser Ring Float', price: 25000, required_level: 3, duration: '30 days', category: 'fishing', description: 'Вращающееся ледяное кольцо вместо поплавка.' },
        { key: 'acc_21', accessory_id: 21, name: 'Поплавок «Ниндзя»',          name_en: 'Ninja Float',      price: 25000, required_level: 3, duration: '30 days', category: 'fishing', description: 'Стильный поплавок в виде катаны ниндзя.' },
        { key: 'acc_22', accessory_id: 22, name: 'Поплавок «Броня»',           name_en: 'Armor Float',      price: 25000, required_level: 3, duration: '30 days', category: 'fishing', description: 'Классический щит брони в роли поплавка.' },

        // FPV
        { key: 'acc_11', accessory_id: 11, name: 'FPV НЛО',        name_en: 'FPV UFO',        price: 750000, required_level: 30, duration: '30 days', category: 'fpv', badge: 'ТОП', description: 'Управляемая летающая тарелка с камерой дрона.' },
        { key: 'acc_13', accessory_id: 13, name: 'FPV Паукотрон',  name_en: 'FPV Spidertron', price: 750000, required_level: 30, duration: '30 days', category: 'fpv', badge: 'ТОП', description: 'Механический паук-дрон с полным управлением.' },
        { key: 'acc_12', accessory_id: 12, name: 'FPV Танк',       name_en: 'FPV Tank',       price: 550000, required_level: 26, duration: '30 days', category: 'fpv', description: 'Управляемый бронированный дрон-танк.' },
        { key: 'acc_17', accessory_id: 17, name: 'FPV Вертолёт',   name_en: 'FPV Helicopter', price: 550000, required_level: 26, duration: '30 days', category: 'fpv', description: 'Быстрый управляемый FPV-вертолёт.' },
        { key: 'acc_18', accessory_id: 18, name: 'FPV Избушка',    name_en: 'FPV Izbushka',   price: 550000, required_level: 26, duration: '30 days', category: 'fpv', description: 'Летающая избушка на курьих ножках.' },
        { key: 'acc_14', accessory_id: 14, name: 'FPV Дрон',       name_en: 'FPV Drone',      price: 400000, required_level: 22, duration: '30 days', category: 'fpv', description: 'Быстрый и манёвренный FPV-квадрокоптер.' },
        { key: 'acc_15', accessory_id: 15, name: 'FPV Моноколесо', name_en: 'FPV Unicycle',   price: 400000, required_level: 22, duration: '30 days', category: 'fpv', description: 'Управляемый дрон-моноколесо.' },
        { key: 'acc_16', accessory_id: 16, name: 'FPV Котик',      name_en: 'FPV Cat',        price: 400000, required_level: 22, duration: '30 days', category: 'fpv', description: 'Управляемый дрон в форме котика.' },

        // Avatars (Аватары)
        { key: 'acc_7',  accessory_id: 7,  name: 'Паукотрон', name_en: 'Spidertron', price: 350000, required_level: 20, duration: '30 days', category: 'avatars', description: 'Огромный анимированный мех-паук вокруг тии.' },
        { key: 'acc_5',  accessory_id: 5,  name: 'НЛО',       name_en: 'UFO',        price: 280000, required_level: 18, duration: '30 days', category: 'avatars', description: 'Летающая тарелка с лазерной подсветкой.' },
        { key: 'acc_6',  accessory_id: 6,  name: 'Танк',      name_en: 'Tank',       price: 280000, required_level: 18, duration: '30 days', category: 'avatars', description: 'Бронированный танк с вращающимися катками.' },
        { key: 'acc_9',  accessory_id: 9,  name: 'Вертолёт',  name_en: 'Helicopter', price: 280000, required_level: 18, duration: '30 days', category: 'avatars', description: 'Вертолёт с крутящимся винтом над головой.' },
        { key: 'acc_8',  accessory_id: 8,  name: 'Котик',     name_en: 'Cat',        price: 200000, required_level: 15, duration: '30 days', category: 'avatars', description: 'Милый кошачий аватар с ушками, усами и хвостом.' },
        { key: 'acc_10', accessory_id: 10, name: 'Избушка',   name_en: 'Izbushka',   price: 200000, required_level: 15, duration: '30 days', category: 'avatars', description: 'Сказочная избушка на шагающих ножках.' },

        // Effects (Эффекты)
        { key: 'acc_76', accessory_id: 76, name: 'Неуязвимость',       name_en: 'Invincible',         price: 260000, required_level: 18, duration: '30 days', category: 'effects', badge: 'NEW', description: 'Искрящееся сияние неуязвимости вокруг тии.' },
        { key: 'acc_75', accessory_id: 75, name: 'Орбиты рун',         name_en: 'Rune Orbits',        price: 260000, required_level: 18, duration: '30 days', category: 'effects', description: 'Двойные рунические орбиты с пиксельными узлами.' },
        { key: 'acc_68', accessory_id: 68, name: 'Треугольник',        name_en: 'Triangle',           price: 190000, required_level: 15, duration: '30 days', category: 'effects', description: 'Вращающиеся геометрические треугольники вокруг тии.' },
        { key: 'acc_69', accessory_id: 69, name: 'Морозное сияние',    name_en: 'Frozen Starlight',   price: 190000, required_level: 15, duration: '30 days', category: 'effects', badge: 'ЗИМА', description: 'Плавный морозно-голубой градиент цвета тии.' },
        { key: 'acc_71', accessory_id: 71, name: 'Радужный тии',       name_en: 'Rainbow Tee',        price: 190000, required_level: 15, duration: '30 days', category: 'effects', description: 'Полный плавный перелив всего скина всеми цветами.' },
        { key: 'acc_78', accessory_id: 78, name: 'Сердечки',           name_en: 'Lovely',             price: 190000, required_level: 15, duration: '30 days', category: 'effects', description: 'Эффект парящих сердечек вокруг персонажа.' },
        { key: 'acc_70', accessory_id: 70, name: 'Чёрно-белая радуга', name_en: 'Monochrome Rainbow', price: 140000, required_level: 12, duration: '30 days', category: 'effects', description: 'Плавный монохромный перелив от чёрного к белому.' },
        { key: 'acc_74', accessory_id: 74, name: 'Карамельная радуга', name_en: 'Candycane Swirl',    price: 140000, required_level: 12, duration: '30 days', category: 'effects', badge: 'ЗИМА', description: 'Праздничный плавный перелив карамельных оттенков.' },
        { key: 'acc_77', accessory_id: 77, name: 'Ночная синяя радуга',name_en: 'Night Blue Rainbow', price: 140000, required_level: 12, duration: '30 days', category: 'effects', description: 'Глубокий ночной сине-фиолетовый перелив.' },
        { key: 'acc_72', accessory_id: 72, name: 'Радужное тело',      name_en: 'Rainbow Body',       price: 95000,  required_level: 9,  duration: '30 days', category: 'effects', description: 'Плавная радужная смена цвета тела тии.' },
        { key: 'acc_73', accessory_id: 73, name: 'Радужные ноги',      name_en: 'Rainbow Feet',       price: 95000,  required_level: 9,  duration: '30 days', category: 'effects', description: 'Плавная радужная смена цвета ног тии.' },

        // Hats (Шляпы)
        { key: 'acc_27', accessory_id: 27, name: 'Рога демона',        name_en: 'Devil Horns',      price: 120000, required_level: 10, duration: '30 days', category: 'hats', badge: 'ХИТ', description: 'Классические лазерные рога демона над головой.' },
        { key: 'acc_38', accessory_id: 38, name: 'Ушки котика',        name_en: 'Cat Ears',         price: 120000, required_level: 10, duration: '30 days', category: 'hats', description: 'Кошачьи ушки поверх скина.' },
        { key: 'acc_26', accessory_id: 26, name: 'Цилиндр',            name_en: 'Top Hat',          price: 75000,  required_level: 7,  duration: '30 days', category: 'hats', description: 'Элегантный цилиндр джентльмена.' },
        { key: 'acc_28', accessory_id: 28, name: 'Антенны',            name_en: 'Antennae',         price: 75000,  required_level: 7,  duration: '30 days', category: 'hats', description: 'Покачивающиеся антенны пришельца.' },
        { key: 'acc_29', accessory_id: 29, name: 'Оленьи рога',        name_en: 'Reindeer Antlers', price: 75000,  required_level: 7,  duration: '30 days', category: 'hats', badge: 'ЗИМА', description: 'Зимние оленьи рога.' },
        { key: 'acc_36', accessory_id: 36, name: 'Шляпа мафиози',      name_en: 'Mafia Hat',        price: 75000,  required_level: 7,  duration: '30 days', category: 'hats', description: 'Классическая шляпа мафиози с лентой.' },
        { key: 'acc_30', accessory_id: 30, name: 'Праздничный колпак', name_en: 'Party Hat',        price: 55000,  required_level: 5,  duration: '30 days', category: 'hats', description: 'Праздничный колпак с помпоном.' },
        { key: 'acc_39', accessory_id: 39, name: 'Шляпа-какашка',      name_en: 'Poop Hat',         price: 55000,  required_level: 5,  duration: '30 days', category: 'hats', description: 'Мемная шляпа для самых весёлых.' },
        { key: 'acc_31', accessory_id: 31, name: 'Шляпа-гранатомёт',   name_en: 'Grenade Hat',      price: 45000,  required_level: 4,  duration: '30 days', category: 'hats', description: 'Гранатомёт на голове.' },
        { key: 'acc_32', accessory_id: 32, name: 'Шляпа-пистолет',     name_en: 'Gun Hat',          price: 45000,  required_level: 4,  duration: '30 days', category: 'hats', description: 'Пистолет на голове.' },
        { key: 'acc_33', accessory_id: 33, name: 'Шляпа-молот',        name_en: 'Hammer Hat',       price: 45000,  required_level: 4,  duration: '30 days', category: 'hats', description: 'Молот на голове.' },
        { key: 'acc_34', accessory_id: 34, name: 'Шляпа-ниндзя',       name_en: 'Ninja Hat',        price: 45000,  required_level: 4,  duration: '30 days', category: 'hats', description: 'Катана ниндзя на голове.' },
        { key: 'acc_35', accessory_id: 35, name: 'Шляпа-лазер',        name_en: 'Laser Hat',        price: 45000,  required_level: 4,  duration: '30 days', category: 'hats', description: 'Лазерная винтовка на голове.' },
        { key: 'acc_37', accessory_id: 37, name: 'Шляпа-дробовик',     name_en: 'Shotgun Hat',      price: 45000,  required_level: 4,  duration: '30 days', category: 'hats', description: 'Дробовик на голове.' },

        // Other (Прочее)
        { key: 'acc_81', accessory_id: 81, name: 'Прыжок от стен',  name_en: 'Wall Jump',       price: 380000, required_level: 22, duration: '30 days', category: 'other', badge: 'ТОП', description: 'Отскок от стен (на карте Тренировка_Gores).' },
        { key: 'acc_84', accessory_id: 84, name: 'Коробка-укрытие', name_en: 'Hiding Box',      price: 250000, required_level: 18, duration: '30 days', category: 'other', description: 'Деревянный ящик-маскировка, когда стоишь на месте.' },
        { key: 'acc_83', accessory_id: 83, name: 'Защита ника',     name_en: 'Name Protection', price: 120000, required_level: 10, duration: '30 days', category: 'other', description: 'Защищает твой ник от копирования + мини-щит.' },

        // Toys (Развлечения)
        { key: 'acc_85', accessory_id: 85, name: 'Пенис',           name_en: 'Penis',     price: 150000, required_level: 12, duration: '30 days', category: 'toys', description: 'Мемный интерактивный аксессуар.' },
        { key: 'acc_66', accessory_id: 66, name: 'Бенгальские огни',name_en: 'Sparklers', price: 110000, required_level: 10, duration: '30 days', category: 'toys', badge: 'ЗИМА', description: 'Бенгальские огни с золотыми искрами и сиянием.' },
        { key: 'acc_67', accessory_id: 67, name: 'Фейерверк',       name_en: 'Firework',  price: 70000,  required_level: 7,  duration: '30 days', category: 'toys', badge: 'ЗИМА', description: 'Запуск праздничного салюта со взрывом звёзд.' },

        // Spawn Effects (Появление)
        { key: 'acc_65', accessory_id: 65, name: 'Спавн: Молния', name_en: 'Lightning Spawn', price: 140000, required_level: 12, duration: '30 days', category: 'spawn', description: 'Удар молнии с небес при появлении.' },
        { key: 'acc_64', accessory_id: 64, name: 'Спавн: Инь-Ян', name_en: 'Yin Yang Spawn',  price: 100000, required_level: 9,  duration: '30 days', category: 'spawn', description: 'Эффект гармонии Инь-Ян при спавне.' },

        // Death Effects (Смерть)
        { key: 'acc_57', accessory_id: 57, name: 'Смерть: GG',              name_en: 'GG Death',             price: 135000, required_level: 12, duration: '30 days', category: 'death', badge: 'ХИТ', description: 'Крупная векторная надпись GG на месте смерти.' },
        { key: 'acc_60', accessory_id: 60, name: 'Смерть: F',               name_en: 'F Death',              price: 135000, required_level: 12, duration: '30 days', category: 'death', description: 'Стильная буква F при смерти.' },
        { key: 'acc_63', accessory_id: 63, name: 'Смерть: Вихрь',           name_en: 'Vortex Death',         price: 135000, required_level: 12, duration: '30 days', category: 'death', description: 'Закручивающийся вихрь при гибели.' },
        { key: 'acc_54', accessory_id: 54, name: 'Смерть: Круг звёзд',      name_en: 'Stars Circle Death',   price: 85000,  required_level: 8,  duration: '30 days', category: 'death', description: 'Кольцо золотых звёзд на месте смерти.' },
        { key: 'acc_56', accessory_id: 56, name: 'Смерть: Леденец',         name_en: 'Candy Cane Death',     price: 85000,  required_level: 8,  duration: '30 days', category: 'death', badge: 'ЗИМА', description: 'Новогодний леденец на месте смерти.' },
        { key: 'acc_61', accessory_id: 61, name: 'Смерть: Снеговик',        name_en: 'Snowman Death',        price: 85000,  required_level: 8,  duration: '30 days', category: 'death', badge: 'ЗИМА', description: 'Зимний снеговик на месте смерти.' },
        { key: 'acc_62', accessory_id: 62, name: 'Смерть: Новогодняя ёлка', name_en: 'Christmas Tree Death', price: 85000,  required_level: 8,  duration: '30 days', category: 'death', badge: 'ЗИМА', description: 'Праздничная ёлка со звездой на макушке.' },
        { key: 'acc_55', accessory_id: 55, name: 'Смерть: Звезда',          name_en: 'Star Death',           price: 65000,  required_level: 6,  duration: '30 days', category: 'death', description: 'Вспышка большой звезды при гибели.' },
        { key: 'acc_58', accessory_id: 58, name: 'Смерть: Надгробие',       name_en: 'Grave Death',          price: 65000,  required_level: 6,  duration: '30 days', category: 'death', description: 'Классическое надгробие на месте падения.' },
        { key: 'acc_59', accessory_id: 59, name: 'Смерть: Снежинка',        name_en: 'Snowflake Death',      price: 65000,  required_level: 6,  duration: '30 days', category: 'death', badge: 'ЗИМА', description: 'Крупная морозная снежинка при смерти.' },

        // AFK Effects (АФК-эффекты)
        { key: 'acc_3', accessory_id: 3, name: 'Снежная аура',    name_en: 'Snow aura',  price: 65000, required_level: 6, duration: '30 days', category: 'afk', badge: 'ЗИМА', description: 'Морозная аура вокруг тии в AFK.' },
        { key: 'acc_4', accessory_id: 4, name: 'Фигура Лиссажу',  name_en: 'Lissajous',  price: 65000, required_level: 6, duration: '30 days', category: 'afk', description: 'Плавная геометрическая фигура Лиссажу в AFK.' },
        { key: 'acc_1', accessory_id: 1, name: 'Снежное облачко', name_en: 'Snow cloud', price: 40000, required_level: 4, duration: '30 days', category: 'afk', badge: 'ЗИМА', description: 'Снежное облачко над головой в AFK.' },
        { key: 'acc_2', accessory_id: 2, name: 'Светлячки',       name_en: 'Fireflies',  price: 40000, required_level: 4, duration: '30 days', category: 'afk', description: 'Мерцающие светлячки вокруг персонажа в AFK.' },

        // Trails (Следы)
        { key: 'acc_51', accessory_id: 51, name: 'Воздушный шарик', name_en: 'Balloon',    price: 55000, required_level: 5, duration: '30 days', category: 'trails', description: 'Парящий шарик на ниточке за спиной.' },
        { key: 'acc_53', accessory_id: 53, name: 'Звёздный след',   name_en: 'Star Trail', price: 55000, required_level: 5, duration: '30 days', category: 'trails', description: 'Звёздный шлейф при движении.' },
        { key: 'acc_50', accessory_id: 50, name: 'Морозный пар',    name_en: 'Steam',      price: 35000, required_level: 3, duration: '30 days', category: 'trails', description: 'Облака морозного пара за персонажем.' },
        { key: 'acc_52', accessory_id: 52, name: 'Точечный след',   name_en: 'Dot Trail',  price: 35000, required_level: 3, duration: '30 days', category: 'trails', description: 'Аккуратный точечный след при движении.' }
    ];

    // Parse ZeroX AccessoryLedger string ("86:1797000000:450000;25:1797000100:35000;") — 30 days per purchase, stackable
    function parseAccessoryLedger(ledgerStr) {
        if (!ledgerStr || typeof ledgerStr !== 'string') return [];
        const DURATION_SEC = 30 * 86400;
        const now = Math.floor(Date.now() / 1000);
        const byId = new Map(CATALOG.filter(x => x.accessory_id > 0).map(x => [x.accessory_id, x]));
        const expById = new Map();
        for (const chunk of ledgerStr.split(';')) {
            if (!chunk) continue;
            const parts = chunk.split(':');
            const id = parseInt(parts[0], 10);
            const ts = parseInt(parts[1] || '0', 10);
            const price = parseInt(parts[2] || '0', 10);
            if (!byId.has(id) || ts <= 0 || price <= 0) continue;
            const prev = expById.get(id) || 0;
            expById.set(id, Math.max(prev, ts) + DURATION_SEC);
        }
        const out = [];
        for (const [id, exp] of expById.entries()) {
            if (exp <= now) continue;
            const item = byId.get(id);
            const daysLeft = Math.max(1, Math.ceil((exp - now) / 86400));
            out.push({
                id: item.key,
                key: item.key,
                accessory_id: id,
                title: item.name,
                name: item.name,
                category: item.category,
                expires_at: exp,
                duration: `${daysLeft} дн.`,
                date: new Date(exp * 1000).toLocaleDateString('ru-RU')
            });
        }
        return out;
    }

    // Smooth Winter Snowfall Engine
    function initWinterSnow() {
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let canvas = document.getElementById('winterSnowCanvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'winterSnowCanvas';
            canvas.className = 'winter-snow-canvas';
            canvas.setAttribute('aria-hidden', 'true');
            document.body.prepend(canvas);
        }
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let enabled = localStorage.getItem('infinet_snow') !== '0' && !reduced;
        let w = 0, h = 0, dpr = 1;
        let flakes = [];
        let raf = 0;

        function resize() {
            w = window.innerWidth;
            h = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            const targetCount = Math.min(95, Math.max(36, Math.round((w * h) / 22000)));
            while (flakes.length < targetCount) {
                const depth = Math.random();
                flakes.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    r: 0.9 + depth * 2.4,
                    vy: 0.35 + depth * 1.15,
                    vx: (Math.random() - 0.5) * 0.45,
                    phase: Math.random() * Math.PI * 2,
                    alpha: 0.18 + depth * 0.58,
                    tint: Math.random() < 0.28 ? '#38bdf8' : '#e8f6ff'
                });
            }
            if (flakes.length > targetCount) flakes.length = targetCount;
        }

        let t = 0;
        const darkMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
        function frame() {
            raf = 0;
            if (!enabled) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                return;
            }
            t += 0.012;
            const isDark = darkMq ? darkMq.matches : false;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);

            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                f.y += f.vy;
                f.x += f.vx + Math.sin(t + f.phase) * 0.35;
                if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
                if (f.x > w + 6) f.x = -6;
                if (f.x < -6) f.x = w + 6;

                ctx.globalAlpha = isDark ? f.alpha * 0.75 : f.alpha * 0.6;
                ctx.fillStyle = isDark
                    ? (f.tint === '#38bdf8' ? '#bae6fd' : '#ffffff')
                    : (f.tint === '#38bdf8' ? '#7dd3fc' : '#94a3b8');
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, 6.2832);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            raf = requestAnimationFrame(frame);
        }

        function syncToggleButtons() {
            document.querySelectorAll('[data-snow-toggle]').forEach(btn => {
                btn.classList.toggle('is-active', enabled);
                btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
                btn.title = enabled ? 'Выключить снег' : 'Включить снег';
            });
        }

        window.toggleWinterSnow = function () {
            enabled = !enabled;
            localStorage.setItem('infinet_snow', enabled ? '1' : '0');
            syncToggleButtons();
            if (enabled && !raf) raf = requestAnimationFrame(frame);
            else if (!enabled) ctx.clearRect(0, 0, canvas.width, canvas.height);
        };

        resize();
        syncToggleButtons();
        window.addEventListener('resize', resize, { passive: true });
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && enabled && !raf) raf = requestAnimationFrame(frame);
        });
        if (enabled) raf = requestAnimationFrame(frame);
    }

    window.INFINET_CATEGORIES = CATEGORIES;
    window.INFINET_CAT_MAP = CAT_MAP;
    window.INFINET_CATALOG = CATALOG;
    window.parseAccessoryLedger = parseAccessoryLedger;
    window.initWinterSnow = initWinterSnow;

    document.addEventListener('DOMContentLoaded', initWinterSnow);
})();
