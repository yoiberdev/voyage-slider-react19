import { memo, useEffect, useRef } from "react";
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
  const hasStartedRef = useRef(false);

  console.log('🎭 Loader state:', { progress, isLoading });

  // Start loading images once
  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    
    console.log('🎯 Starting image loading process');
    const imageUrls = slidesData.map((slide) => slide.imageUrl);
    
    loadImages(imageUrls).catch(error => {
      console.error('Failed to load images:', error);
    });
  }, [loadImages]);

  // Handle completion
  useEffect(() => {
    if (!isLoading && progress >= 100) {
      console.log('🎉 Loading complete! Calling onComplete');
      const timer = setTimeout(() => {
        onComplete();
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [isLoading, progress, onComplete]);

  const shouldHide = !isLoading && progress >= 100;

  return (
    <div
      className={`fixed inset-0 grid place-items-center bg-black z-[1000] transition-opacity duration-500 ${
        shouldHide ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
      }`}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <LoaderProgress progress={progress} />
      
      {/* Debug info */}
      <div className="absolute top-4 left-4 text-white text-sm font-mono">
        <div>Progress: {progress}%</div>
        <div>Loading: {isLoading ? 'Yes' : 'No'}</div>
        <div>Complete: {shouldHide ? 'Yes' : 'No'}</div>
      </div>
    </div>
  );
});

Loader.displayName = "Loader";