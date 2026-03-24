import React from 'react'
import { Link } from 'react-router-dom'
const Start = () => {
  return (
    <div className="start-container">

      <h1>Pokémons</h1>
      <p style={{ fontSize: '1.3em', color: '#2d3436' }}>Discover all Pokémon from the first generation!</p>
      <Link to="/allpokemons" className="start-link">Start Your Adventure</Link>

    </div>
  )
}

export default Start
