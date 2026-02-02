"use client";

import { useForm } from "react-hook-form";
import { useFormState } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { generateContentAction } from "@/app/dashboard/actions";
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
import { Copy, Bot, Upload, Hash, Share2 } from "lucide-react";
import { placeholderImages } from "@/lib/placeholder-images";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useState } from "react";

const contentSchema = z.object({
  productName: z.string().min(1, "Product name is required."),
  productCategory: z.string().min(1, "Product category is required."),
  photo: z
    .instanceof(File)
    .refine((file) => file.size > 0, "Product photo is required.")
    .refine(
      (file) => file.size < 4 * 1024 * 1024,
      "Photo must be less than 4MB."
    ),
});

type ContentFormValues = z.infer<typeof contentSchema>;

export default function ContentGeneratorPage() {
  const [state, formAction] = useFormState(generateContentAction, {});
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm<ContentFormValues>({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      productName: "",
      productCategory: "",
      photo: new File([], ""),
    },
  });

  const { formState, ...rest } = form;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      form.setValue("photo", file);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const placeholderImage = placeholderImages.find(p => p.id === 'content-gen-placeholder');

  return (
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-4">
        <Card>
          <CardHeader>
            <CardTitle>Auto-Content Generator</CardTitle>
            <CardDescription>
              Upload a photo and let AI do the writing.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                  <FormLabel>Product Photo</FormLabel>
                   <div className="relative aspect-video w-full rounded-md border-2 border-dashed border-muted-foreground/50">
                     <Image
                        src={preview || placeholderImage?.imageUrl || ''}
                        alt="Product preview"
                        fill
                        className="object-cover rounded-md"
                        data-ai-hint={placeholderImage?.imageHint}
                      />
                   </div>
                  <FormControl>
                    <Input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="!ring-0 !ring-offset-0"
                    />
                  </FormControl>
                  <FormMessage>{formState.errors.photo?.message}</FormMessage>
                </div>
                <FormField
                  control={form.control}
                  name="productName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Sunrise Arch Earrings" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="productCategory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Category</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jewelry" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <Button type="submit" disabled={formState.isSubmitting} className="w-full">
                  {formState.isSubmitting ? "Generating..." : "Generate Content"}
                  <Bot className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-8 space-y-4">
         {state?.error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}
        
        {state.result ? (
            <>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="flex items-center gap-2">
                           <Bot className="h-5 w-5" />
                           <CardTitle>Generated Description</CardTitle>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(state.result?.description || '')}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-foreground/80">{state.result?.description}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Hash className="h-5 w-5" />
                            <CardTitle>Generated Hashtags</CardTitle>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(state.result?.hashtags || '')}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-primary">{state.result?.hashtags}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Share2 className="h-5 w-5" />
                            <CardTitle>Generated Social Media Post</CardTitle>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(state.result?.socialMediaPost || '')}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-foreground/80 whitespace-pre-wrap">{state.result?.socialMediaPost}</p>
                    </CardContent>
                </Card>
            </>
        ) : (
            <div className="flex items-center justify-center h-full rounded-lg border border-dashed shadow-sm">
                <div className="text-center text-muted-foreground">
                    <Bot className="mx-auto h-12 w-12" />
                    <p className="mt-4">Your generated content will appear here.</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
