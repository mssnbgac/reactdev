import React, { useState, useEffect, memo } from 'react'

// Optimized component using React.memo
function OptimizedCard({ id, count }) {
  const [renderCount, setRenderCount] = useState(0)

  // Track renders
  useEffect(() => {
    setRenderCount(prev => prev + 1)
  })

  return (
    <div className="card">
      <div className="card-content">
        <h4>Card {id}</h4>
        <span className="card-info">Card {id}: {renderCount}</span>
      </div>
    </div>
  )
}

// React.memo prevents rerenders when props haven't changed
export default memo(OptimizedCard)