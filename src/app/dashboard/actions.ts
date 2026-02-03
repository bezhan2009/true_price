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
  ChatResult,
} from "@/lib/types";
import { chat, type ChatInput } from "@/ai/flows/chat";

// Content Generation Action
const contentSchema = z.object({
  productName: z.string().min(1, "Название продукта обязательно."),
  productCategory: z.string().min(1, "Категория продукта обязательна."),
  photo: z
    .instanceof(File)
    .refine((file) => file.size > 0, "Фото продукта обязательно.")
    .refine(
      (file) => file.size < 4 * 1024 * 1024,
      "Фото должно быть меньше 4 МБ."
    )
    .refine(
      (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "Поддерживаются только форматы .jpg, .png и .webp."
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
      error: "Неверный ввод.",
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
    const error = e instanceof Error ? e.message : "Произошла неизвестная ошибка.";
    return { error };
  }
}

// Pricing Recommendation Action
const pricingSchema = z.object({
  productDescription: z.string().min(1, "Описание продукта обязательно."),
  materialCosts: z.coerce.number().min(0, "Стоимость материалов должна быть положительной."),
  laborHours: z.coerce.number().min(0, "Рабочие часы должны быть положительными."),
  marketAnalysis: z.string().min(1, "Анализ рынка обязателен."),
  desiredProfitMargin: z.coerce
    .number()
    .min(0, "Маржа прибыли должна быть положительной."),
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
      error: "Неверный ввод.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: AutomatedPricingRecommendationsInput = validatedFields.data;
    const result = await automatedPricingRecommendations(input);
    return { result };
  } catch (e) {
    const error = e instanceof Error ? e.message : "Произошла неизвестная ошибка.";
    return { error };
  }
}

// Client Matching Action
const clientNeedsSchema = z.object({
  projectDescription: z.string().min(1, "Описание проекта обязательно."),
  desiredSkills: z.string().min(1, "Требуемые навыки обязательны."),
  budget: z.coerce.number().min(0, "Бюджет должен быть положительным числом."),
  timeline: z.string().min(1, "Сроки обязательны."),
  stylePreferences: z.string().min(1, "Предпочтения по стилю обязательны."),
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
            error: "Неверный ввод.",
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
        const error = e instanceof Error ? e.message : "Произошла неизвестная ошибка.";
        return { error };
    }
}

// Chat Action
const chatSchema = z.object({
  message: z.string().min(1, "Сообщение не может быть пустым."),
  history: z.string().transform((str, ctx) => {
    try {
      if (str === "") return [];
      return JSON.parse(str);
    } catch (e) {
      ctx.addIssue({ code: "custom", message: "Invalid JSON" });
      return z.NEVER;
    }
  }),
});

type ChatState = {
  result?: ChatResult;
  error?: string;
  fieldErrors?: { [key: string]: string[] };
};

export async function chatAction(
  prevState: ChatState,
  formData: FormData
): Promise<ChatState> {
  const validatedFields = chatSchema.safeParse({
    message: formData.get("message"),
    history: formData.get("history"),
  });

  if (!validatedFields.success) {
    return {
      error: "Неверный ввод.",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { message, history } = validatedFields.data;

  try {
    const input: ChatInput = {
      message,
      history,
    };

    const result = await chat(input);
    return { result };
  } catch (e) {
    const error = e instanceof Error ? e.message : "Произошла неизвестная ошибка.";
    return { error };
  }
}
