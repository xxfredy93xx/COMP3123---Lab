export async function GET(request) {
  const city = new URL(request.url).searchParams.get('q')?.trim()
  const apiKey = process.env.OPENWEATHER_API_KEY

  if (!city) {
    return Response.json({ error: 'Enter a city.' }, { status: 400 })
  }

  if (!apiKey) {
    return Response.json({ error: 'Weather API key is missing.' }, { status: 500 })
  }

  const url = new URL('https://api.openweathermap.org/data/2.5/weather')
  url.search = new URLSearchParams({ q: city, units: 'metric', appid: apiKey })

  try {
    const result = await fetch(url, { signal: AbortSignal.timeout(10000) })
    return Response.json(await result.json(), { status: result.status })
  } catch {
    return Response.json({ error: 'Weather service is unavailable.' }, { status: 502 })
  }
}