'use server';

/**
 * @fileOverview AI flow for generating gift recommendations based on a description of the recipient.
 *
 * - `getGiftRecommendations`: Function to generate gift recommendations.
 * - `GiftRecommendationsInput`: Input type for the `getGiftRecommendations` function.
 * - `GiftRecommendationsOutput`: Output type for the `getGiftRecommendations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GiftRecommendationsInputSchema = z.object({
  recipientDescription: z
    .string()
    .describe('Description of the person for whom the gift is intended.'),
});

export type GiftRecommendationsInput = z.infer<typeof GiftRecommendationsInputSchema>;

const GiftRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.string().describe('A recommended gift item.')
  ).describe('A list of gift recommendations based on the recipient description.'),
});

export type GiftRecommendationsOutput = z.infer<typeof GiftRecommendationsOutputSchema>;

export async function getGiftRecommendations(input: GiftRecommendationsInput): Promise<GiftRecommendationsOutput> {
  return giftRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'giftRecommendationsPrompt',
  input: {schema: GiftRecommendationsInputSchema},
  output: {schema: GiftRecommendationsOutputSchema},
  prompt: `You are a gift recommendation expert. Your response must be in Russian. Based on the description of the recipient, provide a list of gift recommendations.

Recipient Description: {{{recipientDescription}}}

Gifts:`,
});

const giftRecommendationsFlow = ai.defineFlow(
  {
    name: 'giftRecommendationsFlow',
    inputSchema: GiftRecommendationsInputSchema,
    outputSchema: GiftRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
