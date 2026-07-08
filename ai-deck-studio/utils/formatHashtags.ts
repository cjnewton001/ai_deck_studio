// ============================================================
// utils/formatHashtags.ts
// Normalises hashtag arrays to display-ready strings.
// ============================================================

/**
 * Ensures every hashtag in the array starts with '#'.
 * Trims whitespace and removes empty entries.
 */
export function normaliseHashtags(hashtags: string[]): string[] {
  return hashtags
    .map((tag) => tag.trim())
    .filter(Boolean)
    .map((tag) => (tag.startsWith('#') ? tag : `#${tag}`));
}

/**
 * Formats a hashtag array into a single space-separated string.
 * Suitable for display in the caption preview.
 */
export function formatHashtagString(hashtags: string[]): string {
  return normaliseHashtags(hashtags).join(' ');
}

/**
 * Copies the formatted hashtag string to the clipboard.
 * Returns true on success, false on failure.
 */
export async function copyHashtagsToClipboard(
  hashtags: string[],
): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(formatHashtagString(hashtags));
    return true;
  } catch {
    return false;
  }
}
