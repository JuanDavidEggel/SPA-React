import { Routes, Route } from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import CharacterDetail from './pages/CharacterDetail'
import EpisodeDetail from './pages/EpisodeDetail'

function App() {
  return (
    <div className="app">
      <h1 className="title">Rick & Morty App</h1>

       <Routes>
        <Route path="/" element={<Home />} /> {/*Ruta principal/base*/}

        <Route path="/character/:id" element={<CharacterDetail />} />

        <Route path="/episode/:id" element={<EpisodeDetail />} />
      </Routes>
    </div>
  )
}

export default App