// Match clients with craftspeople based on their needs and preferences.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClientNeedsSchema = z.object({
  projectDescription: z
    .string()
    .describe('A detailed description of the project requirements.'),
  desiredSkills: z
    .string()
    .describe('A list of skills needed for the project, separated by commas.'),
  budget: z.number().describe('The budget allocated for the project.'),
  timeline: z.string().describe('The desired timeline for the project completion.'),
  stylePreferences: z.string().describe('The preferred style or aesthetic for the project.'),
});

export type ClientNeeds = z.infer<typeof ClientNeedsSchema>;

const CraftspersonProfileSchema = z.object({
  name: z.string().describe('The name of the craftsperson.'),
  skills: z.array(z.string()).describe('A list of skills possessed by the craftsperson.'),
  portfolio: z.string().describe('A link to the craftsperson\'s online portfolio.'),
  hourlyRate: z.number().describe('The hourly rate of the craftsperson.'),
  availability: z.string().describe('The availability of the craftsperson.'),
  styleSpecialties: z.string().describe('The style specialties of the craftsperson.'),
  rating: z.number().describe('The rating of the craftsperson'),
});

const CraftspeopleSchema = z.array(CraftspersonProfileSchema).describe('An array of craftspeople');

export type CraftspersonProfile = z.infer<typeof CraftspersonProfileSchema>;

const MatchOutputSchema = z.array(
  z.object({
    craftspersonName: z.string().describe('Name of the matched craftsperson.'),
    matchScore: z.number().describe('A score indicating how well the craftsperson matches the client needs.'),
    reason: z.string().describe('Explanation of why this craftsperson is a good match.'),
  })
);

export type MatchOutput = z.infer<typeof MatchOutputSchema>;

export async function matchClientsWithCraftspeople(
  clientNeeds: ClientNeeds,
  craftspeople: CraftspersonProfile[]
): Promise<MatchOutput> {
  return matchClientsWithCraftspeopleFlow({clientNeeds, craftspeople});
}

const matchClientsWithCraftspeoplePrompt = ai.definePrompt({
  name: 'matchClientsWithCraftspeoplePrompt',
  input: {
    schema: z.object({
      clientNeeds: ClientNeedsSchema,
      craftspeople: CraftspeopleSchema,
    }),
  },
  output: {schema: MatchOutputSchema},
  prompt: `You are an AI assistant designed to match clients with the best craftspeople for their projects. Your response must be in Russian.

Given the following client needs:

Project Description: {{{clientNeeds.projectDescription}}}
Desired Skills: {{{clientNeeds.desiredSkills}}}
Budget: {{{clientNeeds.budget}}}
Timeline: {{{clientNeeds.timeline}}}
Style Preferences: {{{clientNeeds.stylePreferences}}}

And the following list of craftspeople:

{{#each craftspeople}}
Name: {{{name}}}
Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Portfolio: {{{portfolio}}}
Hourly Rate: {{{hourlyRate}}}
Availability: {{{availability}}}
Style Specialties: {{{styleSpecialties}}}
Rating: {{{rating}}}
---
{{/each}}

Match the client with the most suitable craftspeople. For each craftsperson, provide a match score (0-100) and a reason for the match.

Output in JSON format:
`,
});

const matchClientsWithCraftspeopleFlow = ai.defineFlow(
  {
    name: 'matchClientsWithCraftspeopleFlow',
    inputSchema: z.object({
      clientNeeds: ClientNeedsSchema,
      craftspeople: CraftspeopleSchema,
    }),
    outputSchema: MatchOutputSchema,
  },
  async input => {
    const {output} = await matchClientsWithCraftspeoplePrompt(input);
    return output!;
  }
);
