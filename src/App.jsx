import { Route, Routes } from 'react-router-dom'
import AllPokemons from './pages/AllPokemons.jsx'
import Pokemonpage from './pages/PokemonPage.jsx'
import Start from './pages/Start.jsx'
import ErrorPage from './pages/ErrorPage.jsx'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/allpokemons" element={<AllPokemons />} />
        <Route path="/pokemon/:id" element={<Pokemonpage />} />
        <Route path="*" element={<ErrorPage />} />
        
      </Routes>
    </div>
  )
}

export default App
