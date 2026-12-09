import centekCassetteSystems from '../assets/centek-cassette-systems.webp';
import centekDuctSystems from '../assets/centek-duct-systems.webp';
import centekFloorCeilingSystems from '../assets/centek-floor-ceiling-systems.webp';
import renovationSite from '../assets/IMG_20260608_130932.webp';
import hiddenLineInWall from '../assets/IMG_20260608_130938.webp';
import hiddenLineBeforeFinish from '../assets/IMG_20260608_130947.webp';
import portfolioFanCleaning01 from '../assets/portfolio-fan-cleaning-01.webp';
import portfolioIndoorInstallWindow01 from '../assets/portfolio-indoor-install-window-01.webp';
import portfolioServiceFreon01 from '../assets/portfolio-service-freon-01.webp';
import portfolioServiceHeight02 from '../assets/portfolio-service-height-02.webp';
import portfolioServiceLadder01 from '../assets/portfolio-service-ladder-01.webp';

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
  title: 'Монтаж VRF/VRV-систем, фанкойлов и полупромышленных кондиционеров в Уфе | УфаКлимат',
  description:
    'Поставка и монтаж VRF/VRV-систем, фанкойлов, кассетных и канальных кондиционеров в Уфе. Официальный дилер Royal Clima, Haier, LG, Hisense, Hitachi. Договор и смета для юрлиц.',
};;

export const menu: MenuItem[] = serviceMenu;

export const hero = {
  eyebrow: 'Поставка • Монтаж • Сервис',
  accent: 'Монтаж VRF/VRV,',
  accentHighlight: 'фанкойлов',
  title: 'и кассетных систем',
  ctaLabel: 'Рассчитать объект',
  ctaHref: '#quiz',
  description:
    'Мы официальный дилер — оборудование можно закупить у нас вместе с монтажом: одна смета, один договор, одна гарантия. Монтаж, пусконаладка и сервис для офисов, магазинов, ресторанов, складов и производств.',
  priceLabel: 'Обслуживание',
  priceValue: 'от 3 000 ₽',
  priceNote:
    'Стоимость монтажа считаем по объекту: тип системы, количество блоков, длина трасс и условия работ. Точную смету называем после осмотра.',
  secondaryPriceLabel: 'Штробление',
  secondaryPriceValue: 'от 500 ₽/м',
  badges: ['Поставка оборудования', 'Работа с юрлицами', 'Гарантия на монтаж 2 года'],
  highlights: [
    'Мультизональные VRF/VRV-системы',
    'Фанкойлы и системы чиллер-фанкойл',
    'Кассетные, канальные, напольно-потолочные',
  ],
  ctaSecondaryLabel: 'Что монтируем',
  ctaSecondaryHref: '#services',
};

export const servicesHeading = 'Монтаж и сервис коммерческих систем';

