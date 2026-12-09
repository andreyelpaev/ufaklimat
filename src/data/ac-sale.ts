import portfolioBracketLevel01 from '../assets/portfolio-bracket-level-01.webp';
import portfolioIndoorInstallWindow01 from '../assets/portfolio-indoor-install-window-01.webp';
import portfolioIndoorUnitOpen01 from '../assets/portfolio-indoor-unit-open-01.webp';
import portfolioIndoorUnitWall01 from '../assets/portfolio-indoor-unit-wall-01.webp';
import portfolioManifoldGauges01 from '../assets/portfolio-manifold-gauges-01.webp';
import portfolioOutdoorInstall01 from '../assets/portfolio-outdoor-install-01.webp';
import portfolioOutdoorInstall02 from '../assets/portfolio-outdoor-install-02.webp';
import portfolioWallPassThrough01 from '../assets/portfolio-wall-pass-through-01.webp';

import { serviceMenu } from './site';

import type {
  AdvantageItem,
  FaqItem,
  MenuItem,
  QuizField,
  ServiceItem,
  VisualKind,
} from './site';

export const siteMeta = {
  title: 'Купить кондиционер с установкой в Уфе | УфаКлимат',
  description:
    'Кондиционеры Royal Clima, Haier, Hisense, Hitachi, Funai с установкой в Уфе. Официальный дилер: подбор по площади, бесплатный замер, монтаж от 5 000 ₽.',
};

export const menu: MenuItem[] = [
  { href: '#brands', label: 'Бренды' },
  ...serviceMenu.filter((item) => item.href !== '#services'),
];

export const hero = {
  eyebrow: 'Продажа • Установка • Гарантия',
  accent: 'Кондиционеры',
  accentHighlight: 'с установкой',
  title: 'в Уфе под ключ',
  ctaLabel: 'Подобрать кондиционер',
  ctaHref: '#quiz',
  description:
    'Официальный дилер Royal Clima, Haier, Hisense, Hitachi, Funai, Expertaier и High Life: продаём, привозим и устанавливаем сами. Подберём модель под площадь, бюджет и уровень шума, назовём цену комплекта с монтажом до выезда.',
  priceLabel: 'Монтаж',
  priceValue: 'от 5 000 ₽',
  priceNote:
    'Цену кондиционера с установкой называем сразу по телефону или в мессенджере. Выезд на замер бесплатный.',
  secondaryPriceLabel: 'Подбор и замер',
  secondaryPriceValue: 'бесплатно',
  badges: ['Официальная гарантия', 'Монтаж своими мастерами', 'Гарантия на монтаж 2 года'],
  highlights: [
    'Бытовые и инверторные сплит-системы',
    'Кассетные и канальные для офисов',
    'Продажа и установка одной командой',
  ],
  ctaSecondaryLabel: 'Бренды',
  ctaSecondaryHref: '#brands',
};

export const servicesHeading = 'Какой кондиционер нужен под вашу площадь';

// Блок «Какой кондиционер под площадь» убран: подбор по площади — в квизе и в вопросах.
export const services: ServiceItem[] = [];

export const processSteps = [
  {
    number: '01',
    title: 'Подбор',
    description: 'Уточняем площадь, этаж, сторону света и бюджет. Предлагаем 2–3 подходящие модели с ценой под ключ.',
  },
  {
    number: '02',
    title: 'Замер',
    description: 'Бесплатно выезжаем, выбираем место для блоков и маршрут трассы, фиксируем стоимость монтажа.',
  },
  {
    number: '03',
    title: 'Доставка и монтаж',
    description: 'Привозим кондиционер и устанавливаем: прокладываем трассу, вакуумируем систему, проверяем давление.',
  },
  {
    number: '04',
    title: 'Запуск и гарантия',
    description: 'Проверяем все режимы, показываем управление, выдаём гарантию на оборудование и на монтаж.',
  },
];

export const galleryTitle = 'наших установок';

export const gallery: { label: string; visual: VisualKind; image: string }[] = [
  { label: 'Наши мастера', visual: 'ac-duct', image: portfolioIndoorUnitWall01.src },
  { label: 'Наружный блок на фасаде', visual: 'ac-duct', image: portfolioOutdoorInstall01.src },
  { label: 'Выставляем кронштейны по уровню', visual: 'ac-duct', image: portfolioBracketLevel01.src },
  { label: 'Аккуратный проход через стену', visual: 'ac-duct', image: portfolioWallPassThrough01.src },
  { label: 'Вакуумирование и проверка давления', visual: 'ac-duct', image: portfolioManifoldGauges01.src },
  { label: 'Монтаж у окна', visual: 'ac-duct', image: portfolioIndoorInstallWindow01.src },
  { label: 'Установка на высоте', visual: 'ac-duct', image: portfolioOutdoorInstall02.src },
  { label: 'Готовый внутренний блок', visual: 'ac-duct', image: portfolioIndoorUnitOpen01.src },
];

