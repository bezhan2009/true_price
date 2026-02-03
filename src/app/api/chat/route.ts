import { ai } from '@/ai/genkit';
import { CoreMessage, StreamingTextResponse } from 'ai';

// Force the route to be dynamic and use the nodejs runtime
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const { messages }: { messages: CoreMessage[] } = await req.json();

    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'user' ? ('user' as const) : ('model' as const),
      content: [{ text: m.content as string }],
    }));

    const lastMessage = messages[messages.length - 1];

    // Get the stream from the AI
    const { stream } = ai.generateStream({
      system:
        'You are Artemis, an AI assistant for creative entrepreneurs. You are helpful, friendly, and knowledgeable about crafts, marketing, and business. Your responses must be in Russian. You can discuss and give advice on topics like product descriptions, pricing strategies, and finding clients.',
      history: history,
      prompt: lastMessage.content as string,
    });
    
    // Create a readable stream to pipe the AI's response
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.text;
            if (text) {
              controller.enqueue(new TextEncoder().encode(text));
            }
          }
          controller.close();
        } catch (error) {
          console.error('Stream error:', error);
          controller.error(error);
        }
      },
    });

    // Return the streaming response
    return new StreamingTextResponse(readableStream);

  } catch (error) {
    console.error('API route error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process request',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}
