
import {genkit} from 'genkit';
import {openai} from 'genkitx-openai';

/**
 * Инициализация Genkit с использованием Groq через OpenAI-совместимый плагин.
 * Это обеспечивает высокую скорость инференса с использованием модели Llama 3.3.
 */
export const ai = genkit({
  plugins: [
    openai({
      apiKey: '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',
      baseURL: 'https://api.groq.com/openai/v1',
    }),
  ],
  model: 'openai/llama-3.3-70b-versatile',
});
