import { Link } from 'react-router-dom'

function EpisodeList({ episodes }) {
    return (
        <ul className="episode-list">
            {episodes.map((episode) => (
                <li key={episode}>
                    <Link to={`/episode/${episode.split('/').pop()}`}>
                        Episodio {episode.split('/').pop()}
                    </Link>
                </li>
            ))}
        </ul>
    )
}

export default EpisodeList