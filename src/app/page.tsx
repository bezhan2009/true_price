import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";
import { Calculator, Target, BarChart3, TrendingUp, Zap, Sparkles } from "lucide-react";

const features = [
  {
    title: "Интеллектуальный прайсинг",
    description: "Автоматический расчёт идеальной цены товара на основе нейросетевого анализа конкурентов и ваших реальных затрат.",
    icon: Calculator,
    color: "text-indigo-400",
    bgColor: "bg-indigo-500/10",
  },
  {
    title: "Анализ конкурентов",
    description: "ИИ сканирует рынок и подсказывает, как выделиться на фоне похожих предложений.",
    icon: Target,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Прогноз маржинальности",
    description: "Визуализируйте свою прибыль при разных сценариях цены и объема продаж.",
    icon: BarChart3,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Динамическое ценообразование",
    description: "Адаптируйте цены под праздники, сезонность или изменения стоимости сырья.",
    icon: TrendingUp,
    color: "text-indigo-400",
    bgColor: "bg-indigo-500/10",
  },
  {
    title: "Психология цен",
    description: "Советы по использованию 'якорных' цен и психологических порогов восприятия.",
    icon: Zap,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "ИИ Бизнес-коуч",
    description: "Ваш персональный советник по стратегии масштабирования вашего бренда.",
    icon: Sparkles,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
];

export default function LandingPage() {
  const fashionSketch = placeholderImages.find(p => p.id === 'landing-feature-2') || placeholderImages[0];

  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/40 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-blue-400" />
            <span className="text-xl font-headline font-black text-blue-400 tracking-tight uppercase">CraftSync AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button asChild className="bg-[#7e22ce] text-white hover:bg-[#6b21a8] transition-all hover:scale-105 active:scale-95 px-6 font-bold rounded-full border-none">
              <Link href="/dashboard">Начать с AI</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Section 1: Hero (AI Assistant Focus) */}
        <section className="flex items-center justify-center py-24 md:py-32 text-center">
          <div className="container mx-auto px-4 space-y-10 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-white leading-tight">
              Ваш ИИ-помощник для творческого бизнеса
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-medium leading-relaxed">
              CraftSync - это универсальная платформа, которая сочетает в себе социальную коммерцию, рынок услуг и бизнес-помощника с ИИ, чтобы помочь вам процветать.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                size="lg" 
                asChild 
                className="bg-[#7e22ce] text-white hover:bg-[#6b21a8] px-10 font-bold h-14 text-lg rounded-md border-none transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_0_25px_rgba(126,34,206,0.6)]"
              >
                <Link href="/dashboard">Перейти в панель</Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                asChild 
                className="border-white/20 text-white hover:bg-white/5 px-10 font-bold h-14 text-lg rounded-md transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <Link href="/dashboard/ai-chat">Узнать больше</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Section 2: Partner Matching (In the Middle) */}
        <section className="py-20 bg-transparent">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-8">
              <h2 className="text-4xl md:text-5xl font-headline font-medium italic tracking-tight bg-gradient-to-r from-indigo-300 via-purple-400 to-indigo-300 bg-clip-text text-transparent leading-[1.15] antialiased">
                Найдите своего идеального творческого партнера
              </h2>
              <p className="text-lg text-white max-w-xl font-medium leading-relaxed">
                Опишите свой проект, и наш ИИ подберет для вас лучших мастеров. Мы анализируем навыки, стиль, бюджет и сроки, чтобы найти вашего идеального соавтора.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild className="bg-[#7e22ce] text-white hover:bg-[#6b21a8] px-10 font-bold h-12 text-md rounded-md border-none transition-all hover:scale-105 active:scale-95">
                  <Link href="/dashboard/client-matching">Найти специалиста</Link>
                </Button>
              </div>
            </div>
            {/* Larger image with no background container frame */}
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:ml-auto">
              <div className="relative h-full w-full rounded-xl overflow-hidden">
                <Image
                  src={fashionSketch.imageUrl}
                  alt="Fashion Sketch Illustration"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                  data-ai-hint="fashion sketch"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Feature Cards (At the Bottom, narrow and premium) */}
        <section className="py-20 border-t border-white/5">
          <div className="container mx-auto px-4 flex justify-center">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="bg-[#111111]/50 backdrop-blur-sm border border-white/5 rounded-2xl p-10 hover:border-purple-500/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 group flex flex-col items-start"
                >
                  <div className={`w-14 h-14 rounded-full ${feature.bgColor} flex items-center justify-center mb-6 shrink-0`}>
                    <feature.icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{feature.title}</h3>
                  <p className="text-white/50 leading-relaxed text-base">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black/80 backdrop-blur-md py-12 border-t border-white/5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <Logo className="h-10 w-10 text-blue-400" />
            <span className="text-3xl font-headline font-black tracking-tighter text-blue-400 uppercase">
              CraftSync AI
            </span>
          </div>
          <div className="text-blue-400/80 text-sm font-bold uppercase tracking-widest">
            © 2026 CRAFTSYNC AI. ВСЕ ПРАВА ЗАЩИЩЕНЫ.
          </div>
        </div>
      </footer>
    </div>
  );
}
