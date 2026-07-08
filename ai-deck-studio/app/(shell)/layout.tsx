// ============================================================
// app/(shell)/layout.tsx
// Shared layout for all pages that have the sidebar + header.
// Route group (shell) keeps this layout isolated from full-screen
// routes like the deck editor.
// ============================================================

import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';

export default function ShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-[#090909]">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto min-h-0">
          {children}
        </main>
      </div>
    </div>
  );
}
