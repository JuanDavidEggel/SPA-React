import { useEffect, useState } from 'react' 
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom' /*useParams es un hook de React Router que permite acceder a los parámetros de la URL. En este caso, se obtiene el id del personaje que se quiere mostrar*/
import EpisodeList from '../components/EpisodeList'

function CharacterDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [character, setCharacter] = useState(null) /*estado que inicialmente no tiene un personaje cargado; luego almacenará un objeto con los datos del personaje.*/
  const [loading, setLoading] = useState(true) /*useState sirve para guardar datos que pueden cambiar.*/
  const [error, setError] = useState(false)
  
  useEffect(() => { /*Sirve para ejecutar código cuando algo cambia.*/
    setLoading(true)
    setError(false)
    
    axios.get(`https://rickandmortyapi.com/api/character/${id}`) /*Hace una solicitud GET a la API para obtener los datos del personaje*/

      .then((response) => {
        setCharacter(response.data) /*Guarda en el estado el objeto recibido desde la API con los datos del personaje*/
      })

      .catch(() => {
        setError(true)
      })

      .finally(() => {
        setLoading(false)
      })

  }, [id]) /*useEffect se ejecuta cada vez que cambia el id*/

  if (loading) {
    return <h2>Cargando personaje...</h2>
  }

  if (error) {
    return <h2>Error al cargar personaje</h2>
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>
        Volver
      </button>

      <h2>{character.name}</h2>

      <img
        src={character.image}
        alt={character.name}
      />

      <p>Estado: {character.status}</p>
      <p>Especie: {character.species}</p>

      <h3>Episodios</h3>
      <EpisodeList episodes={character.episode} />
    </div>
  ) 
}

export default CharacterDetail