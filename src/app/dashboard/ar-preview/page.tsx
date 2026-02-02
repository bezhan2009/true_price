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
          <CardTitle className="mt-4 font-headline text-2xl">AR Product Visualization</CardTitle>
          <CardDescription>
            Allow customers to preview products in their own space using augmented reality.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This feature is currently under development. Soon, you'll be able to upload 3D models of your products and generate AR experiences for your customers right from this page.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
