import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, DollarSign, Users, Palette, Sparkles, Wand2 } from "lucide-react";
import { placeholderImages } from "@/lib/placeholder-images";
import { Logo } from "@/components/icons";

const features = [
  {
    icon: <Bot className="w-8 h-8 text-primary" />,
    title: "Создание контента с помощью ИИ",
    description: "Создавайте привлекательные посты для социальных сетей и описания продуктов за считанные секунды.",
  },
  {
    icon: <DollarSign className="w-8 h-8 text-primary" />,
    title: "Автоматизированное ценообразование",
    description: "Получайте оптимальные ценовые предложения, основанные на затратах, времени и рыночном спросе.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Подбор клиентов с помощью ИИ",
    description: "Находите клиентов, которые идеально подходят для ваших навыков и услуг.",
  },
  {
    icon: <Palette className="w-8 h-8 text-primary" />,
    title: "Создание профиля и портфолио",
    description: "Создайте потрясающий профиль и портфолио, демонстрирующие ваш уникальный талант.",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: "AR-визуализация продуктов",
    description: "Позвольте клиентам просматривать ваши товары в своем пространстве с помощью дополненной реальности.",
  },
  {
    icon: <Wand2 className="w-8 h-8 text-primary" />,
    title: "Интегрированное планирование",
    description: "Управляйте встречами и доступностью без проблем благодаря интеграции с календарем.",
  },
];

export default function LandingPage() {
  const landingHeroImage = placeholderImages.find(p => p.id === "landing-hero");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-[#f5f5f7] shadow-sm border-b border-black/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Logo className="h-8 w-8 text-[#d4af37] group-hover:scale-105 transition-transform" />
            <span className="text-xl font-headline font-black text-[#d4af37] tracking-tight uppercase">TruePrice</span>
          </Link>
          <Button asChild className="bg-[#003135] text-[#d4af37] border border-[#d4af37]/20 hover:bg-[#004B49] transition-colors px-6 font-bold rounded-full">
            <Link href="/dashboard">Начать</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 top-0 h-full w-full bg-primary/5 [mask-image:radial-gradient(100%_100%_at_top,white,transparent)]"
          />
          <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tighter mb-8 text-[#0ea5e9]">
              Найдите своего идеального творческого партнера
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto font-medium">
              TruePrice - это элитная экосистема, которая объединяет таланты и технологии для достижения безупречных результатов в вашем бизнесе.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-6">
              <Button size="lg" asChild className="bg-[#003135] text-[#d4af37] hover:bg-[#004B49] shadow-xl px-10 font-black h-14 rounded-full border border-[#d4af37]/10">
                <Link href="/dashboard/client-matching">Найти специалиста</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-background text-foreground hover:bg-muted border-border px-10 font-black h-14 rounded-full">
                Узнать больше
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                {landingHeroImage && (
                    <div className="relative aspect-[16/9] w-full max-w-5xl mx-auto rounded-3xl shadow-2xl overflow-hidden border border-border/50">
                        <Image
                            src={landingHeroImage.imageUrl}
                            alt="Artisan Showcase"
                            fill
                            className="object-cover"
                            data-ai-hint="luxury workshop"
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    </div>
                )}
            </div>
        </section>

        <section className="py-24 bg-card/30 border-y border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-headline font-black tracking-tight mb-4">Инструменты нового поколения</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
                От анализа рынка до AR-визуализации — TruePrice предоставляет все необходимое для роста.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {features.map((feature, index) => (
                <Card key={index} className="bg-card border-border hover:border-primary/40 transition-all duration-300 hover:shadow-lg rounded-2xl group">
                  <CardContent className="p-8 flex flex-col items-center text-center">
                    <div className="p-4 bg-primary/10 rounded-xl mb-6 group-hover:scale-105 transition-transform">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-headline font-bold mb-3 tracking-tight">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed font-medium">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#003135] border-t border-white/5 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-4">
            <Logo className="h-10 w-10 text-[#d4af37]" />
            <span className="text-4xl font-headline font-black tracking-tighter text-[#d4af37] uppercase">
              TruePrice
            </span>
          </div>
          <div className="mt-10 md:mt-0 text-center md:text-right">
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#d4af37]/90">
                &copy; 2026 TruePrice. Все права защищены.
              </p>
              <p className="mt-2 text-[10px] font-medium text-white/20 uppercase tracking-[0.1em]">
                Elite Business Ecosystem • Driven by Intelligence
              </p>
          </div>
        </div>
      </footer>
    </div>
  );
}