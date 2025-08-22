import { memo, useRef, useEffect } from 'react'
import { SlideImage } from '@/components/molecules/SlideImage'
import { SlideInfo } from '@/components/molecules/SlideInfo'
import { useTilt } from '@/hooks/useTilt'
import type { SlideData, SlidePosition } from '@/types/slider.types'

interface SlideProps {
  data: SlideData
  position: SlidePosition
  index: number
}

/**
 * Slide organism component - Combines image and info with 3D effects
 */
export const Slide = memo<SlideProps>(({ data, position, index }) => {
  const slideRef = useRef<HTMLDivElement>(null)
  const imageInnerRef = useRef<HTMLDivElement>(null)
  const infoInnerRef = useRef<HTMLDivElement>(null)
  
  const isActive = position === 'current'
  const positionClass = `slide-${position}`
  
  // Apply tilt effect only to active slides
  const { reset } = useTilt(slideRef, {
    lerpAmount: 0.06,
    rotationScale: { x: 1 / (Math.PI * 3), y: -1 / (Math.PI * 4) },
    bgPositionScale: { x: -0.3, y: 0.3 }
  })

  useEffect(() => {
    if (!isActive) {
      reset()
    }
  }, [isActive, reset])

  // Z-index management based on position
  const zIndex = position === 'current' ? 20 : position === 'next' ? 30 : 10

  return (
    <>
      <div
        ref={slideRef}
        className={`w-[var(--slide-width)] aspect-[2/3] select-none perspective-1000 transition-transform duration-[800ms] ease-out ${positionClass} ${
          isActive ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          transform: `perspective(1000px) translate3d(var(--slide-tx), var(--slide-ty, 0), var(--slide-tz, 0)) rotateY(var(--slide-rotY)) scale(var(--slide-scale))`,
          zIndex
        }}
        data-slide-index={index}
      >
        <SlideImage
          ref={imageInnerRef}
          src={data.imageUrl}
          alt={data.alt}
          isActive={isActive}
        />
      </div>
      
      <SlideInfo
        ref={infoInnerRef}
        data={data}
        isActive={isActive}
      />
    </>
  )
})

Slide.displayName = 'Slide'