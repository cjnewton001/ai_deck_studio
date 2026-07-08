import { Metadata } from 'next';
import DeckPageClient from './DeckPageClient';

export const metadata: Metadata = {
  title: 'Deck Editor | AI Deck Studio',
};

interface DeckPageProps {
  params: Promise<{ id: string }>;
}

export default async function DeckPage({ params }: DeckPageProps) {
  const { id } = await params;
  return <DeckPageClient id={id} />;
}
