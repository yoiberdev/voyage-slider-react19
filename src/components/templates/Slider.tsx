import { memo } from 'react'
import { Slide } from '@/components/organisms/Slide'
import { SlideControls } from '@/components/organisms/SlideControls'
import { SlideBackground } from '@/components/molecules/SlideBackground'
import { useSliderContext } from '@/hooks/useSliderContext'

/**
 * Slider template component - Main slider layout matching original design
 */
export const Slider = memo(() => {
  const { state, getSlidePosition } = useSliderContext()

  return (
    <div className="w-[calc(3*var(--slide-width))] h-[calc(2*var(--slide-height))] flex items-center relative">
      {/* Previous Button */}
      <div className="relative z-[999]">
        <SlideControls direction="prev" />
      </div>
      
      {/* Main Slider Content */}
      <div className="w-full h-full relative">
        <div className="w-full h-full grid place-items-center">
          {/* Slides wrapper with grid overlay */}
          <div className="w-full h-full pointer-events-none grid place-items-center relative">
            {state.slides.map((slide, index) => {
              const position = getSlidePosition(index)
              return (
                <Slide
                  key={slide.id}
                  data={slide}
                  position={position}
                  index={index}
                />
              )
            })}
          </div>
        </div>
        
        {/* Backgrounds - Fixed layer behind everything */}
        <div className="fixed inset-0 -z-10">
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
      
      {/* Next Button */}
      <div className="relative z-[999]">
        <SlideControls direction="next" />
      </div>
    </div>
  )
})

Slider.displayName = 'Slider'