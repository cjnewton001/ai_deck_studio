// ============================================================
// lib/utils.ts
// Core utility — cn() merges Tailwind classes safely.
// Import this wherever you need conditional class logic.
// ============================================================

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges class names, resolving Tailwind conflicts correctly.
 * Combines clsx (conditional classes) with tailwind-merge (conflict resolution).
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-accent', 'px-6')
 * // → 'py-2 bg-accent px-6'  (px-4 removed, px-6 wins)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
