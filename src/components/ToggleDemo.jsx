import React, { useState, memo } from 'react'

// Unoptimized toggle component
function UnoptimizedToggle({ label, isActive, onToggle, renderCount }) {
  return (
    <button
      className={`toggle-button ${isActive ? 'active' : ''}`}
      onClick={onToggle}
    >
      {label} (Renders: {renderCount})
    </button>
  )
}

// Optimized toggle component with React.memo
const OptimizedToggle = memo(function OptimizedToggle({ label, isActive, onToggle, renderCount }) {
  return (
    <button
      className={`toggle-button ${isActive ? 'active' : ''}`}
      onClick={onToggle}
    >
      {label} (Renders: {renderCount})
    </button>
  )
})

function ToggleDemo({ optimized }) {
  const [toggles, setToggles] = useState({
    toggle1: false,
    toggle2: false,
    toggle3: false,
    toggle4: false,
  })
  const [renderCounts, setRenderCounts] = useState({
    toggle1: 0,
    toggle2: 0,
    toggle3: 0,
    toggle4: 0,
  })
  const [parentRenderCount, setParentRenderCount] = useState(0)

  // Track parent renders
  React.useEffect(() => {
    setParentRenderCount(prev => prev + 1)
  })

  // Track individual toggle renders
  React.useEffect(() => {
    setRenderCounts(prev => ({
      toggle1: prev.toggle1 + 1,
      toggle2: prev.toggle2 + 1,
      toggle3: prev.toggle3 + 1,
      toggle4: prev.toggle4 + 1,
    }))
  })

  const handleToggle = (toggleKey) => {
    setToggles(prev => ({
      ...prev,
      [toggleKey]: !prev[toggleKey]
    }))
  }

  const ToggleComponent = optimized ? OptimizedToggle : UnoptimizedToggle

  return (
    <div className="demo-section">
      <h3>Day 5 ({optimized ? 'After' : 'Before'}): Toggle State Optimization</h3>
      
      <div className="stats">
        <div className="stat-item">
          <div className="stat-value">{parentRenderCount}</div>
          <div className="stat-label">Parent Renders</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">
            {Object.values(renderCounts).reduce((sum, count) => sum + count, 0)}
          </div>
          <div className="stat-label">Total Child Renders</div>
        </div>
      </div>

      <div className="toggle-section">
        <h4>Toggle Controls:</h4>
        <div style={{ marginTop: '15px' }}>
          {Object.keys(toggles).map((toggleKey) => (
            <ToggleComponent
              key={toggleKey}
              label={`Toggle ${toggleKey.slice(-1)}`}
              isActive={toggles[toggleKey]}
              onToggle={() => handleToggle(toggleKey)}
              renderCount={renderCounts[toggleKey]}
            />
          ))}
        </div>
      </div>

      <div className="cards-container">
        {Object.entries(toggles).map(([key, isActive]) => (
          <div key={key} className="card">
            <h4>Feature {key.slice(-1)}</h4>
            <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
            <p>Renders: {renderCounts[key]}</p>
            <div className="render-counter">
              {isActive ? 'ON' : 'OFF'}
            </div>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '20px', fontSize: '14px', opacity: 0.8 }}>
        {optimized 
          ? 'Optimized: React.memo prevents unnecessary rerenders of unchanged toggles'
          : 'Unoptimized: All toggles rerender when any single toggle changes'
        }
      </p>
    </div>
  )
}

export default ToggleDemo