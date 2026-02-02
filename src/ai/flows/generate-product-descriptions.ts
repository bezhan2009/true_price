'use server';

/**
 * @fileOverview An AI agent that generates product descriptions, hashtags, and social media posts from a product photo.
 *
 * - generateProductDescriptions - A function that handles the product description generation process.
 * - GenerateProductDescriptionsInput - The input type for the generateProductDescriptions function.
 * - GenerateProductDescriptionsOutput - The return type for the generateProductDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the product, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  productName: z.string().describe('The name of the product.'),
  productCategory: z.string().describe('The category of the product (e.g., jewelry, clothing, home decor).'),
});

export type GenerateProductDescriptionsInput = z.infer<typeof GenerateProductDescriptionsInputSchema>;

const GenerateProductDescriptionsOutputSchema = z.object({
  description: z.string().describe('A compelling description of the product.'),
  hashtags: z.string().describe('Relevant hashtags for the product.'),
  socialMediaPost: z.string().describe('A social media post promoting the product.'),
});

export type GenerateProductDescriptionsOutput = z.infer<typeof GenerateProductDescriptionsOutputSchema>;

export async function generateProductDescriptions(
  input: GenerateProductDescriptionsInput
): Promise<GenerateProductDescriptionsOutput> {
  return generateProductDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionsPrompt',
  input: {schema: GenerateProductDescriptionsInputSchema},
  output: {schema: GenerateProductDescriptionsOutputSchema},
  prompt: `You are an AI assistant that helps sellers market their products effectively. Your response must be in Russian. Based on the product photo, name, and category, generate a compelling description, relevant hashtags, and a social media post to promote the product.

Product Name: {{{productName}}}
Product Category: {{{productCategory}}}
Photo: {{media url=photoDataUri}}

Description:
Hashtags:
Social Media Post:
`,
});

const generateProductDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionsFlow',
    inputSchema: GenerateProductDescriptionsInputSchema,
    outputSchema: GenerateProductDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
