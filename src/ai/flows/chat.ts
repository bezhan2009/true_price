'use server';

/**
 * @fileOverview A streaming chat flow for the AI assistant.
 *
 * - chat - A streaming flow that powers the AI chat assistant.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  id: z.string().optional(),
  role: z.enum(['user', 'assistant', 'system']),
  content: z.string(),
  createdAt: z.date().optional(),
  data: z.any().optional(),
  name: z.string().optional(),
});

const ChatRequestSchema = z.object({
  messages: z.array(MessageSchema),
});

export const chat = ai.defineFlow(
  {
    name: 'chat',
    inputSchema: ChatRequestSchema,
    outputSchema: z.string(),
    stream: true,
  },
  async input => {
    const history = input.messages.slice(0, -1).map(m => ({
      role: m.role === 'user' ? ('user' as const) : ('model' as const),
      content: [{text: m.content as string}],
    }));

    const lastMessage = input.messages[input.messages.length - 1];

    const result = await ai.generate({
      system:
        'You are the CraftSync AI Assistant. You are a professional, helpful, and friendly agent. Your responses must be in Russian. You assist with business strategies, content generation, and client matching within the CraftSync ecosystem.',
      history: history,
      prompt: lastMessage.content,
    });
    return result.text;
  }
);
