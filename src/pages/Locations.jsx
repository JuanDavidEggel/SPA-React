import { useEffect, useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function Locations() {
  const navigate = useNavigate()
  const [locations, setLocations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {

    axios.get('https://rickandmortyapi.com/api/location')
    
    .then((response) => {
        setLocations(
          response.data.results)
      })

      .catch(() => {
        setError(true)
      })

      .finally(() => {
        setLoading(false)
      })

  }, [])

  if (loading) {
    return <h2>Cargando...</h2>
  }

  if (error) {
    return <h2>Error</h2>
  }

  return (
    <div className="page-container">
        <button onClick={() => navigate(-1)}>
            Volver
        </button>

        <div className="page-box">
            <h2>Locaciones</h2>
                <div className="locations">{
                    locations.map((location) => (
                        <div className="location" key={location.id}>
                            <h3>{location.name}</h3>
                            <p>Tipo: {location.type}</p>
                            <p>Dimensión: {location.dimension}</p>
                            <p>Residentes: {location.residents.length}</p>
                        </div>
                    ))}
                </div>
        </div>
    </div>
  )
}

export default Locations