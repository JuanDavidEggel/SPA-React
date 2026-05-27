import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function EpisodeSearch() {
    const navigate = useNavigate()
    const [episodes,setEpisodes]=useState([])
    const [search,setSearch]=useState('')
    const [loading,setLoading]=useState(false)

 useEffect(()=>{
    if(search===''){
        setEpisodes([])
        return
    }

    setLoading(true)

    axios.get(`https://rickandmortyapi.com/api/episode/?name=${search}`)

        .then((response)=>{
            setEpisodes(response.data.results)
        })

        .catch(()=>{
            setEpisodes([])
        })

        .finally(()=>{
            setLoading(false)
        })
 },[search])

 return(
    <div className="page-container">
        <button onClick={() => navigate(-1)}>
         Volver
        </button>

        <div className="page-box">
            <h2>Buscar episodio</h2>

            <input
                value={search}
                placeholder="Buscar episodio"
                onChange={(e)=> {
                    setSearch(e.target.value)
                }}
            />

            <p className="search-text">
                Escribí el nombre de un episodio para buscar información.
            </p>

            {loading && (
                <p>Buscando...</p>
            )}
            
            <ul className="search-results">{
                episodes.map((episode)=>(
                        <li key={episode.id}>
                            <Link
                            to={`/episode/${episode.id}`}>
                            {episode.name}
                            </Link>
                        </li>
                    ))
                }
            </ul>
        </div>
    </div>
 )
}

export default EpisodeSearch