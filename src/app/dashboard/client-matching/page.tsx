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
  projectDescription: z.string().min(10, "Please provide a detailed description."),
  desiredSkills: z.string().min(3, "Please list at least one skill."),
  budget: z.coerce.number().min(0, "Budget must be a positive number."),
  timeline: z.string().min(3, "Please specify a timeline."),
  stylePreferences: z.string().min(3, "Please describe your style preference."),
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
            <CardTitle>Find a Specialist</CardTitle>
            <CardDescription>
              Describe your project, and our AI will find the perfect match.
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
                      <FormLabel>Project Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., A custom logo for my new coffee brand..." {...field} />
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
                      <FormLabel>Desired Skills</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Branding, Illustration" {...field} />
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
                      <FormLabel>Budget ($)</FormLabel>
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
                      <FormLabel>Timeline</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 2-4 weeks" {...field} />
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
                      <FormLabel>Style Preferences</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Minimalist, Vintage" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={formState.isSubmitting} className="w-full">
                  {formState.isSubmitting ? "Matching..." : "Find My Match"}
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
            <CardTitle>Matched Craftspeople</CardTitle>
            <CardDescription>
              Top recommendations based on your project needs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state?.error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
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
                             <Badge variant="secondary" className="bg-primary/10 text-primary">{match.matchScore}% Match</Badge>
                          </div>
                        </div>
                        <Button variant="secondary">View Profile</Button>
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
                    <p className="mt-4">Your matched specialists will appear here.</p>
                </div>
            )}
            {formState.isSubmitting && <div className="text-center text-muted-foreground py-16">Finding the best matches for you...</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
