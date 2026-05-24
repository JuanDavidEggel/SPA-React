function Pagination ({ page, setPage }) {
    return (
        <div>
            <button
                disabled={page === 1}
                onClick={() =>
                    setPage(page - 1)
                }>
                Anterior
            </button>

            <span>
                Página {page}
            </span>

            <button
                onClick={() =>
                    setPage(page + 1)
                }>
                Siguiente
            </button>
        </div>
    )
}

export default Pagination