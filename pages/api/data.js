// here is the logic part where it says the api of the weather fetching the data - middleware 
import { DefaultCity } from "../../config";

export default async function handler(req, res) {
  try {
    // FIX: Added .lon to DefaultCity and ensured all required fields match the formatting below
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${DefaultCity.lat}&longitude=${DefaultCity.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,wind_speed_10m_max&hourly=temperature_2m,visibility,apparent_temperature&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,is_day&timezone=auto`
    );

    const data = await response.json();
    
    const formattedData = {
      ...data,
      name: DefaultCity.city,
      sys: { // this tell stores the location
        country: DefaultCity.country,
        // Open-Meteo gives strings like "2024-03-09T06:30". 
        // by adding math.floor it converts them into Unix Timestamps (seconds) which  helpers expect.
        sunrise: Math.floor(new Date(data.daily.sunrise[0]).getTime() / 1000),
        sunset: Math.floor(new Date(data.daily.sunset[0]).getTime() / 1000),
      },
      main: {
        temp: data.current.temperature_2m,
        feels_like: data.current.apparent_temperature,
        humidity: data.current.relative_humidity_2m,
        temp_max: data.daily.temperature_2m_max[0],
        temp_min: data.daily.temperature_2m_min[0],
      },
      wind: {
        speed: data.current.wind_speed_10m,
        deg: data.current.wind_direction_10m,
      },
      visibility: data.hourly.visibility[0],
      // created data manually so that icons and descriptions work
      weather: [
        {
          description: "Clear Sky", 
          icon: data.current.is_day ? "01d" : "01n",
        },
      ],
    };

    res.status(200).json(formattedData);  // status 200 is the success status
  } catch (error) {
    // If the URL or data mapping fails, this catches the error
    res.status(500).json({ message: "Error fetching from Open-Meteo" });
  }
}

