import { useEffect, useState } from 'react' 
import axios from 'axios'
import { useParams } from 'react-router-dom' /*useParams es un hook de React Router que permite acceder a los parámetros de la URL. En este caso, se obtiene el id del personaje que se quiere mostrar*/


function CharacterDetail() {
  const { id } = useParams()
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
      <h2>{character.name}</h2>

      <img
        src={character.image}
        alt={character.name}
      />

      <p>Estado: {character.status}</p>
      <p>Especie: {character.species}</p>

      <h3>Episodios</h3>
      <ul>
        {character.episode.map((episode) => ( /*character.episode contiene un array de URLs de episodios. map() recorre cada episodio uno por uno.
        (episode) reperesenta una URL de episodio; se usa como key y también para obtener el número del episodio.*/
          <li key={episode}> {/*se usa la URL como key porque cada episodio tiene una URL única.*/}
            Episodio {episode.split('/').pop()} {/*episode.split('/') separa la URL en partes usando '/' como separador, y pop() devuelve la última parte o valor, que es el número del episodio*/}
          </li>
        ))}
      </ul>
    </div>
  ) 
}

export default CharacterDetail