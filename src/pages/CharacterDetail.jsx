import { useEffect, useState } from 'react' 
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom' /*useParams es un hook de React Router que permite acceder a los parámetros de la URL. En este caso, se obtiene el id del personaje que se quiere mostrar*/
import EpisodeList from '../components/EpisodeList'

function CharacterDetail() {
  const { id } = useParams() //obtiene el id dinamico desde la URL - useParams devuelve un objeto y se desestructura para obtener solo el id
  const navigate = useNavigate() //funcion que permite navegar entre paginas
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
    return <p>Cargando personaje...</p> //muestra el mensaje dentro de la página, el resto del contenido sigue renderizándose
  }

  if (error) {
    return <p>Error al cargar personaje</p>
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
      <EpisodeList episodes={character.episode} /> {/*character.episode array de episodios donde aparece el personaje*/}
    </div>
  ) 
}

export default CharacterDetail