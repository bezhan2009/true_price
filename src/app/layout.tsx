import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'CraftSync AI — Ваш интеллектуальный партнер в творчестве',
  description: 'Платформа для поиска мастеров, управления проектами и автоматизации творческого бизнеса.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased min-h-screen relative overflow-x-hidden bg-[#020202]")}>
        {/* Глубокий космический 3D фон */}
        <div className="fixed inset-0 -z-10 h-full w-full pointer-events-none">
          {/* Основной темный слой */}
          <div className="absolute inset-0 bg-[#020202]"></div>
          
          {/* Слой с туманностью (Верхнее свечение) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,_rgba(79,70,229,0.25),_transparent_70%)]"></div>
          
          {/* Дополнительное свечение (Боковое) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,_rgba(126,34,206,0.15),_transparent_50%)]"></div>
          
          {/* Слой с абстрактной текстурой и звездами */}
          <div 
            className="absolute inset-0 opacity-[0.15] mix-blend-screen"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1464802686167-b939a67e06a1?q=80&w=2070&auto=format&fit=crop')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>

          {/* Анимированные "плавающие" пятна для эффекта глубины */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse [animation-delay:2s]"></div>
        </div>
        
        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
