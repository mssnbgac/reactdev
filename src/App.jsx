import React, { useState, Suspense } from 'react'
import OptimizationDemo from './components/OptimizationDemo'

// Lazy loaded components for demonstration
const LazyComponent = React.lazy(() => import('./components/LazyComponent'))

function App() {
  const [activeTab, setActiveTab] = useState('memo')

  const optimizations = [
    { id: 'memo', label: 'Day1 Before', description: 'React.memo Optimization' },
    { id: 'memo-after', label: 'Day1 After', description: 'React.memo Applied' },
    { id: 'usememo', label: 'Day2 Before', description: 'useMemo Optimization' },
    { id: 'usememo-after', label: 'Day2 After', description: 'useMemo Applied' },
    { id: 'search', label: 'Day3 Before', description: 'Search Optimization' },
    { id: 'search-after', label: 'Day3 After', description: 'Search Optimized' },
    { id: 'lazy', label: 'Day4 Before', description: 'Lazy Loading' },
    { id: 'lazy-after', label: 'Day4 After', description: 'Lazy Loading Applied' },
    { id: 'toggle', label: 'Day5 Before', description: 'Toggle Optimization' },
    { id: 'toggle-after', label: 'Day5 After', description: 'Toggle Optimized' },
  ]

  return (
    <div className="app">
      <header className="header">
        <h1>React Performance Optimization</h1>
        <p>Lab loop: Problem → Measure → Hypothesis → Fix → Verify</p>
      </header>

      <div className="optimization-tabs">
        {optimizations.map((opt) => (
          <button
            key={opt.id}
            className={`tab-button ${activeTab === opt.id ? 'active' : ''}`}
            onClick={() => setActiveTab(opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="optimization-content">
        {activeTab.includes('lazy') ? (
          <Suspense fallback={<div className="loading">Loading component...</div>}>
            <LazyComponent optimizationType={activeTab} />
          </Suspense>
        ) : (
          <OptimizationDemo optimizationType={activeTab} />
        )}
      </div>
    </div>
  )
}

export default App