import { memo } from "react";
import type { SlidePosition } from "@/types/slider.types";

interface SlideBackgroundProps {
  imageUrl: string;
  position: SlidePosition;
}

/**
 * Slide background molecule component
 */
export const SlideBackground = memo<SlideBackgroundProps>(
  ({ imageUrl, position }) => {
    const isVisible = position === "current";
    const transformClass =
      position === "previous"
        ? "slide-bg-previous"
        : position === "next"
        ? "slide-bg-next"
        : "";

    return (
      <div
        className={`fixed inset-[-20%] bg-cover bg-center -z-10 pointer-events-none transition-all duration-[800ms] ease-out ${transformClass}`}
        style={{
          backgroundImage: `url(${imageUrl})`,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-lg" />
      </div>
    );
  }
);

SlideBackground.displayName = "SlideBackground";
