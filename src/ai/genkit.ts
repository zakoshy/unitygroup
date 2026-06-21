export const ai = genkit({
  plugins: [
    googleAI({
      apiVersion: 'v1', // forces stable routing
    }),
  ],
  model: 'googleai/gemini-2.0-flash',
});