import sampleWeather from './weather_api_output.json'

function WeatherCard({ weather }) {
  const condition = weather.weather[0]
  const temperature = Math.round(weather.main.temp - 273.15)

  return (
    <section>
      <h2>{weather.name}, {weather.sys.country}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
        alt=""
        width="100"
        height="100"
      />
      <p>{temperature}°C</p>
      <p>{condition.description}</p>
      <p>Humidity {weather.main.humidity}%</p>
      <p>Pressure {weather.main.pressure} hPa</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <WeatherCard weather={sampleWeather} />
    </main>
  )
}