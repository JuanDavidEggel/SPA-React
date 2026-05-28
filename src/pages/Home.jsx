import { useEffect, useState } from 'react'
import axios from 'axios' /*Axios para realizar peticiones HTTP GET a la API.*/
import { Link } from 'react-router-dom'

import CharacterCard from '../components/CharacterCard'
import SearchBar from '../components/SearchBar'
import StatusFilter from '../components/StatusFilter'
import Pagination from '../components/Pagination'

function Home() {
  const [characters, setCharacters] = useState([]) /*estado para almacenar los personajes obtenidos de la API - guarda datos que cambian*/
  const [loading, setLoading] = useState(true) /*estado para indicar si se están cargando los datos de la API*/
  const [error, setError] = useState(false) /*estado para indicar si hubo un error al obtener los datos de la API*/
  const [search, setSearch] = useState('') /*estado para almacenar el valor del input de búsqueda*/
  const [status, setStatus] = useState('') /*estado para almacenar el filtro de estado*/
  const [page, setPage] = useState(1) /*estado para almacenar la página actual*/

  useEffect(() => { 
    setLoading(true)
    setError(false)

    /*Request a la API - axios hace requests HTTP y busca los personajes*/
    axios.get(`https://rickandmortyapi.com/api/character/?page=${page}&name=${search}&status=${status}`)

      .then((response) => { /*Entra cuando salió bien. Si la solicitud es exitosa, se actualiza el estado de personajes*/
        setCharacters(response.data.results) //se guarda la respuesta en response. response.data.results es un array con los personajes obtenidos de la API.
      })

      .catch(() => { /*Entra cuando falla.Si la solicitud falla,se limpia la lista y se activa el error*/
        setCharacters([])
        setError(true)
      })

      .finally(() => { /*Se ejecuta siempre*/
        setLoading(false)
      })

  }, [search, status, page]) /*useEffect se ejecuta cada vez que cambia:
  search, status o page que son variables de estado*/

  return (
    <div>
        <div className="menu">
          <Link className="menu-link" to="/episodes">Buscar episodio</Link>
          <Link className="menu-link" to="/locations">Ver locaciones</Link>
        </div>

        <h2>Personajes</h2>

        <div className="filters">
          <SearchBar search={search} setSearch={setSearch} setPage={setPage} /> {/*Se envian props al componente hijo*/}
          <StatusFilter status={status} setStatus={setStatus} setPage={setPage} />
        </div>

        {/*Renderizado condicional*/}
        {loading &&( //estado de carga - muestra el mensaje dentro de la página, el resto del contenido sigue renderizándose
          <p>Cargando...</p>
        )}

        {error &&( //estado de error
          <p>No se encontraron personajes</p>
        )}

        {!loading && !error && (
          <ul className="list">
            {characters.map((character) => ( //characters es un array, se itera con map para renderizar un CharacterCard por cada personaje.
              <CharacterCard
                key={character.id} character={character} /> //key prop que React necesita cuando uso .map(), usa id ya que es único por personaje.
            ))}
          </ul>
        )}

        <Pagination page={page} setPage={setPage} />
    </div>
  )
}

export default Home