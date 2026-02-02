import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { portfolioItems } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function PortfolioPage() {
  return (
    <div>
        <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-2xl font-headline font-bold">Ваше портфолио</h1>
                <p className="text-muted-foreground">Коллекция ваших лучших работ.</p>
            </div>
            <Button>
                <Plus className="mr-2 h-4 w-4" />
                Добавить работу
            </Button>
        </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {portfolioItems.map((item) => (
          item && item.imageUrl && (
            <Card key={item.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-w-4 aspect-h-3">
                  <Image
                    src={item.imageUrl}
                    alt={item.description || "Portfolio item"}
                    width={600}
                    height={400}
                    className="object-cover"
                    data-ai-hint={item.imageHint}
                  />
                </div>
              </CardContent>
              <CardFooter className="p-4">
                <p className="text-sm text-muted-foreground truncate">{item.description}</p>
              </CardFooter>
            </Card>
          )
        ))}
      </div>
    </div>
  );
}
