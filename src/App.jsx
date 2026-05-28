import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import CharacterDetail from './pages/CharacterDetail'
import EpisodeDetail from './pages/EpisodeDetail'
import EpisodeSearch from './pages/EpisodeSearch'
import Locations from './pages/Locations'

function App() {
  return (
    <div className="app">
      <h1 className="title">Rick & Morty</h1>

       <Routes>
        <Route path="/" element={<Home />} /> {/*Ruta principal/base*/}
        <Route path="/character/:id" element={<CharacterDetail />} /> {/*:id es un parámetro dinámico que representa el id del personaje.*/}
        <Route path="/episode/:id" element={<EpisodeDetail />} />
        <Route path="/episodes" element={<EpisodeSearch />}/> {/*path dice en que URL debe activarse esa ruta*/}
        <Route path="/locations" element={<Locations />}/> {/*element dice que componente debe renderizarse cuando la URL coincide con el path*/}
      </Routes>
    </div>
  )
}

export default App