export const services: ServiceItem[] = [
  {
    title: 'Мультизональные VRF/VRV-системы',
    text: 'Монтаж наружных и внутренних блоков, прокладка фреоновых магистралей и дренажа, пусконаладка и настройка автоматики. Сервисное обслуживание и диагностика действующих систем.',
    visual: 'ac-duct',
    image: '/images/repair/ac-generated-05.webp',
  },
  {
    title: 'Фанкойлы и системы чиллер-фанкойл',
    text: 'Установка настенных, кассетных и канальных фанкойлов, обвязка и подключение к гидравлическому контуру, монтаж дренажа. Обслуживание и ремонт фанкойлов.',
    visual: 'ac-duct',
    image: '/images/repair/ac-generated-04.webp',
  },
  {
    title: 'Кассетные кондиционеры',
    text: 'Монтаж в подвесной потолок с равномерной раздачей воздуха на четыре стороны. Решение для офисов, торговых залов и кафе. Регулярная чистка блоков и дренажа.',
    visual: 'ac-duct',
    image: centekCassetteSystems.src,
  },
  {
    title: 'Канальные кондиционеры',
    text: 'Скрытый монтаж за подвесным потолком: в помещении видны только решётки. Подходят для нескольких комнат или залов, когда важен интерьер.',
    visual: 'ac-duct',
    image: centekDuctSystems.src,
  },
  {
    title: 'Напольно-потолочные кондиционеры',
    text: 'Для помещений без подвесного потолка: магазины, склады, цеха. Монтаж под потолком или у стены, мощный воздушный поток на большую площадь.',
    visual: 'ac-duct',
    image: centekFloorCeilingSystems.src,
  },
  {
    title: 'Штробление и прокладка трасс',
    text: 'Скрытая прокладка трасс в бетоне, кирпиче и гипсокартоне на этапе ремонта. Работаем с пылеудалением, заделываем штробы. Блоки монтируем после чистовой отделки.',
    visual: 'ac-duct',
    image: hiddenLineInWall.src,
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Выезд и обследование',
    description: 'Осматриваем объект, уточняем назначение помещений, тепловую нагрузку, маршруты трасс и места установки блоков.',
  },
  {
    number: '02',
    title: 'Подбор и смета',
    description: 'Подбираем тип системы и оборудование, поставляем его как дилер и составляем общую смету. Стоимость фиксируем в договоре до начала работ.',
  },
  {
    number: '03',
    title: 'Монтаж и пусконаладка',
    description: 'Прокладываем трассы и дренаж, монтируем блоки, вакуумируем и заправляем систему, настраиваем автоматику.',
  },
  {
    number: '04',
    title: 'Сдача и сервис',
    description: 'Сдаём систему с актами для юрлиц, даём гарантию на монтаж. Берём объект на регулярное обслуживание по договору.',
  },
];

export const galleryTitle = 'наших работ на объектах';

export const gallery: { label: string; visual: VisualKind; image: string }[] = [
  { label: 'Монтаж в торговом помещении', visual: 'ac-duct', image: portfolioIndoorInstallWindow01.src },
  { label: 'Скрытая трасса в стене', visual: 'ac-duct', image: hiddenLineInWall.src },
  { label: 'Трасса до чистовой отделки', visual: 'ac-duct', image: hiddenLineBeforeFinish.src },
  { label: 'Объект на этапе ремонта', visual: 'ac-duct', image: renovationSite.src },
  { label: 'Обслуживание кассетного блока', visual: 'ac-duct', image: portfolioFanCleaning01.src },
  { label: 'Сервис на коммерческом объекте', visual: 'ac-duct', image: portfolioServiceLadder01.src },
  { label: 'Работы на фасаде магазина', visual: 'ac-duct', image: portfolioServiceHeight02.src },
  { label: 'Проверка давления и заправка', visual: 'ac-duct', image: portfolioServiceFreon01.src },
];

export const advantagesHeading = 'Почему нам доверяют коммерческие объекты';

export const advantages: AdvantageItem[] = [
  {
    title: 'Опыт от 15 лет',
    text: 'Монтируем и обслуживаем системы кондиционирования для квартир, офисов, магазинов и производств.',
    icon: 'wrench',
  },
  {
    title: 'Работа с юрлицами',
    text: 'Договор, смета, акты выполненных работ и полный пакет документов.',
    icon: 'file-check',
  },
  {
    title: 'Минимум простоя',
    text: 'Планируем работы так, чтобы не останавливать работу офиса, магазина или производства.',
    icon: 'zap',
  },
  {
    title: 'Фиксированная смета',
    text: 'Стоимость фиксируется в договоре до начала работ и не меняется.',
    icon: 'badge-percent',
  },
  {
    title: 'Гарантия на монтаж',
    text: 'Гарантия на монтажные работы — 2 года, на оборудование — гарантия производителя.',
    icon: 'shield-check',
  },
  {
    title: 'Сервис по договору',
    text: 'Регулярное ТО: ежемесячное, квартальное или полугодовое — по графику объекта.',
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
      label: 'Тип системы',
      options: [
        'VRF/VRV-система',
        'Фанкойлы / чиллер-фанкойл',
        'Кассетный, канальный или напольно-потолочный',
        'Штробление и трассы',
        'Нужна консультация',
      ],
    },
    {
      label: 'Задача',
      options: ['Монтаж новой системы', 'Обслуживание', 'Ремонт и диагностика', 'Прокладка трасс на ремонте'],
    },
    {
      label: 'Объект',
      options: ['Офис', 'Магазин или ресторан', 'Склад или производство', 'Квартира или дом'],
    },
  ],
  accent: 'Опишите объект',
  title: 'и получите смету',
  description: 'Ответьте на несколько вопросов — перезвоним, уточним детали и договоримся о выезде',
  submitLabel: 'Рассчитать проект',
};

