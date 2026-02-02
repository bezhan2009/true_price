import type { CraftspersonProfile } from './types';
import { placeholderImages } from './placeholder-images';

export const user = {
  name: 'Anna',
  email: 'anna.the.artisan@example.com',
  avatar: placeholderImages.find(p => p.id === 'user-avatar-1')?.imageUrl,
  bio: 'Jewelry designer and metalsmith with a passion for art deco and minimalist aesthetics. I create timeless pieces that tell a story. Based in Moscow, creating for the world.',
  skills: ['Jewelry Design', 'Metalsmithing', 'Gemstone Setting', 'CAD for Jewelry', 'Wax Carving'],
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
    name: 'Elena Petrova',
    skills: ['Oil Painting', 'Portraits', 'Landscape Art'],
    portfolio: 'http://example.com/elenapetrova',
    hourlyRate: 75,
    availability: 'Part-time',
    styleSpecialties: 'Realism, Impressionism',
    rating: 4.9,
  },
  {
    name: 'Ivan Morozov',
    skills: ['Woodworking', 'Custom Furniture', 'Marquetry'],
    portfolio: 'http://example.com/ivanmorozov',
    hourlyRate: 90,
    availability: 'Full-time',
    styleSpecialties: 'Mid-century Modern, Rustic',
    rating: 4.8,
  },
  {
    name: 'Sofia Kuznetsova',
    skills: ['Graphic Design', 'Branding', 'UI/UX'],
    portfolio: 'http://example.com/sofiakuznetsova',
    hourlyRate: 110,
    availability: 'Full-time',
    styleSpecialties: 'Minimalist, Corporate, Swiss Design',
    rating: 5.0,
  },
  {
    name: 'Dmitri Volkov',
    skills: ['Jewelry Making', 'Goldsmithing', 'Engraving'],
    portfolio: 'http://example.com/dmitrivolkov',
    hourlyRate: 150,
    availability: 'By project',
    styleSpecialties: 'Art Nouveau, Vintage',
    rating: 4.9,
  },
  {
    name: 'Maria Lebedeva',
    skills: ['Copywriting', 'Content Strategy', 'SEO'],
    portfolio: 'http://example.com/marialebedeva',
    hourlyRate: 60,
    availability: 'Full-time',
    styleSpecialties: 'Tech, E-commerce, Lifestyle',
    rating: 4.7,
  },
];

export const dashboardStats = [
    { title: "Revenue", value: "$4,205", change: "+12.5%", description: "vs last month" },
    { title: "New Clients", value: "18", change: "+20%", description: "vs last month" },
    { title: "Projects", value: "25", change: "-5%", description: "vs last month" },
    { title: "Profile Views", value: "1,893", change: "+30.1%", description: "vs last month" },
];

export const monthlyRevenue = [
  { month: "Jan", revenue: 2800 },
  { month: "Feb", revenue: 3100 },
  { month: "Mar", revenue: 3500 },
  { month: "Apr", revenue: 3200 },
  { month: "May", revenue: 3900 },
  { month: "Jun", revenue: 4205 },
];

export const clientSources = [
  { source: "CraftSync", clients: 45, fill: "var(--color-chart-1)" },
  { source: "Referral", clients: 25, fill: "var(--color-chart-2)" },
  { source: "Social Media", clients: 20, fill: "var(--color-chart-3)" },
  { source: "Direct", clients: 10, fill: "var(--color-chart-4)" },
];

export const upcomingAppointments = [
    { time: "10:00 AM", title: "Project Briefing - NewCo", duration: "1h" },
    { time: "01:00 PM", title: "Custom Ring Consultation - J. Smith", duration: "30m" },
    { time: "03:30 PM", title: "Portfolio Review - Design Weekly", duration: "45m" },
];
