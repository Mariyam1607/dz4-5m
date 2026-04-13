import s from "./Search.module.scss"


function Search ({value, onChange, onSearch}) {
    return (
        <div className={s.searchBox}>
            <input className={s.input}
                type="text"
                value={value}
                onChange={onChange}
                placeholder="Ведите город"
            />

            <button className={s.button} onClick={onSearch}>
                Найти
            </button>
        </div>
    )
}
export default Search