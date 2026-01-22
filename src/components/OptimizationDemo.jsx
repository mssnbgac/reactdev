import React, { useState, useMemo, useCallback } from 'react'
import CardComponent from './CardComponent'
import OptimizedCard from './OptimizedCard'
import SearchDemo from './SearchDemo'
import ToggleDemo from './ToggleDemo'

// Expensive calculation function for useMemo demo
const expensiveCalculation = (num) => {
  console.log('Expensive calculation running...')
  let result = 0
  for (let i = 0; i < 1000000; i++) {
    result += num * i
  }
  return result
}

function OptimizationDemo({ optimizationType }) {
  const [count, setCount] = useState(0)
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')

  // useMemo demonstration
  const expensiveValue = useMemo(() => {
    return expensiveCalculation(count)
  }, [count])

  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1)
  }, [])

  const renderOptimization = () => {
    switch (optimizationType) {
      case 'memo':
        return (
          <div className="demo-section">
            <h3>Day 1 (Before): Every click rerenders ALL children</h3>
            <div className="controls">
              <button className="control-button" onClick={handleIncrement}>
                + Count
              </button>
              <span>count: {count}</span>
              <span>Page: {page}</span>
            </div>
            <div className="cards-container">
              <CardComponent id="A" count={count} />
              <CardComponent id="B" count={count} />
              <CardComponent id="C" count={count} />
            </div>
            <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#8b9dc3' }}>
              Measure: child counters increase on every click
            </p>
          </div>
        )

      case 'memo-after':
        return (
          <div className="demo-section">
            <h3>Day 1 (After): React.memo prevents unnecessary rerenders</h3>
            <div className="controls">
              <button className="control-button" onClick={handleIncrement}>
                + Count
              </button>
              <span>count: {count}</span>
              <span>Page: {page}</span>
            </div>
            <div className="cards-container">
              <OptimizedCard id="A" count={count} />
              <OptimizedCard id="B" count={count} />
              <OptimizedCard id="C" count={count} />
            </div>
            <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#8b9dc3' }}>
              Measure: child counters only increase when props change
            </p>
          </div>
        )

      case 'usememo':
        return (
          <div className="demo-section">
            <h3>Day 2 (Before): Expensive calculation runs on every render</h3>
            <div className="controls">
              <button className="control-button" onClick={handleIncrement}>
                + Count
              </button>
              <button className="control-button" onClick={() => setPage(p => p + 1)}>
                + Page
              </button>
              <span>count: {count}</span>
              <span>Page: {page}</span>
            </div>
            <div className="stats">
              <div className="stat-item">
                <div className="stat-value">{count * 1000}</div>
                <div className="stat-label">Expensive Result (recalculated every render)</div>
              </div>
            </div>
            <p style={{ fontSize: '14px', opacity: 0.8 }}>
              Check console - expensive calculation runs on every state change
            </p>
          </div>
        )

      case 'usememo-after':
        return (
          <div className="demo-section">
            <h3>Day 2 (After): useMemo caches expensive calculations</h3>
            <div className="controls">
              <button className="control-button" onClick={handleIncrement}>
                + Count
              </button>
              <button className="control-button" onClick={() => setPage(p => p + 1)}>
                + Page
              </button>
              <span>count: {count}</span>
              <span>Page: {page}</span>
            </div>
            <div className="stats">
              <div className="stat-item">
                <div className="stat-value">{expensiveValue}</div>
                <div className="stat-label">Expensive Result (cached with useMemo)</div>
              </div>
            </div>
            <p style={{ fontSize: '14px', opacity: 0.8 }}>
              Check console - expensive calculation only runs when count changes
            </p>
          </div>
        )

      case 'search':
        return <SearchDemo optimized={false} />

      case 'search-after':
        return <SearchDemo optimized={true} />

      case 'toggle':
        return <ToggleDemo optimized={false} />

      case 'toggle-after':
        return <ToggleDemo optimized={true} />

      default:
        return <div>Select an optimization to view demo</div>
    }
  }

  return renderOptimization()
}

export default OptimizationDemo