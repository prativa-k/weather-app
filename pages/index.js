import { useState, useEffect } from "react";
import { MainCard } from "../components/MainCard";
import { MetricsBox } from "../components/MetricsBox";
import { LoadingScreen } from "../components/LoadingScreen";
import styles from "../styles/Home.module.css";

export default function App() {
  // Setting up my "state" to hold the weather data and the choice between C or F
  const [weatherData, setWeatherData] = useState(null);
  const [unitSystem, setUnitSystem] = useState("metric");

  // This function goes and gets the fresh weather data from my API folder
  const fetchWeather = async () => {
    try {
      // I use my own internal /api/data route so I don't expose keys or complex URLs here
      const response = await fetch("/api/data");
      const data = await response.json();
      
      // Save the result into my state so the screen updates
      setWeatherData(data);
      
      // Just a little log to make sure it's working in the background
      console.log("Weather updated at: " + new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Oops, something went wrong with the fetch:", error);
    }
  };

  // This part runs once when the app starts up
  useEffect(() => {
    // Get the weather immediately
    fetchWeather();

    // Set an interval to refresh every hour so the bus station screen stays current
    const hourlyInterval = setInterval(() => {
      fetchWeather();
    }, 3600000); 

    // Important: Stop the timer if the page closes so it doesn't waste memory
    return () => clearInterval(hourlyInterval);
  }, []);

  // Simple function to flip between Celsius and Fahrenheit
  const changeSystem = () => {
    setUnitSystem((prev) => (prev === "metric" ? "imperial" : "metric"));
  };

  // If the data isn't ready yet, show my loading screen instead of a blank page
  if (!weatherData || !weatherData.sys) {
    return <LoadingScreen />;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        
        {/* Putting the toggle button at the top so it's easy to find on a phone */}
        <button className={styles.toggleBtn} onClick={changeSystem}>
          {unitSystem === "metric" ? "Afficher en °F" : "Afficher en °C"}
        </button>

        {/* The main top card with the big temperature and city name */}
        <MainCard
          city={weatherData.name}
          country={weatherData.sys.country}
          description={weatherData.weather[0].description}
          iconName={weatherData.weather[0].icon}
          unitSystem={unitSystem}
          weatherData={weatherData}
        />

        {/* The bottom box with the smaller details like humidity and wind */}
        <MetricsBox 
          weatherData={weatherData} 
          unitSystem={unitSystem} 
        />
        
      </div>
    </div>
  );
}