import { z } from 'zod';

export const UserInputSchema = z.object({
  toolName: z.string().min(1, "Tool name is required"),
  website: z.string().optional(),
  description: z.string().optional(),
  audience: z.enum(['students', 'businesses', 'creators', 'developers']),
  tone: z.enum(['educational', 'casual', 'professional']),
  hookStyle: z.enum(['question', 'bold-claim', 'statistic', 'curiosity']),
  slideCount: z.enum(['auto', '4', '5', '6', '7', '8']),
});

export const DeckOutputSchema = z.object({
  slides: z.array(
    z.object({
      id: z.string(),
      type: z.enum([
        'hook',
        'problem',
        'solution',
        'features',
        'benefits',
        'use-cases',
        'comparison',
        'pricing',
        'fun-fact',
        'why-it-matters',
        'cta',
        'follow'
      ]),
      title: z.string(),
      body: z.string(),
    })
  )
});