export const advantagesHeading = 'Почему выгодно купить у нас';

export const advantages: AdvantageItem[] = [
  {
    title: 'Продажа и монтаж в одних руках',
    text: 'Не нужно искать отдельно магазин и монтажников. За кондиционер и установку отвечаем мы.',
    icon: 'wrench',
  },
  {
    title: 'Цена под ключ сразу',
    text: 'Называем стоимость комплекта с монтажом до выезда, без доплат на месте.',
    icon: 'badge-percent',
  },
  {
    title: 'Официальная гарантия',
    text: 'Гарантия производителя на оборудование и наша гарантия 2 года на монтаж.',
    icon: 'shield-check',
  },
  {
    title: 'Подбор без переплаты',
    text: 'Считаем мощность по площади и условиям, не продаём лишнее.',
    icon: 'zap',
  },
  {
    title: 'Опыт от 15 лет',
    text: 'Свои мастера, сами обслуживаем и ремонтируем то, что продали.',
    icon: 'file-check',
  },
  {
    title: 'Сервис после покупки',
    text: 'Чистка, заправка и ремонт — обращайтесь к тем же мастерам, что ставили кондиционер.',
    icon: 'wallet',
  },
];

export const quiz: {
  fields: QuizField[];
  accent: string;
  title: string;
  description: string;
  submitLabel: string;
} = {
  fields: [
    {
      label: 'Площадь помещения',
      options: ['До 20 м²', '20–25 м²', '25–35 м²', '35–50 м²', 'Больше 50 м²', 'Несколько комнат'],
    },
    {
      label: 'Где установить',
      options: ['Квартира', 'Частный дом', 'Офис или магазин'],
    },
    {
      label: 'Что важнее',
      options: ['Цена', 'Тихая работа', 'Экономия электричества (инвертор)', 'Обогрев зимой', 'Нужна консультация'],
    },
  ],
  accent: 'Подберём кондиционер',
  title: 'и назовём цену с установкой',
  description: 'Ответьте на три вопроса — перезвоним с 2–3 вариантами под ваш бюджет',
  submitLabel: 'Подобрать кондиционер',
};

export const faq: FaqItem[] = [
  {
    q: 'Какие бренды кондиционеров у вас есть?',
    a: 'Мы официальный дилер Royal Clima, Haier, Hisense, Hitachi, Funai, Expertaier и High Life. Если нужной модели нет в наличии, привезём под заказ.',
  },
  {
    q: 'Сколько стоит кондиционер с установкой?',
    a: 'Зависит от модели и мощности. Монтаж стандартной сплит-системы — от 5 000 ₽. Точную цену комплекта под ключ назовём по телефону, когда узнаем площадь и пожелания.',
  },
  {
    q: 'Какой мощности нужен кондиционер?',
    a: 'Ориентир: модель «07» — до 20 м², «09» — до 25 м², «12» — до 35 м², «18» — до 50 м². Для солнечной стороны, кухни или высоких потолков берут на ступень мощнее.',
  },
  {
    q: 'Инверторный или обычный?',
    a: 'Инверторный дороже, но тише, точнее держит температуру и тратит меньше электричества. Если кондиционер работает каждый день всё лето или нужен обогрев зимой — лучше инвертор.',
  },
  {
    q: 'Можно ли купить кондиционер без установки?',
    a: 'Да, но гарантия производителя действует только при профессиональном монтаже. Мы устанавливаем то, что продаём, и отвечаем за результат.',
  },
  {
    q: 'Как быстро установите?',
    a: 'Дату согласуем при звонке, в сезон — по записи. Монтаж одной сплит-системы обычно занимает 3–4 часа.',
  },
  {
    q: 'Работаете с юрлицами?',
    a: 'Да, заключаем договор, выставляем счёт и закрываем документы. Для офисов и магазинов подбираем кассетные, канальные и напольно-потолочные системы.',
  },
];

export const showDealerBrands = true;

export const consultationLead = {
  masterVisual: 'ac-duct' as VisualKind,
  masterName: 'Команда УфаКлимат',
  masterRole: 'Продажа и установка кондиционеров',
  leadText:
    'Без «оставьте заявку и ждите». Перезваниваем, уточняем помещение и сразу называем цену кондиционера с установкой.',
  text:
    'Подскажем, какая мощность нужна, стоит ли брать инвертор и где лучше повесить блоки, — и предложим 2–3 модели под ваш бюджет.',
};
