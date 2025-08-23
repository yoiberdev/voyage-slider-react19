import { useState, useEffect, useCallback, useRef } from 'react'
import { preloadImages } from '@/utils/dom'

interface UseImageLoaderReturn {
  progress: number
  isLoading: boolean
  loadImages: (urls: string[]) => Promise<void>
}

/**
 * Hook for loading images with progress tracking
 */
export const useImageLoader = (): UseImageLoaderReturn => {
  const [progress, setProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const animationRef = useRef<number>()
  const targetProgressRef = useRef(0)
  const currentProgressRef = useRef(0)

  // Smooth progress animation
  const animateProgress = useCallback(() => {
    const target = targetProgressRef.current * 100
    const current = currentProgressRef.current
    
    if (Math.abs(current - target) < 0.5) {
      // Animation complete
      currentProgressRef.current = target
      setProgress(Math.round(target))
      
      if (target >= 100) {
        setIsLoading(false)
        console.log('🏁 Animation complete, loading finished')
      }
      return
    }
    
    // Smooth lerp
    const next = current + (target - current) * 0.1
    currentProgressRef.current = next
    setProgress(Math.round(next))
    
    console.log('🎬 Progress animation:', Math.round(next))
    
    // Continue animation
    animationRef.current = requestAnimationFrame(animateProgress)
  }, [])

  // Update target progress and start animation
  const updateTargetProgress = useCallback((newProgress: number) => {
    console.log('🎯 Target progress updated:', (newProgress * 100).toFixed(1) + '%')
    targetProgressRef.current = newProgress
    
    // Start animation if not already running
    if (!animationRef.current) {
      animationRef.current = requestAnimationFrame(animateProgress)
    }
  }, [animateProgress])

  // Clean up animation on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const loadImages = useCallback(async (urls: string[]) => {
    console.log('🚀 Starting image loading for URLs:', urls)
    
    // Reset everything
    setIsLoading(true)
    setProgress(0)
    currentProgressRef.current = 0
    targetProgressRef.current = 0
    
    // Cancel any existing animation
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = undefined
    }

    try {
      await preloadImages(urls, (progress) => {
        console.log('📈 Raw image progress:', (progress * 100).toFixed(1) + '%')
        updateTargetProgress(progress)
      })
      
      console.log('✅ All images loaded successfully')
      
    } catch (error) {
      console.error('❌ Error loading images:', error)
      setIsLoading(false)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
        animationRef.current = undefined
      }
    }
  }, [updateTargetProgress])

  return {
    progress,
    isLoading,
    loadImages
  }
}