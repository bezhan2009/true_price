import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Scan } from "lucide-react";

export default function ArPreviewPage() {
  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
            <Scan className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="mt-4 font-headline text-2xl">AR-визуализация продукта</CardTitle>
          <CardDescription>
            Позвольте клиентам просматривать товары в своем пространстве с помощью дополненной реальности.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Эта функция в настоящее время находится в разработке. Скоро вы сможете загружать 3D-модели своих продуктов и создавать AR-возможности для своих клиентов прямо с этой страницы.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
