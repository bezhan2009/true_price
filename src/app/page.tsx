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
  const landingFeatureImage1 = placeholderImages.find(p => p.id === "landing-feature-1");
  const landingFeatureImage2 = placeholderImages.find(p => p.id === "landing-feature-2");

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-[#003135] shadow-2xl border-b border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Logo className="h-8 w-8 text-white group-hover:scale-110 transition-transform" />
            <span className="text-xl font-headline font-black text-white tracking-tight">CraftSync AI</span>
          </Link>
          <Button asChild className="bg-[#003135] text-white border border-white/20 hover:bg-white/10 transition-colors px-6 font-bold">
            <Link href="/dashboard">Начать</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32">
          <div
            aria-hidden="true"
            className="absolute inset-0 top-0 h-full w-full bg-primary/5 [mask-image:radial-gradient(100%_100%_at_top,white,transparent)]"
          />
          <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter mb-8 text-foreground/90">
              Ваш ИИ-помощник для творческого бизнеса
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto font-medium">
              CraftSync - это универсальная платформа, которая сочетает в себе социальную коммерцию, рынок услуг и бизнес-помощника с ИИ, чтобы помочь вам процветать.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-6">
              <Button size="lg" asChild className="bg-[#003135] text-white hover:bg-[#004B49] shadow-2xl px-10 font-black h-14 rounded-full border border-white/10">
                <Link href="/dashboard">Начать</Link>
              </Button>
              <Button size="lg" asChild variant="default" className="bg-primary text-white shadow-2xl px-10 font-black h-14 rounded-full">
                <Link href="/dashboard">Перейти в панель</Link>
              </Button>
              <Button size="lg" variant="outline" className="z-30 bg-black text-white hover:bg-black/80 border-white/10 px-10 font-black h-14 rounded-full">
                Узнать больше
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                {landingHeroImage && (
                    <div className="relative aspect-[16/9] w-full max-w-5xl mx-auto rounded-3xl shadow-[0_40px_100px_-15px_rgba(0,0,0,0.8)] overflow-hidden ring-1 ring-white/5">
                        <Image
                            src={landingHeroImage.imageUrl}
                            alt={landingHeroImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={landingHeroImage.imageHint}
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    </div>
                )}
            </div>
        </section>

        <section className="py-24 bg-card/20 border-y border-white/[0.02]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-headline font-black tracking-tight mb-4">Лучший набор инструментов для творцов</h2>
              <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-medium">
                От создания контента до финансового планирования, наш ИИ-компаньон "Артемида" поможет вам.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {features.map((feature, index) => (
                <Card key={index} className="bg-card/40 backdrop-blur-md border-white/5 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 shadow-xl rounded-3xl group">
                  <CardContent className="p-8 flex flex-col items-center text-center">
                    <div className="p-4 bg-[#003135]/20 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-500">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-headline font-bold mb-3 tracking-tight">{feature.title}</h3>
                    <p className="text-foreground/50 leading-relaxed font-medium">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-20 items-center">
                <div className="space-y-8">
                    <h2 className="text-4xl md:text-5xl font-headline font-black leading-tight bg-gradient-to-br from-primary via-blue-400 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(103,58,183,0.2)]">
                        От фото до продвижения в один клик
                    </h2>
                    <p className="text-xl text-foreground/60 leading-relaxed font-medium">
                        Загрузите фотографию своей работы, и наш ИИ мгновенно создаст убедительные описания, релевантные хэштеги и готовые к публикации посты в социальных сетях. Тратьте меньше времени на маркетинг и больше на творчество.
                    </p>
                    <Button asChild size="lg" className="bg-[#003135] text-white hover:bg-[#004B49] h-14 px-8 rounded-full font-black shadow-2xl">
                        <Link href="/dashboard/content-generator">Попробовать генератор контента</Link>
                    </Button>
                </div>
                 {landingFeatureImage1 && (
                    <div className="relative aspect-square rounded-3xl shadow-2xl overflow-hidden ring-1 ring-white/5">
                        <Image
                            src={landingFeatureImage1.imageUrl}
                            alt={landingFeatureImage1.description}
                            fill
                            className="object-cover"
                            data-ai-hint={landingFeatureImage1.imageHint}
                        />
                    </div>
                )}
            </div>
        </section>

        <section className="py-24 bg-card/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-20 items-center">
                 {landingFeatureImage2 && (
                    <div className="relative aspect-square rounded-3xl shadow-2xl overflow-hidden md:order-2 ring-1 ring-white/5">
                        <Image
                            src={landingFeatureImage2.imageUrl}
                            alt={landingFeatureImage2.description}
                            fill
                            className="object-cover"
                            data-ai-hint={landingFeatureImage2.imageHint}
                        />
                    </div>
                )}
                <div className="space-y-8 md:order-1">
                    <h2 className="text-4xl md:text-5xl font-headline font-black leading-tight bg-gradient-to-br from-primary via-blue-400 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(103,58,183,0.2)]">
                      Найдите своего идеального творческого партнера
                    </h2>
                    <p className="text-xl text-foreground/60 leading-relaxed font-medium">
                        Опишите свой проект, и наш ИИ подберет для вас лучших мастеров. Мы анализируем навыки, стиль, бюджет и сроки, чтобы найти вашего идеального соавтора.
                    </p>
                    <Button asChild size="lg" className="bg-[#003135] text-white hover:bg-[#004B49] h-14 px-8 rounded-full font-black shadow-2xl">
                        <Link href="/dashboard/client-matching">Найти специалиста</Link>
                    </Button>
                </div>
            </div>
        </section>
      </main>

      <footer className="titanium-footer border-t border-white/10 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-4 group cursor-default">
            <Logo className="h-10 w-10 text-[#d4af37] filter drop-shadow-[0_0_12px_rgba(212,175,55,0.6)] transition-all duration-700 group-hover:scale-110" />
            <span className="text-3xl font-headline font-black tracking-tighter copper-gold-text">
              CraftSync AI
            </span>
          </div>
          <div className="mt-10 md:mt-0 text-right">
              <p className="text-[11px] font-black tracking-[0.3em] uppercase copper-gold-text opacity-90">
                &copy; 2026 CraftSync AI. Все права защищены.
              </p>
              <p className="mt-2 text-[10px] font-bold text-white/20 uppercase tracking-[0.1em]">
                Elite Artisan Ecosystem • Powered by Artemis AI
              </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
      </footer>
    </div>
  );
}