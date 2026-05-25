function SearchBar({ search, setSearch, setPage }) {
    return (
        <input
        type="text"
        placeholder="Buscar personaje"
        value={search}
        onChange={(e) => { /*Cuando el usuario escribe: se actualiza search y vuelve a página 1*/
          setSearch(e.target.value)
          setPage(1)
        }}
        />
    )
}

export default SearchBar