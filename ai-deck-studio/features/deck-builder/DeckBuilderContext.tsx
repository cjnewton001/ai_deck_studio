'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserInput, DEFAULT_USER_INPUT } from '@/types/form';
import { DeckOutput } from '@/types/deck';
import { useDeck } from '@/hooks/useDeck';
import { useRouter } from 'next/navigation';

interface DeckBuilderContextType {
  input: UserInput;
  setInput: React.Dispatch<React.SetStateAction<UserInput>>;
  isGenerating: boolean;
  generateDeck: () => Promise<void>;
  error: string | null;
}

const DeckBuilderContext = createContext<DeckBuilderContextType | undefined>(undefined);

export function DeckBuilderProvider({ children }: { children: ReactNode }) {
  const [input, setInput] = useState<UserInput>(DEFAULT_USER_INPUT);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { saveDeck } = useDeck();
  const router = useRouter();

  const generateDeck = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to generate deck');
      }

      const deckOutput: DeckOutput = await response.json();
      
      const newDeck = saveDeck(deckOutput, input);

      router.push(`/deck/${newDeck.id}`);

    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <DeckBuilderContext.Provider value={{ input, setInput, isGenerating, generateDeck, error }}>
      {children}
    </DeckBuilderContext.Provider>
  );
}

export function useDeckBuilder() {
  const context = useContext(DeckBuilderContext);
  if (context === undefined) {
    throw new Error('useDeckBuilder must be used within a DeckBuilderProvider');
  }
  return context;
}
