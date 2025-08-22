import { useContext } from "react";
import type { SliderContextValue } from "@/types/slider.types";
import { SliderContext } from "@/context/SliderContext";

/**
 * Hook to access slider context
 */
export const useSliderContext = (): SliderContextValue => {
  const context = useContext(SliderContext);

  if (!context) {
    throw new Error("useSliderContext must be used within SliderProvider");
  }

  return context;
};
