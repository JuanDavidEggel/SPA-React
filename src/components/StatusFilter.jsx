function StatusFilter({ status, setStatus, setPage }) {
    return (
      <select
        value={status}
        onChange={(e) => { /*Cuando cambia el filtro: se actualiza status y vuelve a página 1*/
          setStatus(e.target.value)
          setPage(1)
        }}>

        <option value=""> {/*El valor vacío representa el filtro "Todos".*/}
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
    )
}

export default StatusFilter