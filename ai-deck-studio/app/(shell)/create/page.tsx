import { Metadata } from 'next';
import { DeckBuilderProvider } from '@/features/deck-builder/DeckBuilderContext';
import { DeckBuilderForm } from '@/features/deck-builder/DeckBuilderForm';

export const metadata: Metadata = {
  title: 'Create Deck | AI Deck Studio',
};

export default function CreatePage() {
  return (
    <div className="px-6 py-12 max-w-4xl mx-auto w-full">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white mb-3">Create New Deck</h1>
        <p className="text-gray-400">Enter a tool name and let AI generate a viral carousel.</p>
      </div>
      
      <div className="bg-[#111111]/50 border border-white/[0.05] p-6 md:p-8 rounded-2xl shadow-2xl">
        <DeckBuilderProvider>
          <DeckBuilderForm />
        </DeckBuilderProvider>
      </div>
    </div>
  );
}
