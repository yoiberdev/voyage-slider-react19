import { memo } from 'react'
import { Slide } from '@/components/organisms/Slide'
import { SlideControls } from '@/components/organisms/SlideControls'
import { SlideBackground } from '@/components/molecules/SlideBackground'
import { useSliderContext } from '@/hooks/useSliderContext'

/**
 * Slider template component - Main slider layout
 */
export const Slider = memo(() => {
  const { state, getSlidePosition } = useSliderContext()

  return (
    <div className="w-[calc(3*var(--slide-width))] h-[calc(2*var(--slide-height,auto))] flex items-center">
      <SlideControls />
      
      <div className="w-full h-full grid place-items-center">
        {/* Slides wrapper */}
        <div className="w-full h-full pointer-events-none grid place-items-center col-start-1 row-start-1">
          {state.slides.map((slide, index) => {
            const position = getSlidePosition(index)
            return (
              <div key={slide.id} className="col-start-1 row-start-1">
                <Slide
                  data={slide}
                  position={position}
                  index={index}
                />
              </div>
            )
          })}
        </div>
        
        {/* Backgrounds */}
        {state.slides.map((slide, index) => {
          const position = getSlidePosition(index)
          return (
            <SlideBackground
              key={`bg-${slide.id}`}
              imageUrl={slide.imageUrl}
              position={position}
            />
          )
        })}
      </div>
    </div>
  )
})

Slider.displayName = 'Slider'