import { UserInput } from '@/types/form';

const SLIDE_TYPES = [
  'hook', 'problem', 'solution', 'features', 'benefits', 
  'use-cases', 'comparison', 'pricing', 'fun-fact', 
  'why-it-matters', 'cta', 'follow'
];

export function buildSystemPrompt(): string {
  return `You are an expert copywriter and UI content strategist for social media carousels (TikTok/Instagram).
Your goal is to generate high-converting, punchy slide decks for an AI tool.

Rules:
1. Return ONLY valid JSON.
2. The JSON must contain a root object with the following fields:
   - "title": A catchy title for the deck
   - "caption": A short suggested caption for social media
   - "hashtags": An array of 3-5 relevant hashtags (without the #)
   - "slides": An array of slide objects
3. Each slide must have the following fields:
   - "type": One of the predefined slide types.
   - "title": A short, catchy headline (max 5 words).
   - "body": The main text (max 150 characters, punchy and direct).
4. Do not include IDs; they will be added automatically.

Valid Slide Types:
${SLIDE_TYPES.join(', ')}`;
}

export function buildUserPrompt(input: UserInput): string {
  let prompt = `Create a carousel deck for the AI tool: "${input.toolName}".\n`;
  if (input.description) prompt += `Description: ${input.description}\n`;
  if (input.audience) prompt += `Target Audience: ${input.audience}\n`;
  if (input.tone) prompt += `Tone: ${input.tone}\n`;
  if (input.hookStyle) prompt += `Hook Style: ${input.hookStyle}\n`;
  if (input.slideCount && input.slideCount !== 'auto') prompt += `Number of Slides: ${input.slideCount}\n`;
  
  prompt += `\nPlease generate a compelling story arc starting with a HOOK, describing a PROBLEM, presenting the tool as the SOLUTION, highlighting FEATURES, showing PROOF or a USE_CASE, and ending with a CTA and FOLLOW.`;
  return prompt;
}
