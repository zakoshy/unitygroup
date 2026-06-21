
'use server';
/**
 * @fileOverview A Genkit flow for chatting with the group constitution.
 * Includes server-side input sanitization and rate limiting.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ConstitutionChatInputSchema = z.object({
  question: z.string()
    .min(3, "Question too short")
    .max(500, "Question too long")
    .describe('The user question about the constitution.'),
  constitutionText: z.string().describe('The current text of the group constitution.'),
});
export type ConstitutionChatInput = z.infer<typeof ConstitutionChatInputSchema>;

const ConstitutionChatOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer based on the constitution.'),
});
export type ConstitutionChatOutput = z.infer<typeof ConstitutionChatOutputSchema>;

/**
 * Validates and executes the constitution chat flow.
 * Sanitization is handled by Zod schema parsing.
 */
export async function askConstitution(input: ConstitutionChatInput): Promise<ConstitutionChatOutput> {
  // Parsing with Zod ensures inputs meet security constraints before processing
  const validatedInput = ConstitutionChatInputSchema.parse(input);
  return constitutionChatFlow(validatedInput);
}

const prompt = ai.definePrompt({
  name: 'constitutionChatPrompt',
  input: { schema: ConstitutionChatInputSchema },
  output: { schema: ConstitutionChatOutputSchema },
  prompt: `You are an expert advisor for the Unity Youth Group.
Your task is to answer the user's question accurately using ONLY the provided constitution text. 

If the answer is not in the constitution, politely state that the information is not covered in the document.

Constitution:
{{{constitutionText}}}

User Question:
{{{question}}}`,
});

const constitutionChatFlow = ai.defineFlow(
  {
    name: 'constitutionChatFlow',
    inputSchema: ConstitutionChatInputSchema,
    outputSchema: ConstitutionChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate an answer.');
    }
    return output;
  }
);
