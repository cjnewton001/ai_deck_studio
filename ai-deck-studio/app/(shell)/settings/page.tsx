import { Metadata } from 'next';
import { Settings as SettingsIcon } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Settings | AI Deck Studio',
};

export default function SettingsPage() {
  return (
    <div className="px-6 py-12 max-w-4xl mx-auto w-full">
      <div className="flex items-center gap-3 mb-8 border-b border-white/[0.06] pb-4">
        <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
          <SettingsIcon className="w-5 h-5 text-gray-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white leading-tight">Settings</h1>
          <p className="text-sm text-gray-500">Manage your application preferences</p>
        </div>
      </div>
      
      <div className="rounded-xl border border-dashed border-white/[0.1] bg-[#111111]/50 flex flex-col items-center justify-center text-center py-24 px-8">
        <p className="text-gray-600 text-sm">
          Settings configuration — <span className="text-gray-400">Coming Soon</span>
        </p>
        <p className="text-gray-700 text-xs mt-1">
          API keys, theme customization, and default templates.
        </p>
      </div>
    </div>
  );
}
