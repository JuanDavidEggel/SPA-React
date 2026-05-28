function SearchBar({ search, setSearch, setPage }) {
    return (
        <input
            type="text"
            placeholder="Buscar personaje"
            value={search}
            onChange={(e) => { /*Cuando el usuario escribe: se actualiza search y vuelve a página 1*/
                setSearch(e.target.value) //actualiza el estado de la variable search con el valor del input cada vez que el usuario escribe algo en el campo de búsqueda. e.target.value es el valor actual del input.
                setPage(1) //vuelvo automaticamente a la pagina 1
            }}
        />
    )
}

export default SearchBar