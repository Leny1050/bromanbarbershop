/* ============================================================
 *  BROMAN BARBERSHOP — единый файл контента
 *  ------------------------------------------------------------
 *  Здесь меняется ВЕСЬ текст и данные сайта.
 *  Разметку (вёрстку) трогать не нужно — всё подтягивается
 *  автоматически в нужные места.
 *
 *  Структура:
 *    1. BUSINESS   — название, город, ссылки на запись и соцсети
 *    2. CONTACTS   — телефон, адрес, инстаграм, часы работы
 *    3. TEXTS      — все надписи и заголовки на странице
 *    4. SERVICES   — основной прайс-лист
 *    5. FAMILY     — пакет «Папа + Сын»
 *    6. META       — title и description вкладки браузера
 * ============================================================ */

/* ---------- 1. БИЗНЕС ---------- */
export const BUSINESS = {
  name: "Broman Barbershop",
  city: "Chișinău",

  // Куда ведёт главная кнопка «Записаться онлайн»
  bookingUrl:
    "https://n1319090.alteg.io/company/1261928/personal/select-master?fbclid=PAZXh0bgNhZW0BMQABpn233yhnsoLD6z1neKJVxk1jxvAcGmxw4ZR7NkeBvg9r71xY-OHbVi0LVw_aem_cptEsAiDE9_Q27VgXOwLLQ&o=",
}

/* ---------- 2. КОНТАКТЫ ---------- */
export const CONTACTS = {
  // Телефон: display — что видно на сайте, href — куда звонит при клике
  phone: {
    display: "+373 78 845 788",
    href: "tel:+37378845788",
  },

  // Адрес одной строкой
  address: "📍str. Igor Vieru 12/1 Chisinau, Ciocana",

  // Инстаграм
  instagram: {
    handle: "@broman.barbershop",
    url: "https://www.instagram.com/broman.barbershop/",
  },

  // Часы работы — добавляй/убирай строки как нужно
  hours: [
    { days: "Пн – Вс", time: "10:00 – 20:00" },
  ],
}

/* ---------- 3. ТЕКСТЫ НА СТРАНИЦЕ ---------- */
export const TEXTS = {
  // Подзаголовки под логотипом
  taglineRo: "Frizerie pentru bărbați",
  taglineRu: "Мужская парикмахерская",

  // Описание под названием
  about:
    "Стрижки, борода, бритьё бритвой. Садись, расслабься, выходи в форме.",

  // Главная кнопка
  bookingButton: "Записаться онлайн",

  // Подпись под кнопкой в шапке
  bookingNote: "Запись онлайн · круглосуточно",

  // Заголовок секции прайса (двуязычный разделитель)
  pricesLabel: "Servicii · Услуги",

  // Шильдик семейного пакета
  familyBadge: "−10%",
  familyLabel: "Tata + Fiu · Папа + Сын",

  // Заголовок блока контактов
  contactsTitle: "Контакты",

  // Валюта в прайсе
  currency: "lei",

  // Шаблон копирайта в подвале (год подставится автоматически)
  copyrightTemplate: "© {year} {name} · {city}",
}

/* ---------- 4. ПРАЙС-ЛИСТ ---------- */
export type Service = {
  ro: string // название на румынском
  ru: string // название на русском
  price: string // цена (строкой, чтобы можно было писать «50+»)
}

export const SERVICES: Service[] = [
  { ro: "Complex (frizură + barbă)", ru: "Стрижка + борода", price: "550" },
  { ro: "Frizură", ru: "Стрижка", price: "400" },
  { ro: "Modelarea bărbii", ru: "Моделирование бороды", price: "250" },
  { ro: "Ras Royal", ru: "Королевское бритьё", price: "250" },
  { ro: "Epilare facială", ru: "Эпиляция лица", price: "50+" },
  { ro: "Frizură copil (de la 7+)", ru: "Детская стрижка", price: "400" },
  { ro: "Aranjarea părului", ru: "Укладка волос", price: "100" },
  { ro: "Black mask", ru: "Чёрная маска", price: "200" },
  { ro: "Camuflarea părului", ru: "Тонирование волос", price: "250" },
  { ro: "Camuflarea bărbii", ru: "Тонирование бороды", price: "200" },
]

/* ---------- 5. СЕМЕЙНЫЙ ПАКЕТ ---------- */
export const FAMILY: Service[] = [
  {
    ro: "Tata + fiu (Complex + Frizură)",
    ru: "Папа + сын (комплекс + стрижка)",
    price: "850",
  },
  {
    ro: "Tata + fiu (Frizură + Frizură)",
    ru: "Папа + сын (стрижка + стрижка)",
    price: "720",
  },
]

/* ---------- 6. META (вкладка браузера, поисковики) ---------- */
export const META = {
  title: "BROMAN BARBERSHOP — Мужская парикмахерская в Кишинёве",
  description:
    "Стрижки, борода, бритьё опасной бритвой. Запись онлайн в Broman Barbershop, Кишинёв.",
}
