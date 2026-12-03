# 101566804_comp3123_labtest2

## Project description

For this lab I used what I learned about React, state, effects,
and API requests to build the weather dashboard. The app loads Torontos
current weather when it opens and lets users search for another city.
It displays the temperature, weather conditions, weather icon,
feels-like temperature, humidity, pressure, and wind speed.

[Live weather dashboard on Vercel](https://101566804comp3123labtest2.vercel.app/)

## Weather API

I used the OpenWeatherMap Current Weather API for live weather.
The app requests units and displays temperatures in Celsius.
React uses an RxJS observable to handle weather requests. I tested
the deployed weather endpoint in Postman and received a 200 OK response
for Toronto.

## Local setup

1. Open a terminal in the `101566804_comp3123_labtest2` folder.
2. Run npm install.
3. Create a `.env.local` file beside `package.json` and add this line,
   replacing `your_key_here` with your own OpenWeatherMap API key:

   ```env
   OPENWEATHER_API_KEY=your_key_here
```

4. Run npm run dev and open the local URL shown in the terminal.

## Screenshots

### Kitchener search

The dashboard displays current weather for Kitchener after a city search.

![Kitchener weather dashboard](screen-shots/kitchener.png)

### Guelph search

Searching for Guelph updates the city and weather details.

![Guelph weather dashboard](screen-shots/guelph.png)

## Notes

I used the sample `weather_api_output.json` provided with the lab to
understand the response fields. The finished dashboard uses live
weather data. You can include a country code to narrow the search,
such as `Kitchener,CA`.