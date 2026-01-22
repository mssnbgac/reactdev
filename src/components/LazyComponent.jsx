import React, { useState, useEffect } from 'react'

// Simulate a heavy component that would benefit from lazy loading
function LazyComponent({ optimizationType }) {
  const [loadTime, setLoadTime] = useState(null)
  const [renderCount, setRenderCount] = useState(0)

  useEffect(() => {
    const startTime = performance.now()
    
    // Simulate some initialization work
    setTimeout(() => {
      const endTime = performance.now()
      setLoadTime(endTime - startTime)
    }, 100)

    setRenderCount(prev => prev + 1)
  }, [])

  const isOptimized = optimizationType.includes('after')

  return (
    <div className="demo-section">
      <h3>Day 4 ({isOptimized ? 'After' : 'Before'}): Lazy Loading Demonstration</h3>
      
      <div className="stats">
        <div className="stat-item">
          <div className="stat-value">{loadTime ? `${loadTime.toFixed(2)}ms` : 'Loading...'}</div>
          <div className="stat-label">Component Load Time</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{renderCount}</div>
          <div className="stat-label">Render Count</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{isOptimized ? 'Lazy' : 'Eager'}</div>
          <div className="stat-label">Loading Strategy</div>
        </div>
      </div>

      <div className="cards-container">
        <div className="card">
          <h4>Heavy Component Loaded</h4>
          <p>This component simulates a heavy feature that benefits from lazy loading.</p>
          <p>Load strategy: {isOptimized ? 'React.lazy + Suspense' : 'Direct import'}</p>
          <div className="render-counter">
            {isOptimized ? 'Loaded on demand' : 'Loaded with main bundle'}
          </div>
        </div>

        <div className="card">
          <h4>Bundle Impact</h4>
          <p>Initial bundle size: {isOptimized ? 'Reduced' : 'Full size'}</p>
          <p>Time to interactive: {isOptimized ? 'Faster' : 'Slower'}</p>
          <p>Network requests: {isOptimized ? 'Split across chunks' : 'Single large bundle'}</p>
        </div>

        <div className="card">
          <h4>User Experience</h4>
          <p>First paint: {isOptimized ? 'Faster' : 'Slower'}</p>
          <p>Feature availability: {isOptimized ? 'On-demand' : 'Immediate'}</p>
          <p>Memory usage: {isOptimized ? 'Lower initially' : 'Higher initially'}</p>
        </div>
      </div>

      <p style={{ marginTop: '20px', fontSize: '14px', opacity: 0.8 }}>
        {isOptimized 
          ? 'Optimized: Component loaded dynamically using React.lazy and Suspense'
          : 'Unoptimized: Component loaded with main application bundle'
        }
      </p>
    </div>
  )
}

export default LazyComponent