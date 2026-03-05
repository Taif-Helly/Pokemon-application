import { useState, useEffect } from 'react'
import { useParams, useNavigate , Link} from 'react-router-dom'

const PokemonPage = () => {
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {

    const fetchData = async () => {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon/' + id)
        if (!response.ok) {
          setError(true)
          throw new Error('Network response was not ok')
        }
        const data = await response.json()
        setPokemon(data)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()


  }, [])

  return (
    <div className="pokemon-detail-container">
      <button className="nav-button" onClick={() => navigate("/allpokemons")}>← Back</button>
      {loading && <p className="loading">⏳ Loading Pokémon...</p>}
      {error && <p className="error">❌ Error loading Pokémon data.</p>}
      {!error && pokemon &&
        <div>
          <div className="pokemon-header">
            <h1>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h1>
          </div>
          <img className="pokemon-image" src={pokemon?.sprites?.other.home.front_default} alt={pokemon.name} />
          <div className="pokemon-info">
            <p><strong>Height:</strong> {(pokemon.height / 10).toFixed(1)} m</p>
            <p><strong>Weight:</strong> {(pokemon.weight / 10).toFixed(1)} kg</p>
            <div className="pokemon-types-section">
              <strong>Types:</strong>
              <div className="pokemon-types">
                {pokemon.types.map((typeInfo, index) => (
                  <span key={index} className="type-badge">{typeInfo.type.name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>



      }
    </div>
  )
}

export default PokemonPage
