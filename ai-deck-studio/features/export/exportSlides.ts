// Dynamically import html-to-image to prevent SSR issues
let htmlToImage: any;

export async function exportElementAsPng(element: HTMLElement, filename: string): Promise<void> {
  if (!htmlToImage) {
    htmlToImage = await import('html-to-image');
  }

  const dataUrl = await htmlToImage.toPng(element, { pixelRatio: 2 });
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function exportAllSlides(
  elements: HTMLElement[],
  deckTitle: string,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const sanitizedTitle = deckTitle.replace(/[^a-z0-9]/gi, '-').toLowerCase();

  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    const slideNumber = (i + 1).toString().padStart(2, '0');
    const filename = `${sanitizedTitle}-slide-${slideNumber}.png`;

    await exportElementAsPng(element, filename);
    
    if (onProgress) {
        onProgress(i + 1, elements.length);
    }
    
    // Add a small delay between downloads to allow the browser to process them
    await new Promise(resolve => setTimeout(resolve, 150));
  }
}
