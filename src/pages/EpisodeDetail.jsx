import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate, Link } from 'react-router-dom'

function EpisodeDetail() {
  const { id } = useParams() //obtiene el id dinamico desde la URL
  const navigate = useNavigate()
  const [episode,setEpisode]=useState(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(false)

  useEffect(()=>{
    setLoading(true)
    setError(false)

    axios.get(`https://rickandmortyapi.com/api/episode/${id}`)

      .then((response)=>{
          setEpisode(response.data)
      })

      .catch(()=>{
          setError(true)
      })

      .finally(()=>{
          setLoading(false)
      })

  },[id])

  if(loading) {
    return <p>Cargando...</p> // muestra solo el mensaje, nada más de la página se renderiza
  }
    
  if(error) {
    return <p>Error</p>
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>
        Volver
      </button>

      <h2>{episode.name}</h2>

      <p>Código: {episode.episode}</p>
      <p>Fecha de estreno: {episode.air_date}</p>

      <h3>Personajes</h3>

      <ul className="search-results">
        {
          episode.characters.map((character)=>( //episode.characters es un array de URLs de personajes, se itera con map para renderizar un Link por cada personaje.
            <li key={character}>
              <Link to={`/character/${character.split('/').pop()}`}>
                Personaje {character.split('/').pop()}
              </Link>
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default EpisodeDetail