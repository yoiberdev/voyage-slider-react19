import { memo, forwardRef } from "react";
import { Text } from "@/components/atoms/Text";
import type { SlideData } from "@/types/slider.types";

interface SlideInfoProps {
  data: SlideData;
  isActive: boolean;
}

/**
 * Slide info molecule component
 */
export const SlideInfo = memo(
  forwardRef<HTMLDivElement, SlideInfoProps>(({ data, isActive }, ref) => {
    const textOpacity = isActive
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-full";
    const delay = isActive ? "delay-[250ms]" : "delay-0";

    return (
      <div className="relative w-[var(--slide-width)] aspect-[2/3] select-none perspective-[800px] z-[100]">
        <div
          ref={ref}
          className="relative w-full h-full transform-style-3d"
          style={{
            transform: "rotateX(var(--rotX, 0deg)) rotateY(var(--rotY, 0deg))",
          }}
        >
          <div
            className="absolute h-fit -left-[15%] bottom-[15%] pointer-events-none"
            style={{ transform: "translateZ(45px)" }}
          >
            <div className="overflow-hidden">
              <Text variant="title" className={`${textOpacity} ${delay}`}>
                {data.title}
              </Text>
            </div>
            <div className="overflow-hidden">
              <Text variant="subtitle" className={`${textOpacity} ${delay}`}>
                {data.subtitle}
              </Text>
            </div>
            <div className="overflow-hidden">
              <Text variant="description" className={`${textOpacity} ${delay}`}>
                {data.description}
              </Text>
            </div>
          </div>
        </div>
      </div>
    );
  })
);

SlideInfo.displayName = "SlideInfo";
