import { type ReactNode } from 'react'
import { SliderContext } from './SliderContext'
import { useSlider } from '@/hooks/useSlider'
import { slidesData } from '@/data/slides'

interface SliderProviderProps {
  children: ReactNode
}

/**
 * Provider component for slider context
 */
export const SliderProvider = ({ children }: SliderProviderProps) => {
  const sliderControls = useSlider(slidesData)

  return (
    <SliderContext.Provider value={sliderControls}>
      {children}
    </SliderContext.Provider>
  )
}