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
      <header className="sticky top-0 z-50 bg-[#003135] shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Logo className="h-8 w-8 text-white group-hover:scale-110 transition-transform" />
            <span className="text-xl font-headline font-black text-white tracking-tight">CraftSync AI</span>
          </Link>
          <Button asChild className="bg-[#003135] text-white border border-white/20 hover:bg-white/10 transition-colors">
            <Link href="/dashboard">Начать</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32">
          <div
            aria-hidden="true"
            className="absolute inset-0 top-0 h-full w-full bg-primary/10 [mask-image:radial-gradient(100%_100%_at_top,white,transparent)]"
          />
          <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-8">
              Ваш ИИ-помощник для творческого бизнеса
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
              CraftSync - это универсальная платформа, которая сочетает в себе социальную коммерцию, рынок услуг и бизнес-помощника с ИИ, чтобы помочь вам процветать.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild className="bg-[#003135] text-white hover:bg-[#004B49] shadow-lg">
                <Link href="/dashboard">Начать</Link>
              </Button>
              <Button size="lg" asChild variant="default" className="bg-primary text-white shadow-lg">
                <Link href="/dashboard">Перейти в панель</Link>
              </Button>
              <Button size="lg" variant="outline" className="z-30 bg-black text-white hover:bg-black/80 border-black">
                Узнать больше
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                {landingHeroImage && (
                    <div className="relative aspect-[16/9] w-full max-w-5xl mx-auto rounded-xl shadow-2xl overflow-hidden ring-1 ring-white/10">
                        <Image
                            src={landingHeroImage.imageUrl}
                            alt={landingHeroImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={landingHeroImage.imageHint}
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                )}
            </div>
        </section>

        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Лучший набор инструментов для творцов</h2>
              <p className="mt-4 text-lg text-foreground/70 max-w-2xl mx-auto">
                От создания контента до финансового планирования, наш ИИ-компаньон "Артемида" поможет вам.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="p-3 bg-primary/10 rounded-full mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-headline font-semibold mb-2">{feature.title}</h3>
                    <p className="text-foreground/70">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
                <div className="prose prose-lg">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(103,58,183,0.3)]">
                        От фото до продвижения в один клик
                    </h2>
                    <p className="text-foreground/80">
                        Загрузите фотографию своей работы, и наш ИИ мгновенно создаст убедительные описания, релевантные хэштеги и готовые к публикации посты в социальных сетях. Тратьте меньше времени на маркетинг и больше на творчество.
                    </p>
                    <Button asChild className="mt-4">
                        <Link href="/dashboard/content-generator">Попробовать генератор контента</Link>
                    </Button>
                </div>
                 {landingFeatureImage1 && (
                    <div className="relative aspect-square rounded-xl shadow-lg overflow-hidden ring-1 ring-white/10">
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

        <section className="py-16 md:py-24 bg-primary/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
                 {landingFeatureImage2 && (
                    <div className="relative aspect-square rounded-xl shadow-lg overflow-hidden md:order-2 ring-1 ring-white/10">
                        <Image
                            src={landingFeatureImage2.imageUrl}
                            alt={landingFeatureImage2.description}
                            fill
                            className="object-cover"
                            data-ai-hint={landingFeatureImage2.imageHint}
                        />
                    </div>
                )}
                <div className="prose prose-lg md:order-1">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(103,58,183,0.3)]">
                      Найдите своего идеального творческого партнера
                    </h2>
                    <p className="text-foreground/80">
                        Опишите свой проект, и наш ИИ подберет для вас лучших мастеров. Мы анализируем навыки, стиль, бюджет и сроки, чтобы найти вашего идеального соавтора.
                    </p>
                    <Button asChild className="mt-4">
                        <Link href="/dashboard/client-matching">Найти специалиста</Link>
                    </Button>
                </div>
            </div>
        </section>
      </main>

      <footer className="relative bg-[#121214] overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:2px_2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/20 pointer-events-none"></div>
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-black/60 to-transparent"></div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 group cursor-default">
            <Logo className="h-8 w-8 text-[#d4af37] drop-shadow-[0_0_10px_rgba(212,175,55,0.5)] transition-transform duration-500 group-hover:scale-110" />
            <span className="text-2xl font-headline font-black tracking-tighter bg-gradient-to-b from-[#f9e29c] via-[#d4af37] to-[#b8860b] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              CraftSync AI
            </span>
          </div>
          <p className="mt-8 md:mt-0 text-[12px] font-bold tracking-[0.15em] uppercase bg-gradient-to-b from-[#f9e29c] via-[#d4af37] to-[#b8860b] bg-clip-text text-transparent drop-shadow-sm opacity-80">
            &copy; {new Date().getFullYear()} CraftSync AI. Все права защищены.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"></div>
      </footer>
    </div>
  );
}
