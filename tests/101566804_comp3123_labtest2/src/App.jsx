import { useEffect, useState } from 'react'
import { fromFetch } from 'rxjs/fetch'

function WeatherCard({ weather }) {
  const condition = weather.weather[0]

  return (
    <section>
      <h2>{weather.name}, {weather.sys.country}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
        alt=""
        width="100"
        height="100"
      />
      <p>{Math.round(weather.main.temp)}°C</p>
      <p>{condition.description}</p>
      <p>Feels like {Math.round(weather.main.feels_like)}°C</p>
      <p>Humidity {weather.main.humidity}%</p>
      <p>Pressure {weather.main.pressure} hPa</p>
      <p>Wind {Math.round(weather.wind.speed * 3.6)} km/h</p>
    </section>
  )
}

export default function App() {
  const [cityInput, setCityInput] = useState('')
  const [search, setSearch] = useState({ city: 'Toronto,CA' })
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const params = new URLSearchParams({ q: search.city })

    const subscription = fromFetch(`/api/weather?${params}`, {
      async selector(response) {
        if (response.status === 404) {
          throw new Error(`No weather found for ${search.city}.`)
        }

        if (!response.ok) {
          throw new Error(`Weather request failed (${response.status}).`)
        }

        return response.json()
      },
    }).subscribe({
      next: setWeather,
      error: (requestError) => setError(requestError.message),
    })

    return () => subscription.unsubscribe()
  }, [search])

  function handleSearch(event) {
    event.preventDefault()
    const city = cityInput.trim()

    if (city) {
      setWeather(null)
      setError('')
      setSearch({ city })
    }
  }

  return (
    <main>
      <h1>Weather Dashboard</h1>

      <form onSubmit={handleSearch}>
        <label htmlFor="city">City</label>
        <input
          id="city"
          value={cityInput}
          onChange={(event) => setCityInput(event.target.value)}
          placeholder="e.g. Kitchener,CA"
          required
        />
        <button type="submit">Search</button>
      </form>

      {error && <p role="alert">{error}</p>}
      {!weather && !error && <p role="status">Loading {search.city}…</p>}
      {weather && <WeatherCard weather={weather} />}
    </main>
  )
}