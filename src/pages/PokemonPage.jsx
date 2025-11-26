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
    <div>
      <button onClick={() => navigate("/allpokemons")}>go to pokemons page</button>
      {loading && <p>Loading...</p>}
      {error && <p>Error loading pokemon data. </p>}
      {!error && pokemon &&
        <div>
          <h1>Name: {pokemon.name}</h1>
          <p>Height: {pokemon.height}</p>
          <p>Weight: {pokemon.weight}</p>
          <p>
            Type:
            {pokemon.types.map((typeInfo, index) => (
            <span key={index}> {typeInfo.type.name}</span>
          ))}
          </p>
          <img src={pokemon?.sprites?.other.home.front_default} alt="" />
        </div>



      }
    </div>
  )
}

export default PokemonPage
