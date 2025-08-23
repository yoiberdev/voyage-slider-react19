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
    <div 
      className="relative"
      style={{ 
        gridArea: '1 / -1',
        zIndex
      }}
    >
      {/* Slide Image Container */}
      <div
        ref={slideRef}
        className={`w-[var(--slide-width)] aspect-[var(--slide-aspect)] select-none perspective-800 transition-transform duration-[800ms] ease-out ${positionClass} ${
          isActive ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          transform: `perspective(1000px) translate3d(var(--slide-tx, 0px), var(--slide-ty, 0px), var(--slide-tz, 0px)) rotateY(var(--slide-rotY, 0deg)) scale(var(--slide-scale, 1))`,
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
      
      {/* Slide Info - Same positioning but separate container for z-index */}
      <div
        className="w-[var(--slide-width)] aspect-[var(--slide-aspect)] select-none perspective-800 absolute inset-0"
        style={{
          transform: `perspective(1000px) translate3d(var(--slide-tx, 0px), var(--slide-ty, 0px), var(--slide-tz, 0px)) rotateY(var(--slide-rotY, 0deg)) scale(var(--slide-scale, 1))`,
          zIndex: 100
        }}
      >
        <SlideInfo
          ref={infoInnerRef}
          data={data}
          isActive={isActive}
        />
      </div>
    </div>
  )
})

Slide.displayName = 'Slide'