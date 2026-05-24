import { Link } from 'react-router-dom'

function CharacterCard({ character }) {

  return (
    <li className="card">
      <Link to={`/character/${character.id}`}> {/*Forma de cambiar de página en React Router*/}

        <img
        src={character.image}
        alt={character.name}
        width="120"/>

        <h3>{character.name}</h3>
      </Link>

      <p>Estado: {character.status}</p>
      <p>Especie: {character.species}</p>
    </li>
  )
  
}

export default CharacterCard