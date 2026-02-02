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
    title: "AI-Powered Content Generation",
    description: "Generate engaging social media posts and product descriptions in seconds.",
  },
  {
    icon: <DollarSign className="w-8 h-8 text-primary" />,
    title: "Automated Pricing",
    description: "Get optimal pricing suggestions based on costs, time, and market demand.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "AI Client Matching",
    description: "Connect with clients who are the perfect fit for your skills and services.",
  },
  {
    icon: <Palette className="w-8 h-8 text-primary" />,
    title: "Profile & Portfolio Builder",
    description: "Create a stunning profile and portfolio that showcases your unique talent.",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: "AR Product Visualization",
    description: "Let customers preview your products in their own space with augmented reality.",
  },
  {
    icon: <Wand2 className="w-8 h-8 text-primary" />,
    title: "Integrated Scheduling",
    description: "Manage appointments and availability seamlessly with calendar integration.",
  },
];

export default function LandingPage() {
  const landingHeroImage = placeholderImages.find(p => p.id === "landing-hero");
  const landingFeatureImage1 = placeholderImages.find(p => p.id === "landing-feature-1");
  const landingFeatureImage2 = placeholderImages.find(p => p.id === "landing-feature-2");

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-headline font-bold">CraftSync AI</span>
        </Link>
        <Button asChild>
          <Link href="/dashboard">Get Started</Link>
        </Button>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32">
          <div
            aria-hidden="true"
            className="absolute inset-0 top-0 h-full w-full bg-primary/10 [mask-image:radial-gradient(100%_100%_at_top,white,transparent)]"
          />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
              Your AI Co-pilot for Creative Business
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
              CraftSync is the all-in-one platform that combines social commerce, service marketplace, and an AI business assistant to help you thrive.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/dashboard">Enter Dashboard</Link>
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                {landingHeroImage && (
                    <div className="relative aspect-[16/9] w-full max-w-5xl mx-auto rounded-xl shadow-2xl overflow-hidden">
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
              <h2 className="text-3xl md:text-4xl font-headline font-bold">The Ultimate Toolkit for Creators</h2>
              <p className="mt-4 text-lg text-foreground/70 max-w-2xl mx-auto">
                From content creation to financial planning, our AI companion "Artemis" has you covered.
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
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">From Photo to Promotion in a Click</h2>
                    <p className="text-foreground/80">
                        Upload a photo of your work, and our AI will instantly generate compelling descriptions, relevant hashtags, and ready-to-publish social media posts. Spend less time on marketing and more time creating.
                    </p>
                    <Button asChild className="mt-4">
                        <Link href="/dashboard/content-generator">Try Content Generator</Link>
                    </Button>
                </div>
                 {landingFeatureImage1 && (
                    <div className="relative aspect-square rounded-xl shadow-lg overflow-hidden">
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
                    <div className="relative aspect-square rounded-xl shadow-lg overflow-hidden md:order-2">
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
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Find Your Perfect Creative Partner</h2>
                    <p className="text-foreground/80">
                        Describe your project, and our AI will match you with the best craftspeople for the job. We analyze skills, style, budget, and timeline to find your ideal collaborator.
                    </p>
                    <Button asChild className="mt-4">
                        <Link href="/dashboard/client-matching">Find a Specialist</Link>
                    </Button>
                </div>
            </div>
        </section>

      </main>

      <footer className="bg-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo className="h-7 w-7" />
            <span className="text-lg font-headline font-bold">CraftSync AI</span>
          </div>
          <p className="mt-4 md:mt-0 text-sm">&copy; {new Date().getFullYear()} CraftSync AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
