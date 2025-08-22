import { createContext } from 'react'
import type { SliderContextValue } from '@/types/slider.types'

export const SliderContext = createContext<SliderContextValue | undefined>(undefined)