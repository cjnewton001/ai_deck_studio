import { Metadata } from 'next';
import { Layers } from 'lucide-react';

export const metadata: Metadata = {
  title: 'My Decks | AI Deck Studio',
};

export default function DecksPage() {
  return (
    <div className="px-6 py-12 max-w-6xl mx-auto w-full">
      <div className="flex items-center gap-3 mb-8 border-b border-white/[0.06] pb-4">
        <div className="w-10 h-10 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/20 flex items-center justify-center">
          <Layers className="w-5 h-5 text-[#00FF88]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white leading-tight">My Decks</h1>
          <p className="text-sm text-gray-500">View and manage all your generated carousels</p>
        </div>
      </div>
      
      <div className="rounded-xl border border-dashed border-white/[0.1] bg-[#111111]/50 flex flex-col items-center justify-center text-center py-24 px-8">
        <p className="text-gray-600 text-sm">
          Deck history — <span className="text-[#00FF88]">Phase 3</span>
        </p>
        <p className="text-gray-700 text-xs mt-1">
          Full deck management will go here. For now, see recent decks on the Dashboard.
        </p>
      </div>
    </div>
  );
}
