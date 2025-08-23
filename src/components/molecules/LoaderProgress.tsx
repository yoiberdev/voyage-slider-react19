import { memo } from "react";

interface LoaderProgressProps {
  progress: number;
}

/**
 * Loader progress molecule component with exact typography from original
 */
export const LoaderProgress = memo<LoaderProgressProps>(({ progress }) => {
  return (
    <span
      className="font-clash text-[clamp(2rem,2vw,5rem)] font-extrabold text-white"
      role="status"
      aria-live="polite"
      aria-label={`Loading: ${progress}%`}
    >
      {progress}%
    </span>
  );
});

LoaderProgress.displayName = "LoaderProgress";