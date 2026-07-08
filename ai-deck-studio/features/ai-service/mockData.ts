import { DeckOutput } from '@/types/deck';

export function getMockDeck(toolName: string): DeckOutput {
  return {
    title: `${toolName} Magic Carousel`,
    caption: `Check out how ${toolName} changes everything. #AI #${toolName.replace(/\s+/g, '')}`,
    hashtags: ['AI', toolName.replace(/\s+/g, ''), 'productivity'],
    slides: [
      {
        id: crypto.randomUUID(),
        type: 'hook',
        title: `How ${toolName} Is Changing Everything`,
        body: 'Stop doing things the hard way. There is a new workflow that saves hours every week.',
      },
      {
        id: crypto.randomUUID(),
        type: 'problem',
        title: 'The Old Way Is Broken',
        body: 'You are wasting time on repetitive tasks that drain your energy and kill your creativity.',
      },
      {
        id: crypto.randomUUID(),
        type: 'solution',
        title: `Enter ${toolName}`,
        body: 'This tool automates the boring stuff so you can focus on what actually matters.',
      },
      {
        id: crypto.randomUUID(),
        type: 'features',
        title: 'Why It Is Magic',
        body: '• Instant generations\n• Perfect quality\n• Zero learning curve',
      },
      {
        id: crypto.randomUUID(),
        type: 'cta',
        title: 'Try It Today',
        body: 'Click the link in my bio to get started for free right now.',
      },
      {
        id: crypto.randomUUID(),
        type: 'follow',
        title: 'Want More Tips?',
        body: 'Follow me for daily AI tutorials and workflows to 10x your productivity.',
      },
    ],
  };
}
