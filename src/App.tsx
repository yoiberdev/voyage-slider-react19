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
 * Main App component
 */
function App() {
  const [isLoading, setIsLoading] = useState(true)

  // console.log('🏠 App render:', { isLoading });

  const handleLoadComplete = useCallback(() => {
    // console.log('🎊 App: Load complete callback triggered');
    setIsLoading(false);
  }, [])

  return (
    <SliderProvider>
      {isLoading && (
        <>

          <Loader onComplete={handleLoadComplete} />
        </>
      )}
      
      <Suspense fallback={<div className="fixed inset-0 bg-black" />}>
        {!isLoading && (
          <>

            <Slider />
          </>
        )}
      </Suspense>
    </SliderProvider>
  )
}

export default App