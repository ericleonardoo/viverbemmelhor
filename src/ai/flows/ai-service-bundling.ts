'use server';

/**
 * @fileOverview An AI agent for suggesting bundled service packages based on user needs.
 *
 * - suggestServiceBundle - A function that suggests a service bundle based on user needs.
 * - SuggestServiceBundleInput - The input type for the suggestServiceBundle function.
 * - SuggestServiceBundleOutput - The return type for the suggestServiceBundle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestServiceBundleInputSchema = z.object({
  needs: z.string().describe('A description of the users needs.'),
});
export type SuggestServiceBundleInput = z.infer<typeof SuggestServiceBundleInputSchema>;

const SuggestServiceBundleOutputSchema = z.object({
  bundleName: z.string().describe('The name of the service bundle.'),
  services: z.array(z.string()).describe('A list of service names included in the bundle.'),
  description: z.string().describe('A description of the service bundle.'),
  discount: z.number().describe('The discount percentage for the bundle.'),
});
export type SuggestServiceBundleOutput = z.infer<typeof SuggestServiceBundleOutputSchema>;

export async function suggestServiceBundle(input: SuggestServiceBundleInput): Promise<SuggestServiceBundleOutput> {
  return suggestServiceBundleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestServiceBundlePrompt',
  input: {schema: SuggestServiceBundleInputSchema},
  output: {schema: SuggestServiceBundleOutputSchema},
  prompt: `You are a helpful assistant that suggests service bundles based on user needs.

  Given the following user needs, suggest a service bundle with a relevant name, a list of included services, a description, and a discount percentage.

  User Needs: {{{needs}}}

  Ensure the service names align to the service listings.
  If the user does not mention cleaning, ensure that one of the suggested bundles is a cleaning package.
  `,
});

const suggestServiceBundleFlow = ai.defineFlow(
  {
    name: 'suggestServiceBundleFlow',
    inputSchema: SuggestServiceBundleInputSchema,
    outputSchema: SuggestServiceBundleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
