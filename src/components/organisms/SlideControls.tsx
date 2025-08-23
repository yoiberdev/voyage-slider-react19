import { memo } from 'react'
import { Button } from '@/components/atoms/Button'
import { Icon } from '@/components/atoms/Icon'
import { useSliderContext } from '@/hooks/useSliderContext'

interface SlideControlsProps {
  direction: 'prev' | 'next'
}

/**
 * Slide controls organism component
 */
export const SlideControls = memo<SlideControlsProps>(({ direction }) => {
  const { previousSlide, nextSlide, state } = useSliderContext()
  
  const handleClick = direction === 'prev' ? previousSlide : nextSlide
  const iconType = direction === 'prev' ? 'chevron-left' : 'chevron-right'
  const ariaLabel = direction === 'prev' ? 'Previous slide' : 'Next slide'
  
  return (
    <Button
      onClick={handleClick}
      disabled={state.isTransitioning}
      className="inline-flex justify-center items-center opacity-70 hover:opacity-100 transition-opacity duration-250 z-[999]"
      ariaLabel={ariaLabel}
    >
      <Icon type={iconType} className="w-10 h-10 text-white" />
    </Button>
  )
})

SlideControls.displayName = 'SlideControls'