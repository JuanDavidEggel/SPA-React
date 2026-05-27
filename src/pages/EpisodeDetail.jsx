import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate, Link } from 'react-router-dom'

function EpisodeDetail() {
  const { id } = useParams()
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
    return <h2>Cargando...</h2>
  }
    
  if(error) {
    return <h2>Error</h2>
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
          episode.characters.map((character)=>(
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