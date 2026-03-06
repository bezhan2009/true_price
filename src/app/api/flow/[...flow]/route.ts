// This file is the single entrypoint for all Genkit flows.
// It uses the Genkit Next.js plugin to create a handler.
//
import { ai } from '@/ai/genkit';
import { genkitNextHandler } from '@genkit-ai/next';

// We need to import all the flows we want to expose.
import '@/ai/flows/automated-pricing-recommendations';
import '@/ai/flows/generate-product-descriptions';
import '@/ai/flows/gift-recommendations';
import '@/ai/flows/match-clients-with-craftspeople';
import '@/ai/flows/chat';

// This line is required to force this route to use the nodejs runtime.
export const runtime = 'nodejs';
// This line is required to make the route dynamic so that it can handle all flows.
export const dynamic = 'force-dynamic';

// This creates the GET and POST handlers for the API route using the correct Genkit 1.x handler.
export const { GET, POST } = genkitNextHandler(ai);
