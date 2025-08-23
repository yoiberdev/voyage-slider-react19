import { memo, forwardRef } from "react";
import { Image } from "@/components/atoms/Image";

interface SlideImageProps {
  src: string;
  alt: string;
  isActive: boolean;
}

/**
 * Slide image molecule component
 */
export const SlideImage = memo(
  forwardRef<HTMLDivElement, SlideImageProps>(({ src, alt, isActive }, ref) => {
    const brightness = isActive ? "brightness-[0.8]" : "brightness-[0.5]";

    return (
      <div
        ref={ref}
        className="relative w-full h-full transform-style-3d"
        style={{
          transform: "rotateX(var(--rotX, 0deg)) rotateY(var(--rotY, 0deg))",
          left: "calc(var(--padding, 0px) / 2)",
          top: "calc(var(--padding, 0px) / 2)",
          width: "calc(100% - var(--padding, 0px))",
          height: "calc(100% - var(--padding, 0px))"
        }}
      >
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={src}
            alt={alt}
            className={`absolute w-full h-full top-1/2 left-1/2 object-cover -translate-x-1/2 -translate-y-1/2 scale-125 transition-filter duration-[800ms] ease-out ${brightness}`}
            style={{
              transform: "translate(-50%, -50%) scale(1.25) translate3d(var(--bgPosX, 0%), var(--bgPosY, 0%), 0)",
            }}
          />
        </div>
      </div>
    );
  })
);

SlideImage.displayName = "SlideImage";