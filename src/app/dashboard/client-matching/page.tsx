"use client";

import { useForm } from "react-hook-form";
import { useFormState } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { matchClientsAction } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, Zap, Users } from "lucide-react";
import { placeholderImages } from "@/lib/placeholder-images";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

const clientNeedsSchema = z.object({
  projectDescription: z.string().min(10, "Пожалуйста, предоставьте подробное описание."),
  desiredSkills: z.string().min(3, "Пожалуйста, укажите хотя бы один навык."),
  budget: z.coerce.number().min(0, "Бюджет должен быть положительным числом."),
  timeline: z.string().min(3, "Пожалуйста, укажите сроки."),
  stylePreferences: z.string().min(3, "Пожалуйста, опишите ваши предпочтения по стилю."),
});

type ClientNeedsForm = z.infer<typeof clientNeedsSchema>;

export default function ClientMatchingPage() {
  const [state, formAction] = useFormState(matchClientsAction, {});
  const form = useForm<ClientNeedsForm>({
    resolver: zodResolver(clientNeedsSchema),
    defaultValues: {
      projectDescription: "",
      desiredSkills: "",
      budget: 1000,
      timeline: "",
      stylePreferences: "",
    },
  });

  const { formState, ...rest } = form;

  return (
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-4">
        <Card>
          <CardHeader>
            <CardTitle>Найти специалиста</CardTitle>
            <CardDescription>
              Опишите свой проект, и наш ИИ найдет идеального исполнителя.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-4">
                <FormField
                  control={form.control}
                  name="projectDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Описание проекта</FormLabel>
                      <FormControl>
                        <Textarea placeholder="например, Пользовательский логотип для моего нового кофейного бренда..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="desiredSkills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Желаемые навыки</FormLabel>
                      <FormControl>
                        <Input placeholder="например, Брендинг, Иллюстрация" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Бюджет ($)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="timeline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Сроки</FormLabel>
                      <FormControl>
                        <Input placeholder="например, 2-4 недели" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stylePreferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Предпочтения по стилю</FormLabel>
                      <FormControl>
                        <Input placeholder="например, Минимализм, Винтаж" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={formState.isSubmitting} className="w-full">
                  {formState.isSubmitting ? "Подбираем..." : "Найти исполнителя"}
                  <Zap className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-8">
        <Card className="min-h-full">
          <CardHeader>
            <CardTitle>Подобранные мастера</CardTitle>
            <CardDescription>
              Лучшие рекомендации, основанные на ваших потребностях.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state?.error && (
              <Alert variant="destructive">
                <AlertTitle>Ошибка</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}
            {state?.result && state.result.length > 0 && (
              <div className="space-y-4">
                {state.result.map((match, index) => {
                  const image = placeholderImages.find(p => p.id === `craftsperson-${index + 1}`);
                  return (
                    <Card key={match.craftspersonName}>
                      <CardHeader className="flex flex-row items-start gap-4">
                        {image && 
                            <Image
                                src={image.imageUrl}
                                alt={match.craftspersonName}
                                width={80}
                                height={80}
                                className="rounded-full border"
                                data-ai-hint={image.imageHint}
                            />
                        }
                        <div className="flex-1">
                          <CardTitle>{match.craftspersonName}</CardTitle>
                          <div className="text-sm text-muted-foreground flex items-center gap-2">
                             <Badge variant="secondary" className="bg-primary/10 text-primary">Совпадение {match.matchScore}%</Badge>
                          </div>
                        </div>
                        <Button variant="secondary">Просмотр профиля</Button>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">{match.reason}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
             {!state?.result && !formState.isSubmitting && (
                <div className="text-center text-muted-foreground py-16">
                    <Users className="mx-auto h-12 w-12" />
                    <p className="mt-4">Найденные специалисты появятся здесь.</p>
                </div>
            )}
            {formState.isSubmitting && <div className="text-center text-muted-foreground py-16">Ищем лучших исполнителей для вас...</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
