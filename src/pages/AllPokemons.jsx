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
    <div>
      <h1>All Pokemons</h1>
      <select  onChange={(e)=> setSelectedPokemon(e.target.value)} name="" id="">
        {pokemons.map((pokemon, index) => (
          <option key={index} value={index+1}>{pokemon.name}</option>
        ))}
      </select>
      <button onClick={()=> handleShowInfo()}>Show info</button>
    </div>
  )
}

export default AllPokemons
