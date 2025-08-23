import { useReducer, useCallback } from "react";
import type {
  SlideState,
  SlidePosition,
  SlideData,
} from "@/types/slider.types";
import { wrap } from "@/utils/math";

type SliderAction =
  | { type: "NEXT_SLIDE" }
  | { type: "PREVIOUS_SLIDE" }
  | { type: "SET_TRANSITIONING"; payload: boolean };

const sliderReducer = (state: SlideState, action: SliderAction): SlideState => {
  switch (action.type) {
    case "NEXT_SLIDE":
      if (state.isTransitioning) return state;
      return {
        ...state,
        currentIndex: wrap(state.currentIndex + 1, state.slides.length),
        isTransitioning: true,
      };

    case "PREVIOUS_SLIDE":
      if (state.isTransitioning) return state;
      return {
        ...state,
        currentIndex: wrap(state.currentIndex - 1, state.slides.length),
        isTransitioning: true,
      };

    case "SET_TRANSITIONING":
      return {
        ...state,
        isTransitioning: action.payload,
      };

    default:
      return state;
  }
};

/**
 * Hook for managing slider state and logic
 */
export const useSlider = (slides: SlideData[]) => {
  const [state, dispatch] = useReducer(sliderReducer, {
    currentIndex: 0,
    isTransitioning: false,
    slides,
  });

  const nextSlide = useCallback(() => {
    if (state.isTransitioning) return;
    
    dispatch({ type: "NEXT_SLIDE" });
    setTimeout(() => {
      dispatch({ type: "SET_TRANSITIONING", payload: false });
    }, 800); // Match transition duration
  }, [state.isTransitioning]);

  const previousSlide = useCallback(() => {
    if (state.isTransitioning) return;
    
    dispatch({ type: "PREVIOUS_SLIDE" });
    setTimeout(() => {
      dispatch({ type: "SET_TRANSITIONING", payload: false });
    }, 800); // Match transition duration
  }, [state.isTransitioning]);

  const getSlidePosition = useCallback(
    (index: number): SlidePosition => {
      const { currentIndex, slides } = state;
      const totalSlides = slides.length;

      if (index === currentIndex) return "current";

      const nextIndex = wrap(currentIndex + 1, totalSlides);
      if (index === nextIndex) return "next";

      const prevIndex = wrap(currentIndex - 1, totalSlides);
      if (index === prevIndex) return "previous";

      return "previous"; // Default for non-visible slides
    },
    [state]
  );

  return {
    state,
    nextSlide,
    previousSlide,
    getSlidePosition,
  };
};