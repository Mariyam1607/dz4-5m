import s from "./WeatherCard.module.scss"


function WeatherCard({ weather }) {
    return (
        <div className={s.card}>
            <h2>Погода</h2>

            <p className={s.temp}>{weather.temp}°C</p>
            <p className={s.desc}>{weather.description}</p>
            <p>{weather.icon}</p>
        </div>
    );
}
export default WeatherCard