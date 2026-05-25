import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function EpisodeSearch() {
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
    <div>
        <Link to="/">Volver</Link>

        <h2>Buscar episodio</h2>

        <input
            value={search}
            placeholder="Buscar episodio"
            onChange={(e)=> {
                setSearch(e.target.value)
            }}
        />

        {loading && (
            <p>Buscando...</p>
        )}
        
        <ul>{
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
 )
}

export default EpisodeSearch