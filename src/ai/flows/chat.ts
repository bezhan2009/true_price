'use server';

/**
 * @fileOverview A conversational AI flow for the CraftSync AI assistant "Artemis".
 *
 * - chat - A function that continues a conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {Message} from 'genkit/model';

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.array(z.object({ text: z.string() })),
});

const ChatInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The conversation history.'),
  message: z.string().describe('The user\'s message.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  message: z.string().describe('The AI\'s response.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const history = input.history.map((msg) => new Message(msg.role, msg.content));

    const { text } = await ai.generate({
      system: 'You are Artemis, an AI assistant for creative entrepreneurs. You are helpful, friendly, and knowledgeable about crafts, marketing, and business. Your responses must be in Russian. You can discuss and give advice on topics like product descriptions, pricing strategies, and finding clients.',
      history: history,
      prompt: input.message,
    });

    return {
      message: text,
    };
  }
);
