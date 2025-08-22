/**
 * Checks if an element is an HTMLElement
 */
export const isHTMLElement = (el: unknown): el is HTMLElement => {
  return el instanceof HTMLElement;
};

/**
 * Preloads an image and returns a promise
 */
export const preloadImage = (src: string): Promise<HTMLImageElement> => {
  // console.log('🖼️ Starting to preload image:', src);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      // console.log('✅ Image loaded successfully:', src);
      resolve(img);
    };
    img.onerror = (error) => {
      // console.error('❌ Failed to load image:', src, error);
      reject(error);
    };
    img.src = src;
  });
};

/**
 * Preloads multiple images and tracks progress
 */
export const preloadImages = async (
  urls: string[],
  onProgress?: (progress: number) => void
): Promise<HTMLImageElement[]> => {
  // console.log('📦 Starting to preload images batch:', { total: urls.length, urls });
  const total = urls.length;
  let loaded = 0;
  const images: HTMLImageElement[] = [];

  for (const url of urls) {
    try {
      // console.log(`🔄 Loading image ${loaded + 1}/${total}:`, url);
      const img = await preloadImage(url);
      images.push(img);
      loaded++;
      const progress = loaded / total;
      // console.log(`📈 Progress update: ${loaded}/${total} (${(progress * 100).toFixed(1)}%)`);
      onProgress?.(progress);
    } catch (error) {
      // console.error(`❌ Failed to load image: ${url}`, error);
      loaded++;
      const progress = loaded / total;
      // console.log(`📈 Progress update (with error): ${loaded}/${total} (${(progress * 100).toFixed(1)}%)`);
      onProgress?.(progress);
    }
  }

  // console.log('🎯 Batch loading completed:', { totalImages: images.length, totalUrls: urls.length });
  return images;
};