export const faq: FaqItem[] = [
  {
    q: 'Можно ли закупить оборудование у вас?',
    a: 'Да. Мы официальный дилер Royal Clima, Haier, LG, Hisense, Hitachi, Funai, Ultima Comfort, Expertaier и High Life. Поставим оборудование вместе с монтажом или отдельно, выставим счёт и закроем документы для юрлиц.',
  },
  {
    q: 'Чем VRF/VRV-система отличается от обычных сплит-систем?',
    a: 'К одному наружному блоку подключается много внутренних, в каждом помещении своя температура. Это решение для офисов, гостиниц и торговых центров, когда фасад нельзя загромождать десятками блоков.',
  },
  {
    q: 'Сколько стоит монтаж VRF-системы или фанкойлов?',
    a: 'Зависит от количества и типа блоков, длины магистралей и условий монтажа. После осмотра объекта составляем смету и фиксируем её в договоре.',
  },
  {
    q: 'Работаете ли вы с юридическими лицами?',
    a: 'Да, работаем по договору. Предоставляем смету, акты выполненных работ и полный пакет документов.',
  },
  {
    q: 'Можно ли проложить трассы сейчас, а кондиционеры поставить позже?',
    a: 'Да. На этапе ремонта прокладываем трассы и дренаж в стенах, после чистовой отделки монтируем блоки. Так трассы не видны, а ремонт не приходится переделывать.',
  },
  {
    q: 'Сколько стоит штробление под трассу?',
    a: 'От 500 ₽ за погонный метр. Цена зависит от материала стены, длины трассы и сложности маршрута. Точную стоимость назовём после осмотра.',
  },
  {
    q: 'Какая гарантия на работы?',
    a: 'На монтаж — 2 года, на штробление и заделку — 1 год. На оборудование действует гарантия производителя.',
  },
  {
    q: 'Как часто нужно обслуживать коммерческие системы?',
    a: 'Рекомендуем профилактику минимум раз в полгода, при высокой нагрузке — чаще. Заключаем договоры на регулярное ТО по графику объекта.',
  },
  {
    q: 'Обслуживаете ли системы, которые монтировали не вы?',
    a: 'Да. Проводим диагностику, чистку, дозаправку и ремонт действующих систем, в том числе мультизональных.',
  },
];

export const showDealerBrands = true;
export const dealerBrandsTitle = 'Закупка оборудования для объекта у дилера';

export const consultationLead = {
  masterVisual: 'ac-duct' as VisualKind,
  masterName: 'Команда УфаКлимат',
  masterRole: 'Монтаж и сервис коммерческих систем кондиционирования',
  leadText:
    'Сначала разбираемся в объекте: назначение помещений, нагрузка, маршруты трасс. Только после этого предлагаем систему и называем точную стоимость.',
  text:
    'Подберём решение без лишнего оборудования: где-то хватит кассетных блоков, где-то выгоднее мультизональная система или фанкойлы. Смету фиксируем в договоре.',
};
