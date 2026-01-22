import React, { useState, useEffect } from 'react'

// Unoptimized component - rerenders on every parent render
function CardComponent({ id, count }) {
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

export default CardComponent