import {useEffect, useState} from "react"
import weatherData from "../../data/weather.json"
import Search from "../Search/Search.jsx"
import WeatherCard from "../WeatherCard/WeatherCard.jsx"
import s from "./WeatherApp.module.scss"

function WeatherApp() {
    const [city, setCity] = useState("")
    const [searchCity, setSearchCity] = useState("")
    const [weather, setWeather] = useState(null)
    const [error, setError] = useState("")

    const handleSearch = () =>{
        setSearchCity(city)
    }
    useEffect(() => {
        if (!searchCity) return
        const result = weatherData[searchCity]
        if (result) {
            setWeather(result)
            setError("")
        } else {
            setWeather(null)
            setError("Город не найден")
        }
    }, [searchCity]);


    return (
        <div className={s.container}>
            <Search value={city} onChange={(e) => setCity(e.target.value)} onSearch={handleSearch} />
            {weather && <WeatherCard weather={weather} />}
            {error && <p>{error}</p>}
        </div>
    )
}
export default WeatherApp
