import { useState, useCallback, Suspense, lazy } from 'react'
import { Loader } from '@/components/organisms/Loader'
import { SliderProvider } from '@/context/SliderProvider'

// Lazy load the main slider for better initial load performance
const Slider = lazy(() => 
  import('@/components/templates/Slider').then(module => ({
    default: module.Slider
  }))
)

/**
 * Main App component with proper centering
 */
function App() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, [])

  return (
    <div className="fixed inset-0 grid place-items-center">
      <SliderProvider>
        {isLoading && <Loader onComplete={handleLoadComplete} />}
        
        <Suspense fallback={<div className="fixed inset-0 bg-black" />}>
          {!isLoading && <Slider />}
        </Suspense>
      </SliderProvider>
    </div>
  )
}

export default App