'use server';
/**
 * @fileOverview A Genkit flow for generating structured meeting minutes from rough notes.
 *
 * - generateMeetingMinutes - A function that generates professional meeting minutes.
 * - GenerateMeetingMinutesInput - The input type for the generateMeetingMinutes function.
 * - GenerateMeetingMinutesOutput - The return type for the generateMeetingMinutes function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMeetingMinutesInputSchema = z.object({
  roughNotes: z.string().describe('Rough meeting notes or a summary to be transformed into professional minutes.'),
});
export type GenerateMeetingMinutesInput = z.infer<typeof GenerateMeetingMinutesInputSchema>;

const GenerateMeetingMinutesOutputSchema = z.object({
  title: z.string().describe('The title of the meeting.'),
  date: z.string().datetime().describe('The date and time of the meeting in ISO 8601 format.'),
  attendees: z.array(z.string()).describe('A list of attendees present at the meeting.').optional(),
  absentees: z.array(z.string()).describe('A list of members absent from the meeting.').optional(),
  agendaItems: z.array(
    z.object({
      item: z.string().describe('The agenda item.'),
      discussion: z.string().describe('Summary of the discussion for this item.'),
      decisions: z.array(z.string()).describe('List of decisions made for this item.').optional(),
      actionItems: z.array(
        z.object({
          description: z.string().describe('Description of the action item.'),
          assignedTo: z.string().describe('Person responsible for the action item.'),
          dueDate: z.string().datetime().describe('Due date for the action item in ISO 8601 format.').optional(),
        })
      ).describe('List of action items arising from this discussion.').optional(),
    })
  ).describe('A structured list of agenda items, discussions, decisions, and action items.'),
  nextMeeting: z.object({
    date: z.string().datetime().describe('The date and time of the next meeting in ISO 8601 format.').optional(),
    location: z.string().describe('The location of the next meeting.').optional(),
  }).optional(),
  additionalNotes: z.string().describe('Any other relevant notes or comments not covered elsewhere.').optional(),
});
export type GenerateMeetingMinutesOutput = z.infer<typeof GenerateMeetingMinutesOutputSchema>;

export async function generateMeetingMinutes(input: GenerateMeetingMinutesInput): Promise<GenerateMeetingMinutesOutput> {
  return generateMeetingMinutesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMeetingMinutesPrompt',
  input: { schema: GenerateMeetingMinutesInputSchema },
  output: { schema: GenerateMeetingMinutesOutputSchema },
  prompt: `You are an AI assistant specialized in creating professional and structured meeting minutes.

Your task is to take the provided rough meeting notes or summary and transform them into a well-organized set of meeting minutes.

Ensure the output is comprehensive, clear, and adheres to the JSON schema provided.

Rough Notes:
{{{roughNotes}}}

---

Generate the meeting minutes in the specified JSON format.`,
});

const generateMeetingMinutesFlow = ai.defineFlow(
  {
    name: 'generateMeetingMinutesFlow',
    inputSchema: GenerateMeetingMinutesInputSchema,
    outputSchema: GenerateMeetingMinutesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate meeting minutes.');
    }
    return output;
  }
);
