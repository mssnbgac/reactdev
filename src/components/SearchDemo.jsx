import React, { useState, useMemo } from 'react'

// Generate sample data
const generateData = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i + 1}`,
    category: ['Electronics', 'Books', 'Clothing', 'Home'][i % 4],
    price: Math.floor(Math.random() * 1000) + 10,
  }))
}

const SAMPLE_DATA = generateData(10000) // Large dataset

function SearchDemo({ optimized }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [renderCount, setRenderCount] = useState(0)

  // Track renders
  React.useEffect(() => {
    setRenderCount(prev => prev + 1)
  })

  // Unoptimized search - processes full dataset every time
  const unoptimizedResults = SAMPLE_DATA.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Optimized search - uses useMemo and limits results
  const optimizedResults = useMemo(() => {
    if (!searchTerm) return SAMPLE_DATA.slice(0, 50) // Show first 50 items when no search
    
    const filtered = SAMPLE_DATA.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    
    return filtered.slice(0, 100) // Limit to 100 results
  }, [searchTerm])

  const results = optimized ? optimizedResults : unoptimizedResults
  const displayResults = optimized ? results : results.slice(0, 50) // Limit display for performance

  return (
    <div className="demo-section">
      <h3>Day 3 ({optimized ? 'After' : 'Before'}): Search Optimization</h3>
      
      <div className="controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="stats">
        <div className="stat-item">
          <div className="stat-value">{results.length}</div>
          <div className="stat-label">Results Found</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{displayResults.length}</div>
          <div className="stat-label">Results Displayed</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{renderCount}</div>
          <div className="stat-label">Component Renders</div>
        </div>
      </div>

      <div className="cards-container">
        {displayResults.map((item) => (
          <div key={item.id} className="card">
            <h4>{item.name}</h4>
            <p>Category: {item.category}</p>
            <p>Price: ${item.price}</p>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '20px', fontSize: '14px', opacity: 0.8 }}>
        {optimized 
          ? 'Optimized: useMemo caches search results, limited display for better performance'
          : 'Unoptimized: Full dataset processed on every keystroke'
        }
      </p>
    </div>
  )
}

export default SearchDemo