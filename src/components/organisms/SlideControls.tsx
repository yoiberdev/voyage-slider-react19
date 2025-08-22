import { memo } from 'react'
import { Button } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'
import { useSliderContext } from '@/hooks/useSliderContext'

/**
 * Slide controls organism component
 */
export const SlideControls = memo(() => {
  const { previousSlide, nextSlide, state } = useSliderContext()
  
  return (
    <>
      <Button
        onClick={previousSlide}
        disabled={state.isTransitioning}
        className="inline-flex justify-center items-center opacity-70 hover:opacity-100 transition-opacity duration-250 z-[999]"
        ariaLabel="Previous slide"
      >
        <Icon type="chevron-left" className="w-10 h-10 text-white" />
      </Button>
      
      <Button
        onClick={nextSlide}
        disabled={state.isTransitioning}
        className="inline-flex justify-center items-center opacity-70 hover:opacity-100 transition-opacity duration-250 z-[999]"
        ariaLabel="Next slide"
      >
        <Icon type="chevron-right" className="w-10 h-10 text-white" />
      </Button>
    </>
  )
})

SlideControls.displayName = 'SlideControls'