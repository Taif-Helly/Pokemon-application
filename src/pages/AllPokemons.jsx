import React from 'react'
import { useState , useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const AllPokemons = () => {
  const [pokemons, setPokemons] = useState([])
  const [selectedPokemon, setSelectedPokemon] = useState(1);
  const navigate = useNavigate();
  useEffect(() => {
  /*   fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
      .then((response) => response.json())
      .then((data) => setPokemons(data.results)) */
const fetchPokemons = async () => {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
  const data = await response.json()
  setPokemons(data.results)
  console.log(data.results[0].name)
}
fetchPokemons();
  }, [])

  const handleShowInfo = () => {
    navigate(`/pokemon/${selectedPokemon}` );

}
  return (
    <div className="pokemons-container">
      <h1>All Pokémon</h1>
      <div className="pokemon-controls">
        <p>Select a Pokémon to view detailed information</p>
        <select  onChange={(e)=> setSelectedPokemon(e.target.value)} name="pokemon-select" id="pokemon-select">
          <option value="">-- Choose a Pokémon --</option>
          {pokemons.map((pokemon, index) => (
            <option key={index} value={index+1}>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</option>
          ))}
        </select>
        <button className="nav-button" onClick={()=> handleShowInfo()}>View Details</button>
      </div>
    </div>
  )
}

export default AllPokemons
