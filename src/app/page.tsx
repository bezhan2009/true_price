import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const heroImage = placeholderImages.find(p => p.id === 'landing-hero');

  return (
    <div className="flex flex-col min-h-screen bg-[#003135]">
      <header className="sticky top-0 z-50 bg-[#003135] border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-[#d4af37]" />
            <span className="text-xl font-headline font-black text-[#d4af37] tracking-tight uppercase">TruePrice</span>
          </Link>
          <Button asChild className="bg-[#003135] text-[#d4af37] border border-[#d4af37]/20 hover:bg-white/10 transition-colors px-6 font-bold rounded-full">
            <Link href="/dashboard">Личный кабинет</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-12 md:py-20">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tighter mb-6 text-[#38bdf8]">
              Идеальная цена для вашего товара с TruePrice AI
            </h1>
            <p className="text-lg md:text-xl text-white max-w-2xl mb-10 font-medium leading-relaxed">
              Автоматизируйте расчет стоимости, анализируйте рынок и повышайте маржинальность вашего бизнеса с помощью продвинутого ИИ-аналитика.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="bg-[#003135] text-white hover:bg-white/10 px-8 font-bold h-12 rounded-full border border-white/20">
                <Link href="/dashboard/pricing">Рассчитать цену</Link>
              </Button>
              <Button size="lg" variant="ghost" asChild className="text-white hover:bg-white/5 px-8 font-bold h-12 rounded-full border border-transparent">
                <Link href="/dashboard/ai-chat">Спросить совета</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="AI Pricing Analytics"
                fill
                className="object-contain"
                priority
                data-ai-hint="business analytics"
              />
            )}
          </div>
        </div>
      </main>

      <footer className="bg-[#003135] py-12 border-t border-white/10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <Logo className="h-10 w-10 text-[#d4af37]" />
            <span className="text-3xl font-headline font-black tracking-tighter text-[#d4af37] uppercase">
              TruePrice
            </span>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm font-medium text-white/50 uppercase tracking-widest">
              &copy; 2026 TruePrice AI. Платформа умного ценообразования.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
