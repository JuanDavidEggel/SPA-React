import { useEffect, useState } from 'react'
import axios from 'axios'

import CharacterCard from '../components/CharacterCard'

function Home() {
  const [characters, setCharacters] = useState([]) /*estado para almacenar los personajes obtenidos de la API*/
  const [loading, setLoading] = useState(true) /*estado para indicar si se están cargando los datos de la API*/
  const [error, setError] = useState(false) /*estado para indicar si hubo un error al obtener los datos de la API*/
  const [search, setSearch] = useState('') /*estado para almacenar el valor del input de búsqueda*/
  const [status, setStatus] = useState('') /*estado para almacenar el filtro de estado*/
  const [page, setPage] = useState(1) /*estado para almacenar la página actual*/

  useEffect(() => { 
    setLoading(true)
    setError(false)

    /*axios hace requests HTTP y busca los personajes*/
    axios.get(`https://rickandmortyapi.com/api/character/?page=${page}&name=${search}&status=${status}`)

      .then((response) => { /*Entra cuando salió bien. Si la solicitud es exitosa, se actualiza el estado de personajes*/
        setCharacters(response.data.results)
      })

      .catch(() => { /*Entra cuando falla.Si la solicitud falla,se limpia la lista y se activa el error*/
        setCharacters([])
        setError(true)
      })

      .finally(() => { /*Se ejecuta siempre*/
        setLoading(false)
      })

  }, [search, status, page]) /*useEffect se ejecuta cada vez que cambia:
  search, status o page*/

  return (
    <div>
      <h2>Personajes</h2>
      <input
        type="text"
        placeholder="Buscar personaje"
        value={search}
        onChange={(e) => { /*Cuando el usuario escribe: se actualiza search y vuelve a página 1*/
          setSearch(e.target.value)
          setPage(1)
        }}
      />

      <select
        value={status}
        onChange={(e) => { /*Cuando cambia el filtro: se actualiza status y vuelve a página 1*/
          setStatus(e.target.value)
          setPage(1)
        }}>

        <option value="">
          Todos
        </option>

        <option value="alive">
          Vivo
        </option>

        <option value="dead">
          Muerto
        </option>

        <option value="unknown">
          Desconocido
        </option>
      </select>
      
      {loading &&(
        <h2>Cargando...</h2>
      )}

      {error &&(
        <h2>No se encontraron personajes</h2>
      )}

      {!loading && !error && (
        <ul>
          {characters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
            />
          ))}
        </ul>
      )}

      <button
        disabled={page === 1}
        onClick={() =>
          setPage(page - 1)
        }>
        Anterior
      </button>

      <span>
        Página {page}
      </span>

      <button
        onClick={() =>
          setPage(page + 1)
        }>
        Siguiente
      </button>
    </div>
  )
}

export default Home