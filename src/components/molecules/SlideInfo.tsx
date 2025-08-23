import { memo, forwardRef } from "react";
import { Text } from "@/components/atoms/Text";
import type { SlideData } from "@/types/slider.types";

interface SlideInfoProps {
  data: SlideData;
  isActive: boolean;
}

/**
 * Slide info molecule component with exact positioning from original
 */
export const SlideInfo = memo(
  forwardRef<HTMLDivElement, SlideInfoProps>(({ data, isActive }, ref) => {
    const textOpacity = isActive
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-full";
    const delay = isActive ? "delay-[250ms]" : "delay-0";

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
        {/* Text wrapper positioned exactly like original */}
        <div
          className="absolute h-fit pointer-events-none z-[2]"
          style={{
            left: "-15%",
            bottom: "15%",
            transform: "translateZ(45px)"
          }}
        >
          {/* Title with overflow hidden for animation */}
          <div className="overflow-hidden">
            <Text variant="title" className={`${textOpacity} ${delay}`}>
              {data.title}
            </Text>
          </div>
          
          {/* Subtitle with overflow hidden for animation */}
          <div className="overflow-hidden">
            <Text variant="subtitle" className={`${textOpacity} ${delay}`}>
              {data.subtitle}
            </Text>
          </div>
          
          {/* Description with overflow hidden for animation */}
          <div className="overflow-hidden">
            <Text variant="description" className={`${textOpacity} ${delay}`}>
              {data.description}
            </Text>
          </div>
        </div>
      </div>
    );
  })
);

SlideInfo.displayName = "SlideInfo";