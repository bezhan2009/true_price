
import { ai } from '@/ai/genkit';
import { genkitNextHandler } from '@genkit-ai/next';

// Регистрируем все флоу
import '@/ai/flows/automated-pricing-recommendations';
import '@/ai/flows/generate-product-descriptions';
import '@/ai/flows/gift-recommendations';
import '@/ai/flows/match-clients-with-craftspeople';
import '@/ai/flows/chat';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Обработчик для интеграции Genkit Flows с Next.js App Router.
 * genkitNextHandler возвращает объект с методами GET и POST.
 */
const handler = genkitNextHandler(ai);

export const GET = (req: Request) => handler.GET(req);
export const POST = (req: Request) => handler.POST(req);
