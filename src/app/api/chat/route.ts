'use server';

import {ai} from '@/ai/genkit';
import {CoreMessage, StreamingTextResponse} from 'ai';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const {messages}: {messages: CoreMessage[]} = await req.json();

  const history = messages.slice(0, -1).map(m => ({
    role: m.role === 'user' ? ('user' as const) : ('model' as const),
    content: [{text: m.content as string}],
  }));

  const lastMessage = messages[messages.length - 1];

  const {stream} = ai.generateStream({
    system:
      'You are Artemis, an AI assistant for creative entrepreneurs. You are helpful, friendly, and knowledgeable about crafts, marketing, and business. Your responses must be in Russian. You can discuss and give advice on topics like product descriptions, pricing strategies, and finding clients.',
    history: history,
    prompt: lastMessage.content as string,
  });

  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          controller.enqueue(text);
        }
      }
      controller.close();
    },
  });

  return new StreamingTextResponse(readableStream);
}
