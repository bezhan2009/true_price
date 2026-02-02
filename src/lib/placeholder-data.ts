import type { CraftspersonProfile } from './types';
import { placeholderImages } from './placeholder-images';

export const user = {
  name: 'Анна',
  email: 'anna.the.artisan@example.com',
  avatar: placeholderImages.find(p => p.id === 'user-avatar-1')?.imageUrl,
  banner: placeholderImages.find(p => p.id === 'profile-banner')?.imageUrl,
  bio: 'Дизайнер ювелирных изделий и ювелир со страстью к ар-деко и минималистичной эстетике. Я создаю вечные произведения, которые рассказывают историю. Нахожусь в Москве, создаю для всего мира.',
  skills: ['Дизайн ювелирных изделий', 'Работа с металлом', 'Огранка драгоценных камней', 'CAD для ювелиров', 'Резьба по воску'],
};

export const portfolioItems = [
  { id: '1', ...placeholderImages.find(p => p.id === 'portfolio-1') },
  { id: '2', ...placeholderImages.find(p => p.id === 'portfolio-2') },
  { id: '3', ...placeholderImages.find(p => p.id === 'portfolio-3') },
  { id: '4', ...placeholderImages.find(p => p.id === 'portfolio-4') },
  { id: '5', ...placeholderImages.find(p => p.id === 'portfolio-5') },
  { id: '6', ...placeholderImages.find(p => p.id === 'portfolio-6') },
  { id: '7', ...placeholderImages.find(p => p.id === 'portfolio-7') },
  { id: '8', ...placeholderImages.find(p => p.id === 'portfolio-8') },
];

export const craftspeople: CraftspersonProfile[] = [
  {
    name: 'Елена Петрова',
    skills: ['Масляная живопись', 'Портреты', 'Пейзажная живопись'],
    portfolio: 'http://example.com/elenapetrova',
    hourlyRate: 75,
    availability: 'Частичная занятость',
    styleSpecialties: 'Реализм, Импрессионизм',
    rating: 4.9,
  },
  {
    name: 'Иван Морозов',
    skills: ['Деревообработка', 'Мебель на заказ', 'Маркетри'],
    portfolio: 'http://example.com/ivanmorozov',
    hourlyRate: 90,
    availability: 'Полная занятость',
    styleSpecialties: 'Модерн середины века, Рустик',
    rating: 4.8,
  },
  {
    name: 'Софья Кузнецова',
    skills: ['Графический дизайн', 'Брендинг', 'UI/UX'],
    portfolio: 'http://example.com/sofiakuznetsova',
    hourlyRate: 110,
    availability: 'Полная занятость',
    styleSpecialties: 'Минимализм, Корпоративный, Швейцарский дизайн',
    rating: 5.0,
  },
  {
    name: 'Дмитрий Волков',
    skills: ['Изготовление ювелирных изделий', 'Ювелирное дело', 'Гравировка'],
    portfolio: 'http://example.com/dmitrivolkov',
    hourlyRate: 150,
    availability: 'По проекту',
    styleSpecialties: 'Модерн, Винтаж',
    rating: 4.9,
  },
  {
    name: 'Мария Лебедева',
    skills: ['Копирайтинг', 'Контент-стратегия', 'SEO'],
    portfolio: 'http://example.com/marialebedeva',
    hourlyRate: 60,
    availability: 'Полная занятость',
    styleSpecialties: 'Технологии, Электронная коммерция, Стиль жизни',
    rating: 4.7,
  },
];

export const dashboardStats = [
    { title: "Выручка", value: "$4,205", change: "+12.5%", description: "к прошлому месяцу" },
    { title: "Новые клиенты", value: "18", change: "+20%", description: "к прошлому месяцу" },
    { title: "Проекты", value: "25", change: "-5%", description: "к прошлому месяцу" },
    { title: "Просмотры профиля", value: "1,893", change: "+30.1%", description: "к прошлому месяцу" },
];

export const monthlyRevenue = [
  { month: "Янв", revenue: 2800 },
  { month: "Фев", revenue: 3100 },
  { month: "Мар", revenue: 3500 },
  { month: "Апр", revenue: 3200 },
  { month: "Май", revenue: 3900 },
  { month: "Июн", revenue: 4205 },
];

export const clientSources = [
  { source: "CraftSync", clients: 45, fill: "var(--color-chart-1)" },
  { source: "Рефералы", clients: 25, fill: "var(--color-chart-2)" },
  { source: "Соцсети", clients: 20, fill: "var(--color-chart-3)" },
  { source: "Прямые", clients: 10, fill: "var(--color-chart-4)" },
];

export const upcomingAppointments = [
    { time: "10:00", title: "Брифинг проекта - NewCo", duration: "1ч" },
    { time: "13:00", title: "Консультация по кольцу - J. Smith", duration: "30м" },
    { time: "15:30", title: "Обзор портфолио - Design Weekly", duration: "45м" },
];

export const recentActivities = [
  {
    type: "new_client",
    description: "Подобран новый клиент: Vintage Vibes Inc.",
    time: "5 минут назад",
  },
  {
    type: "new_sale",
    description: "Продано 'Ожерелье Ар-деко'",
    time: "1 час назад",
  },
  {
    type: "new_review",
    description: "Вы получили новый 5-звездочный отзыв!",
    time: "3 часа назад",
  },
  {
    type: "new_message",
    description: "Новое сообщение от Ивана Морозова",
    time: "вчера",
  },
];

export const profileViews = [
    { date: "24/06", views: 150 },
    { date: "25/06", views: 180 },
    { date: "26/06", views: 170 },
    { date: "27/06", views: 210 },
    { date: "28/06", views: 250 },
    { date: "29/06", views: 230 },
    { date: "30/06", views: 280 },
];
