import { memo, useEffect } from "react";
import { LoaderProgress } from "@/components/molecules/LoaderProgress";
import { useImageLoader } from "@/hooks/useImageLoader";
import { slidesData } from "@/data/slides";

interface LoaderProps {
  onComplete: () => void;
}

/**
 * Loader organism component
 */
export const Loader = memo<LoaderProps>(({ onComplete }) => {
  const { progress, isLoading, loadImages } = useImageLoader();

  // console.log('🎭 Loader render:', { progress, isLoading });

  useEffect(() => {
    // console.log('🎯 Loader useEffect - Starting image loading');
    const imageUrls = slidesData.map((slide) => slide.imageUrl);
    // console.log('📸 Image URLs to load:', imageUrls);
    loadImages(imageUrls);
  }, [loadImages]);

  useEffect(() => {
    // console.log('⏰ Loader completion effect:', { isLoading, progress });
    if (!isLoading && progress === 100) {
      // console.log('🎉 Loading complete! Calling onComplete in 300ms');
      const timer = setTimeout(() => {
        // console.log('✨ Executing onComplete callback');
        onComplete();
      }, 300);
      return () => {
        console.log('🧹 Cleaning up completion timer');
        clearTimeout(timer);
      };
    }
  }, [isLoading, progress, onComplete]);

  const opacity = progress === 100 ? "opacity-0" : "opacity-100";
  const pointerEvents =
    progress === 100 ? "pointer-events-none" : "pointer-events-auto";

  return (
    <div
      className={`fixed inset-0 grid place-items-center bg-black z-[1000] transition-opacity duration-500 ${opacity} ${pointerEvents}`}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <LoaderProgress progress={progress} />
    </div>
  );
});

Loader.displayName = "Loader";
