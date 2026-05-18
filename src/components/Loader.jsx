import React from 'react'
import './Loader.css'

function Loader() {
  return (
    <div className="loader-shell" role="status" aria-label="Loading notifications">
      <div className="loader-dots">
        <span className="loader-dot"></span>
        <span className="loader-dot"></span>
        <span className="loader-dot"></span>
      </div>
      <p>Fetching notifications...</p>
    </div>
  )
}

export default Loader
