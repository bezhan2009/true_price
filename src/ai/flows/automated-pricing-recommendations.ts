'use server';

/**
 * @fileOverview This file contains the Genkit flow for providing automated pricing recommendations to sellers.
 *
 * - automatedPricingRecommendations - A function that takes seller's product information and provides pricing recommendations.
 * - AutomatedPricingRecommendationsInput - The input type for the automatedPricingRecommendations function.
 * - AutomatedPricingRecommendationsOutput - The return type for the automatedPricingRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatedPricingRecommendationsInputSchema = z.object({
  productDescription: z
    .string()
    .describe('Detailed description of the product, including materials used, dimensions, and unique features.'),
  materialCosts: z
    .number()
    .describe('The total cost of materials used to create the product.'),
  laborHours: z
    .number()
    .describe('The number of labor hours spent creating the product.'),
  marketAnalysis: z
    .string()
    .describe('The current market analysis for similar products, including average prices and demand.'),
  desiredProfitMargin: z
    .number()
    .describe('The desired profit margin percentage for the product.'),
});
export type AutomatedPricingRecommendationsInput = z.infer<
  typeof AutomatedPricingRecommendationsInputSchema
>;

const AutomatedPricingRecommendationsOutputSchema = z.object({
  recommendedPrice: z
    .number()
    .describe('The recommended price for the product based on the analysis.'),
  discountStrategy: z
    .string()
    .describe(
      'A recommended discount strategy to maximize sales and profits, including types of discounts and timing.'
    ),
  pricingRationale: z
    .string()
    .describe('Explanation of how the recommended price and discount strategy were determined.'),
});
export type AutomatedPricingRecommendationsOutput = z.infer<
  typeof AutomatedPricingRecommendationsOutputSchema
>;

export async function automatedPricingRecommendations(
  input: AutomatedPricingRecommendationsInput
): Promise<AutomatedPricingRecommendationsOutput> {
  return automatedPricingRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automatedPricingRecommendationsPrompt',
  input: {schema: AutomatedPricingRecommendationsInputSchema},
  output: {schema: AutomatedPricingRecommendationsOutputSchema},
  prompt: `You are an expert pricing strategist for handmade and unique goods. Your response must be in Russian. Given the following information about a product, analyze the market, consider material costs, labor hours, and desired profit margin, and suggest optimal pricing and discount strategies to maximize profits.

Product Description: {{{productDescription}}}
Material Costs: {{{materialCosts}}}
Labor Hours: {{{laborHours}}}
Market Analysis: {{{marketAnalysis}}}
Desired Profit Margin: {{{desiredProfitMargin}}}%

Consider all these factors and provide a recommended price, a discount strategy, and a rationale for your recommendations.

Output:
Recommended Price: 
Discount Strategy:
Pricing Rationale: `,
});

const automatedPricingRecommendationsFlow = ai.defineFlow(
  {
    name: 'automatedPricingRecommendationsFlow',
    inputSchema: AutomatedPricingRecommendationsInputSchema,
    outputSchema: AutomatedPricingRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
