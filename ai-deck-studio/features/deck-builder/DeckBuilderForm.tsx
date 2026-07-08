'use client';

import React from 'react';
import { useDeckBuilder } from './DeckBuilderContext';
import { Button } from '@/components/ui/Button';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';

const AUDIENCE_OPTIONS = ['students', 'businesses', 'creators', 'developers'];
const TONE_OPTIONS = ['educational', 'casual', 'professional'];
const HOOK_STYLE_OPTIONS = ['question', 'bold-claim', 'statistic', 'curiosity'];
const SLIDE_COUNT_OPTIONS = ['auto', '4', '5', '6', '7', '8'];

export function DeckBuilderForm() {
  const { input, setInput, isGenerating, generateDeck, error } = useDeckBuilder();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.toolName.trim()) return;
    generateDeck();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
      {error && (
        <div className="bg-[#FF4444]/10 border border-[#FF4444]/20 text-[#FF4444] p-4 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="space-y-4">
        {/* Tool Name */}
        <div>
          <label htmlFor="toolName" className="block text-sm font-medium text-gray-300 mb-1.5">
            AI Tool Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            id="toolName"
            value={input.toolName}
            onChange={(e) => setInput({ ...input, toolName: e.target.value })}
            placeholder="e.g. ChatGPT, Midjourney, Framer..."
            className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#00FF88]/50 transition-all"
            required
            disabled={isGenerating}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Target Audience */}
          <div>
            <label htmlFor="audience" className="block text-sm font-medium text-gray-300 mb-1.5">
              Target Audience
            </label>
            <select
              id="audience"
              value={input.audience}
              onChange={(e) => setInput({ ...input, audience: e.target.value as any })}
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#00FF88]/50 transition-all appearance-none"
              disabled={isGenerating}
            >
              {AUDIENCE_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>
              ))}
            </select>
          </div>

          {/* Tone */}
          <div>
            <label htmlFor="tone" className="block text-sm font-medium text-gray-300 mb-1.5">
              Brand Tone
            </label>
            <select
              id="tone"
              value={input.tone}
              onChange={(e) => setInput({ ...input, tone: e.target.value as any })}
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#00FF88]/50 transition-all appearance-none"
              disabled={isGenerating}
            >
              {TONE_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>
              ))}
            </select>
          </div>

          {/* Hook Style */}
          <div>
            <label htmlFor="hookStyle" className="block text-sm font-medium text-gray-300 mb-1.5">
              Hook Style
            </label>
            <select
              id="hookStyle"
              value={input.hookStyle}
              onChange={(e) => setInput({ ...input, hookStyle: e.target.value as any })}
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#00FF88]/50 transition-all appearance-none"
              disabled={isGenerating}
            >
              {HOOK_STYLE_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt.replace('-', ' ')}</option>
              ))}
            </select>
          </div>

          {/* Slide Count */}
          <div>
            <label htmlFor="slideCount" className="block text-sm font-medium text-gray-300 mb-1.5">
              Slide Count
            </label>
            <select
              id="slideCount"
              value={input.slideCount}
              onChange={(e) => setInput({ ...input, slideCount: e.target.value as any })}
              className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#00FF88]/50 transition-all appearance-none"
              disabled={isGenerating}
            >
              {SLIDE_COUNT_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt === 'auto' ? 'Auto-detect' : opt + ' slides'}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <Button 
        type="submit" 
        variant="primary" 
        size="lg" 
        className="w-full relative overflow-hidden group"
        disabled={isGenerating || !input.toolName.trim()}
      >
        {isGenerating ? (
            <span className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Slides...
            </span>
        ) : (
            <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Generate Deck
            </span>
        )}
      </Button>
    </form>
  );
}
