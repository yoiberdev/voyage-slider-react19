import { useState, useEffect, useCallback, useRef } from 'react'
import { preloadImages } from '@/utils/dom'
import { lerp } from '@/utils/math'
import { useRaf } from './useRaf'

interface UseImageLoaderReturn {
  progress: number
  isLoading: boolean
  loadImages: (urls: string[]) => Promise<void>
}

/**
 * Hook for loading images with progress tracking
 */
export const useImageLoader = (): UseImageLoaderReturn => {
  const [isLoading, setIsLoading] = useState(true)
  const [targetProgress, setTargetProgress] = useState(0)
  const [smoothProgress, setSmoothProgress] = useState(0)
  const { start, stop, add, remove } = useRaf()
  
  // Use refs to avoid dependency issues
  const targetProgressRef = useRef(0)
  const isLoadingRef = useRef(true)
  
  // Update refs when state changes
  targetProgressRef.current = targetProgress
  isLoadingRef.current = isLoading

  // console.log('🔄 useImageLoader state:', { isLoading, targetProgress, smoothProgress })

  const updateProgress = useCallback(({ id }: { id: string }) => {
    setSmoothProgress((prev) => {
      const currentTarget = targetProgressRef.current
      const next = lerp(prev, currentTarget, 0.06)
      // console.log('📊 Progress update:', { prev, targetProgress: currentTarget, next, id })
      if (Math.abs(next - currentTarget) < 0.001) {
        // console.log('✅ Progress complete, removing RAF:', id)
        remove(id)
        if (currentTarget === 1) {
          // console.log('🛑 Stopping RAF animation')
          stop()
        }
        return currentTarget
      }
      return next
    })
  }, [remove, stop])

  const loadImages = useCallback(async (urls: string[]) => {
    // Prevent multiple simultaneous loading processes
    if (isLoadingRef.current && targetProgressRef.current > 0) {
      // console.log('⚠️ Loading already in progress, skipping')
      return
    }
    
    // console.log('🚀 Starting image loading for URLs:', urls)
    setIsLoading(true)
    setTargetProgress(0)
    setSmoothProgress(0)
    
    const rafId = add(updateProgress)
    // console.log('🎬 Starting RAF with ID:', rafId)
    start()

    try {
      await preloadImages(urls, (progress) => {
        // console.log('📈 Image loading progress:', progress)
        setTargetProgress(progress)
      })
      // console.log('✅ All images loaded successfully')
      
      // Wait for smooth progress to catch up before setting loading to false
      setTimeout(() => {
        setIsLoading(false)
        // console.log('🏁 Image loading process completed')
      }, 100)
    } catch (error) {
      console.error('❌ Error loading images:', error)
      setIsLoading(false)
    }
  }, [add, updateProgress, start])

  useEffect(() => {
    return () => {
      stop()
    }
  }, [stop])

  return {
    progress: Math.round(smoothProgress * 100),
    isLoading,
    loadImages
  }
}