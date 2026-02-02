"use client";

import { useForm } from "react-hook-form";
import { useFormState } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getPricingRecommendationAction } from "@/app/dashboard/actions";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DollarSign, Percent, Tag, Lightbulb, Loader } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const pricingSchema = z.object({
  productDescription: z.string().min(10, "Пожалуйста, предоставьте подробное описание."),
  materialCosts: z.coerce.number().min(0, "Стоимость материалов должна быть положительным числом."),
  laborHours: z.coerce.number().min(0, "Рабочие часы должны быть положительным числом."),
  marketAnalysis: z.string().min(10, "Пожалуйста, предоставьте некоторый рыночный контекст."),
  desiredProfitMargin: z.coerce.number().min(0, "Маржа прибыли должна быть положительным числом."),
});

type PricingFormValues = z.infer<typeof pricingSchema>;

export default function PricingPage() {
  const [state, formAction] = useFormState(getPricingRecommendationAction, {});
  const { toast } = useToast();

  const form = useForm<PricingFormValues>({
    resolver: zodResolver(pricingSchema),
    defaultValues: {
      productDescription: "",
      materialCosts: 0,
      laborHours: 0,
      marketAnalysis: "",
      desiredProfitMargin: 20,
    },
  });
  
  const { formState, ...rest } = form;

  useEffect(() => {
    if (state.result) {
      toast({
        title: "Рекомендация готова!",
        description: "Мы рассчитали оптимальную цену для вашего продукта.",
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
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-5">
        <Card>
          <CardHeader>
            <CardTitle>Мастер ценообразования</CardTitle>
            <CardDescription>
              Получите рекомендации по ценообразованию на основе ИИ.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-4">
                <FormField
                  control={form.control}
                  name="productDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Описание продукта</FormLabel>
                      <FormControl>
                        <Textarea placeholder="например, Соевая свеча ручной работы с ароматом лаванды..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="marketAnalysis"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Анализ рынка</FormLabel>
                      <FormControl>
                        <Textarea placeholder="например, Похожие свечи на Etsy продаются за $20-$30..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                   <FormField
                    control={form.control}
                    name="materialCosts"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Затраты ($)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="laborHours"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Рабочие часы</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="desiredProfitMargin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Маржа (%)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" disabled={formState.isSubmitting} className="w-full">
                    {formState.isSubmitting ? "Расчет..." : "Получить рекомендацию"}
                    {formState.isSubmitting ? <Loader className="animate-spin" /> : <DollarSign />}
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
                <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                        <Skeleton className="h-8 w-3/5" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-14 w-2/5" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                         <Skeleton className="h-7 w-2/5" />
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-4/6" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <Skeleton className="h-7 w-2/5" />
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </CardContent>
                </Card>
            </div>
        ) : state.result ? (
            <>
                <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                        <div className="flex items-center gap-2 text-primary">
                            <DollarSign className="h-6 w-6" />
                            <CardTitle className="text-2xl font-headline">Рекомендуемая цена</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold text-primary">${state.result.recommendedPrice.toFixed(2)}</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center gap-2">
                        <Tag className="h-5 w-5 text-muted-foreground" />
                        <CardTitle>Стратегия скидок</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-foreground/80">{state.result.discountStrategy}</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-muted-foreground" />
                        <CardTitle>Обоснование цены</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-foreground/80">{state.result.pricingRationale}</p>
                    </CardContent>
                </Card>
            </>
        ) : (
            <div className="flex items-center justify-center h-full rounded-lg border border-dashed shadow-sm">
                <div className="text-center text-muted-foreground">
                    <DollarSign className="mx-auto h-12 w-12" />
                    <p className="mt-4">Ваша ценовая рекомендация появится здесь.</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
