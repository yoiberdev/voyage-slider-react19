export interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  alt: string;
}

export type SlidePosition = "current" | "next" | "previous";

export interface SlideState {
  currentIndex: number;
  isTransitioning: boolean;
  slides: SlideData[];
}

export interface SliderContextValue {
  state: SlideState;
  nextSlide: () => void;
  previousSlide: () => void;
  getSlidePosition: (index: number) => SlidePosition;
}

export interface TiltOptions {
  lerpAmount?: number;
  rotationScale?: {
    x: number;
    y: number;
  };
  bgPositionScale?: {
    x: number;
    y: number;
  };
}
