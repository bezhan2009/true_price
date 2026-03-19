"use client";

import { useForm } from "react-hook-form";
import { useFormState } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getGiftRecommendationsAction } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Gift, Sparkles, Loader, ShoppingBag } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const giftSchema = z.object({
  recipientDescription: z.string().min(10, "Опишите получателя подробнее (минимум 10 символов)."),
});

type GiftFormValues = z.infer<typeof giftSchema>;

export default function GiftFinderPage() {
  const [state, formAction] = useFormState(getGiftRecommendationsAction, {});
  const { toast } = useToast();

  const form = useForm<GiftFormValues>({
    resolver: zodResolver(giftSchema),
    defaultValues: {
      recipientDescription: "",
    },
  });
  
  const { formState } = form;

  useEffect(() => {
    if (state.result) {
      toast({
        title: "Идеи готовы!",
        description: "ИИ подобрал несколько вариантов подарков.",
      });
    }
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-headline font-bold">ИИ Мастер подарков</h1>
        <p className="text-muted-foreground">Опишите человека, и мы найдем идеальный подарок ручной работы.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Параметры
              </CardTitle>
              <CardDescription>
                Чем больше деталей, тем точнее подбор.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form action={formAction} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="recipientDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>О получателе</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="например, Женщина 30 лет, любит минимализм, занимается йогой и ценит экологичные материалы..." 
                            className="min-h-[150px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={formState.isSubmitting} className="w-full">
                      {formState.isSubmitting ? "Ищем идеи..." : "Найти идеи"}
                      {formState.isSubmitting ? <Loader className="ml-2 h-4 w-4 animate-spin" /> : <Gift className="ml-2 h-4 w-4" />}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-7 space-y-4">
          {state?.error && !formState.isSubmitting && (
            <Alert variant="destructive">
                <AlertTitle>Ошибка</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
          
          {formState.isSubmitting ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <Skeleton className="h-5 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : state.result?.recommendations ? (
            <div className="grid gap-4">
              {state.result.recommendations.map((item, index) => (
                <Card key={index} className="hover:border-primary/50 transition-colors group">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full shrink-0 group-hover:bg-primary/20 transition-colors">
                      <ShoppingBag className="h-5 w-5 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-lg leading-tight">{item}</p>
                      <p className="text-sm text-muted-foreground">Уникальное предложение от мастеров CraftSync</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-[300px] rounded-lg border border-dashed">
              <div className="text-center text-muted-foreground">
                <Gift className="mx-auto h-12 w-12 opacity-20" />
                <p className="mt-4">Рекомендации появятся здесь после анализа.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
