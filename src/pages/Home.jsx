import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

import CharacterCard from '../components/CharacterCard'
import SearchBar from '../components/SearchBar'
import StatusFilter from '../components/StatusFilter'
import Pagination from '../components/Pagination'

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
        <div className="menu">
          <Link className="menu-link" to="/episodes">Buscar episodio</Link>
          <Link className="menu-link" to="/locations">Ver locaciones</Link>
        </div>

        <h2>Personajes</h2>

        <div className="filters">
          <SearchBar search={search} setSearch={setSearch} setPage={setPage} />
          <StatusFilter status={status} setStatus={setStatus} setPage={setPage} />
        </div>

        {loading &&(
          <h2>Cargando...</h2>
        )}

        {error &&(
          <h2>No se encontraron personajes</h2>
        )}

        {!loading && !error && (
          <ul className="list">
            {characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
              />
            ))}
          </ul>
        )}

        <Pagination page={page} setPage={setPage} />
    </div>
  )
}

export default Home