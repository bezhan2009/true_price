"use server";

import { z } from "zod";
import {
  generateProductDescriptions,
  GenerateProductDescriptionsInput,
} from "@/ai/flows/generate-product-descriptions";
import {
  automatedPricingRecommendations,
  AutomatedPricingRecommendationsInput,
} from "@/ai/flows/automated-pricing-recommendations";
import {
  matchClientsWithCraftspeople,
  ClientNeeds,
} from "@/ai/flows/match-clients-with-craftspeople";
import { craftspeople } from "@/lib/placeholder-data";
import type {
  ContentGenerationResult,
  PricingResult,
  ClientMatchingResult,
} from "@/lib/types";

// Content Generation Action
const contentSchema = z.object({
  productName: z.string().min(1, "Product name is required."),
  productCategory: z.string().min(1, "Product category is required."),
  photo: z
    .instanceof(File)
    .refine((file) => file.size > 0, "Product photo is required.")
    .refine(
      (file) => file.size < 4 * 1024 * 1024,
      "Photo must be less than 4MB."
    )
    .refine(
      (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "Only .jpg, .png, and .webp formats are supported."
    ),
});

type ContentState = {
  result?: ContentGenerationResult;
  error?: string;
  fieldErrors?: { [key: string]: string[] };
};

export async function generateContentAction(
  prevState: ContentState,
  formData: FormData
): Promise<ContentState> {
  const validatedFields = contentSchema.safeParse({
    productName: formData.get("productName"),
    productCategory: formData.get("productCategory"),
    photo: formData.get("photo"),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { productName, productCategory, photo } = validatedFields.data;

  try {
    const buffer = Buffer.from(await photo.arrayBuffer());
    const photoDataUri = `data:${photo.type};base64,${buffer.toString(
      "base64"
    )}`;

    const input: GenerateProductDescriptionsInput = {
      productName,
      productCategory,
      photoDataUri,
    };

    const result = await generateProductDescriptions(input);
    return { result };
  } catch (e) {
    const error = e instanceof Error ? e.message : "An unknown error occurred.";
    return { error };
  }
}

// Pricing Recommendation Action
const pricingSchema = z.object({
  productDescription: z.string().min(1, "Product description is required."),
  materialCosts: z.coerce.number().min(0, "Material costs must be positive."),
  laborHours: z.coerce.number().min(0, "Labor hours must be positive."),
  marketAnalysis: z.string().min(1, "Market analysis is required."),
  desiredProfitMargin: z.coerce
    .number()
    .min(0, "Profit margin must be positive."),
});

type PricingState = {
  result?: PricingResult;
  error?: string;
  fieldErrors?: { [key: string]: string[] };
};

export async function getPricingRecommendationAction(
  prevState: PricingState,
  formData: FormData
): Promise<PricingState> {
  const validatedFields = pricingSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: AutomatedPricingRecommendationsInput = validatedFields.data;
    const result = await automatedPricingRecommendations(input);
    return { result };
  } catch (e) {
    const error = e instanceof Error ? e.message : "An unknown error occurred.";
    return { error };
  }
}

// Client Matching Action
const clientNeedsSchema = z.object({
  projectDescription: z.string().min(1, "Project description is required."),
  desiredSkills: z.string().min(1, "Desired skills are required."),
  budget: z.coerce.number().min(0, "Budget must be a positive number."),
  timeline: z.string().min(1, "Timeline is required."),
  stylePreferences: z.string().min(1, "Style preferences are required."),
});

type MatchingState = {
  result?: ClientMatchingResult;
  error?: string;
  fieldErrors?: { [key:string]: string[]};
}

export async function matchClientsAction(
  prevState: MatchingState,
  formData: FormData
): Promise<MatchingState> {
    const validatedFields = clientNeedsSchema.safeParse(
        Object.fromEntries(formData.entries())
    );

    if (!validatedFields.success) {
        return {
            error: "Invalid input.",
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        }
    }

    try {
        const clientNeeds: ClientNeeds = validatedFields.data;
        const result = await matchClientsWithCraftspeople(clientNeeds, craftspeople);
        // Sort by match score descending
        const sortedResult = result.sort((a, b) => b.matchScore - a.matchScore);
        return { result: sortedResult };

    } catch (e) {
        const error = e instanceof Error ? e.message : "An unknown error occurred.";
        return { error };
    }
}
