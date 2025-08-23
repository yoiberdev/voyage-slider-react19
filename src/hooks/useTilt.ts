import { useEffect, useRef, useCallback, useMemo } from 'react'
import type { Vec2Target } from '@/types/common.types'
import type { TiltOptions } from '@/types/slider.types'
import { vec2, lerpVec2 } from '@/utils/animation'
import { useRaf } from './useRaf'

const DEFAULT_OPTIONS: Required<TiltOptions> = {
  lerpAmount: 0.06,
  rotationScale: { x: 1 / (Math.PI * 3), y: -1 / (Math.PI * 4) },
  bgPositionScale: { x: -0.3, y: 0.3 }
}

/**
 * Hook for adding tilt effect to elements - matches original behavior exactly
 */
export const useTilt = (
  targetRef: React.RefObject<HTMLDivElement | null>,
  options?: TiltOptions
) => {
  const opts = useMemo(() => ({ ...DEFAULT_OPTIONS, ...options }), [options])
  const { start, stop, add, remove } = useRaf()
  const rafIdRef = useRef<string>('')
  const lerpAmountRef = useRef(opts.lerpAmount)
  
  const rotDeg = useRef<Vec2Target>({
    current: vec2(),
    target: vec2()
  })
  
  const bgPos = useRef<Vec2Target>({
    current: vec2(),
    target: vec2()
  })

  const updateStyles = useCallback(() => {
    if (!targetRef.current) return

    const { current: rot } = rotDeg.current
    const { current: bg } = bgPos.current

    targetRef.current.style.setProperty('--rotX', `${rot.y.toFixed(2)}deg`)
    targetRef.current.style.setProperty('--rotY', `${rot.x.toFixed(2)}deg`)
    targetRef.current.style.setProperty('--bgPosX', `${bg.x.toFixed(2)}%`)
    targetRef.current.style.setProperty('--bgPosY', `${bg.y.toFixed(2)}%`)
  }, [targetRef])

  const ticker = useCallback(({ id }: { id: string }) => {
    rafIdRef.current = id
    
    rotDeg.current.current = lerpVec2(
      rotDeg.current.current,
      rotDeg.current.target,
      lerpAmountRef.current
    )
    
    bgPos.current.current = lerpVec2(
      bgPos.current.current,
      bgPos.current.target,
      lerpAmountRef.current
    )
    
    updateStyles()
  }, [updateStyles])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!targetRef.current) return
    
    const rect = targetRef.current.getBoundingClientRect()
    const offsetX = e.clientX - rect.left
    const offsetY = e.clientY - rect.top
    
    // Faster lerp on interaction - matching original
    lerpAmountRef.current = 0.1
    
    // Calculate rotation exactly like original
    const ox = (offsetX - rect.width * 0.5) / (Math.PI * 3)
    const oy = -(offsetY - rect.height * 0.5) / (Math.PI * 4)
    
    rotDeg.current.target = vec2(ox, oy)
    bgPos.current.target = vec2(
      -ox * 0.3,  // Negative X like original
      oy * 0.3
    )
  }, [targetRef])

  const handleMouseLeave = useCallback(() => {
    // Back to normal lerp amount
    lerpAmountRef.current = opts.lerpAmount
    rotDeg.current.target = vec2()
    bgPos.current.target = vec2()
  }, [opts.lerpAmount])

  useEffect(() => {
    const element = targetRef.current
    if (!element) return

    const id = add(ticker)
    start()

    element.addEventListener('mousemove', handleMouseMove)
    element.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      element.removeEventListener('mousemove', handleMouseMove)
      element.removeEventListener('mouseleave', handleMouseLeave)
      remove(id)
      stop()
    }
  }, [targetRef, ticker, handleMouseMove, handleMouseLeave, add, remove, start, stop])

  return {
    reset: handleMouseLeave
  }
}