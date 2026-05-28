import { Link } from 'react-router-dom'

function EpisodeList({ episodes }) {
    return (
        <ul className="episode-list">
            {episodes.map((episode) => ( /*episodes es un array de objetos y .map recorre cada elemento del array. Por cada episode crea un <li>*/
                <li key={episode}>
                    <Link to={`/episode/${episode.split('/').pop()}`}> {/*episode.split('/').pop() extrae el ID desde la URL de la API. ${} es el operador 
                        de interpolación que me permite insertar el resultado de una operacion directamente dentro del texto*/}
                        Episodio {episode.split('/').pop()}
                    </Link>
                </li>
            ))}
        </ul>
    )
}

export default EpisodeList