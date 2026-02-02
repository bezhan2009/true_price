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
import { DollarSign, Percent, Tag, Lightbulb } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const pricingSchema = z.object({
  productDescription: z.string().min(10, "Please provide a detailed description."),
  materialCosts: z.coerce.number().min(0, "Material costs must be a positive number."),
  laborHours: z.coerce.number().min(0, "Labor hours must be a positive number."),
  marketAnalysis: z.string().min(10, "Please provide some market context."),
  desiredProfitMargin: z.coerce.number().min(0, "Profit margin must be a positive number."),
});

type PricingFormValues = z.infer<typeof pricingSchema>;

export default function PricingPage() {
  const [state, formAction] = useFormState(getPricingRecommendationAction, {});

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

  return (
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-5">
        <Card>
          <CardHeader>
            <CardTitle>Pricing Wizard</CardTitle>
            <CardDescription>
              Get AI-powered pricing recommendations for your products.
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
                      <FormLabel>Product Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Hand-poured soy wax candle with lavender scent..." {...field} />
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
                      <FormLabel>Market Analysis</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Similar candles on Etsy sell for $20-$30..." {...field} />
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
                        <FormLabel>Material Costs ($)</FormLabel>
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
                        <FormLabel>Labor Hours</FormLabel>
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
                        <FormLabel>Profit Margin (%)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" disabled={formState.isSubmitting} className="w-full">
                    {formState.isSubmitting ? "Calculating..." : "Get Recommendation"}
                    <DollarSign className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-7 space-y-4">
         {state?.error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}
        
        {state.result ? (
            <>
                <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                        <div className="flex items-center gap-2 text-primary">
                            <DollarSign className="h-6 w-6" />
                            <CardTitle className="text-2xl font-headline">Recommended Price</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-5xl font-bold text-primary">${state.result.recommendedPrice.toFixed(2)}</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center gap-2">
                        <Tag className="h-5 w-5 text-muted-foreground" />
                        <CardTitle>Discount Strategy</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-foreground/80">{state.result.discountStrategy}</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-muted-foreground" />
                        <CardTitle>Pricing Rationale</CardTitle>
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
                    <p className="mt-4">Your pricing recommendation will appear here.</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
