'use server';

/**
 * @fileOverview An AI agent that recommends chart types based on input data.
 *
 * - recommendChartTypes - A function that recommends chart types for given data.
 * - ChartRecommendationInput - The input type for the recommendChartTypes function.
 * - ChartRecommendationOutput - The return type for the recommendChartTypes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChartRecommendationInputSchema = z.object({
  dataSummary: z
    .string()
    .describe(
      'A summary of the data characteristics, including data types, distributions, and potential relationships between columns.'
    ),
  userPreferences: z
    .string()
    .optional()
    .describe('Optional user preferences or specific visualization goals.'),
});
export type ChartRecommendationInput = z.infer<typeof ChartRecommendationInputSchema>;

const ChartRecommendationOutputSchema = z.object({
  recommendedCharts: z
    .array(z.string())
    .describe('An array of recommended chart types for the given data.'),
  reasoning: z
    .string()
    .describe(
      'The AI’s reasoning for recommending the suggested chart types, explaining how each chart effectively visualizes the data.'
    ),
});
export type ChartRecommendationOutput = z.infer<typeof ChartRecommendationOutputSchema>;

export async function recommendChartTypes(
  input: ChartRecommendationInput
): Promise<ChartRecommendationOutput> {
  return recommendChartTypesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chartRecommendationPrompt',
  input: {schema: ChartRecommendationInputSchema},
  output: {schema: ChartRecommendationOutputSchema},
  prompt: `You are an expert data visualization consultant. Analyze the provided data summary and user preferences (if any) to recommend the most appropriate chart types for effective data visualization.

Data Summary: {{{dataSummary}}}
User Preferences: {{{userPreferences}}}

Consider factors like data types, distributions, relationships, and visualization goals to suggest charts that best highlight key insights.

Format your response as a JSON object with 'recommendedCharts' (an array of chart type names) and 'reasoning' (explaining why each chart is suitable).`,
});

const recommendChartTypesFlow = ai.defineFlow(
  {
    name: 'recommendChartTypesFlow',
    inputSchema: ChartRecommendationInputSchema,
    outputSchema: ChartRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
