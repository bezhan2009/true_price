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
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild className="text-white hover:bg-white/10 hidden sm:inline-flex">
              <Link href="/dashboard/pricing">Инструменты</Link>
            </Button>
            <Button asChild className="bg-[#d4af37] text-[#003135] hover:bg-[#c4a030] transition-colors px-6 font-bold rounded-full">
              <Link href="/dashboard">Личный кабинет</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-12 md:py-24">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] text-sm font-bold uppercase tracking-widest">
              ИИ-аналитика прибыли
            </div>
            <h1 className="text-4xl md:text-7xl font-headline font-black tracking-tighter mb-6 text-white leading-[1.1]">
              Идеальная цена для вашего <span className="text-[#38bdf8]">бизнеса</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-10 font-medium leading-relaxed">
              Автоматизируйте расчет себестоимости, анализируйте рынок и повышайте маржинальность с помощью TruePrice AI — вашего персонального финансового стратега.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="bg-[#d4af37] text-[#003135] hover:bg-[#c4a030] px-8 font-bold h-14 text-lg rounded-full">
                <Link href="/dashboard/pricing">Рассчитать стоимость</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-white border-white/20 hover:bg-white/10 px-8 font-bold h-14 text-lg rounded-full">
                <Link href="/dashboard/ai-chat">Спросить ассистента</Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-square w-full max-w-lg mx-auto bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-3xl overflow-hidden shadow-2xl border border-white/5">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt="TruePrice AI Analytics"
                fill
                className="object-cover opacity-90 mix-blend-overlay"
                priority
                data-ai-hint="business analysis"
              />
            )}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#003135]/80 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-2xl transform -rotate-3">
                    <div className="text-[#d4af37] text-4xl font-black mb-2">$4,205.00</div>
                    <div className="text-white/60 text-sm font-bold uppercase tracking-widest">Оптимальная цена</div>
                </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#003135] py-16 border-t border-white/5">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
                <div className="flex items-center gap-4">
                    <Logo className="h-10 w-10 text-[#d4af37]" />
                    <span className="text-3xl font-headline font-black tracking-tighter text-[#d4af37] uppercase">
                    TruePrice
                    </span>
                </div>
                <nav className="flex flex-wrap justify-center gap-8 text-white/60 font-medium">
                    <Link href="/dashboard/pricing" className="hover:text-[#d4af37] transition-colors">Цены</Link>
                    <Link href="/dashboard/ai-chat" className="hover:text-[#d4af37] transition-colors">Ассистент</Link>
                    <Link href="/dashboard/content-generator" className="hover:text-[#d4af37] transition-colors">Маркетинг</Link>
                    <Link href="/dashboard/profile" className="hover:text-[#d4af37] transition-colors">Аккаунт</Link>
                </nav>
            </div>
            <div className="text-center pt-8 border-t border-white/5">
                <p className="text-sm font-medium text-white/30 uppercase tracking-[0.2em]">
                &copy; 2026 TruePrice AI. Платформа интеллектуального ценообразования.
                </p>
            </div>
        </div>
      </footer>
    </div>
  );
}
