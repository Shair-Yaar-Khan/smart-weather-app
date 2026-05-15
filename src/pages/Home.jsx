import React, { useState } from "react";

import SearchBar from "../components/search/SearchBar";

import {
  fetchWeatherData,
  fetchForecastData,
} from "../services/weatherApi";

import CurrentWeatherCard from "../components/weather/CurrentWeatherCard";

import ForecastCard from "../components/weather/ForecastCard";

const Home = () => {

  const [city, setCity] = useState("");

  const [weatherData, setWeatherData] = useState(null);

  const [forecastData, setForecastData] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleSearch = async (searchedCity) => {

    try {

      setLoading(true);

      setError("");

      setCity(searchedCity);

      const data = await fetchWeatherData(searchedCity);

      // FIXED
      if (!data) {

        setError("City not found");

        setWeatherData(null);

        setForecastData([]);

        return;

      }

      setWeatherData(data);

      const forecast = await fetchForecastData(searchedCity);

      // FIXED
      if (forecast && forecast.list) {

        setForecastData(forecast.list);

      }

    } catch (error) {

      console.log(error);

      setError("Something went wrong");

      setWeatherData(null);

      setForecastData([]);

    } finally {

      setLoading(false);

    }

  };

  const getBackgroundClass = () => {

    if (!weatherData) {
      return "from-black via-[#4a044e] to-[#dc2626]";
    }

    const condition =
      weatherData.weather[0].main.toLowerCase();

    if (condition.includes("clear")) {
      return "from-sky-400 via-blue-500 to-yellow-300";
    }

    if (condition.includes("cloud")) {
      return "from-gray-700 via-gray-800 to-gray-900";
    }

    if (condition.includes("rain")) {
      return "from-slate-900 via-blue-900 to-slate-800";
    }

    if (condition.includes("thunder")) {
      return "from-black via-purple-900 to-gray-900";
    }

    if (condition.includes("snow")) {
      return "from-slate-200 via-slate-400 to-slate-600";
    }

    return "from-black via-[#4a044e] to-[#dc2626]";

  };

  return (

    <main
      className={`min-h-screen bg-gradient-to-br ${getBackgroundClass()} text-white transition-all duration-700`}
    >

      <div className="min-h-screen bg-black/20 backdrop-blur-sm">

        <div className="mx-auto max-w-7xl px-4 py-16">

          <div className="flex flex-col items-center justify-center gap-16 lg:flex-row">

            <section className="w-full rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-lg">

              <h1 className="text-4xl font-bold tracking-wide">
                Smart Weather Dashboard
              </h1>

              <p className="mt-3 text-gray-200">
                Real-time weather updates with modern UI
              </p>

              <SearchBar handleSearch={handleSearch} />

              {loading && (

                <div className="mt-6 flex items-center gap-3">

                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>

                  <p className="text-gray-200">
                    Fetching weather...
                  </p>

                </div>

              )}

              {error && (

                <div className="mt-6 rounded-2xl border border-red-400/30 bg-red-500/20 p-4 text-red-100">

                  <p className="font-semibold">
                    {error}
                  </p>

                </div>

              )}

            </section>

            {weatherData && (
              <CurrentWeatherCard weatherData={weatherData} />
            )}

          </div>

          {forecastData.length > 0 && (
            <ForecastCard forecastData={forecastData} />
          )}

        </div>

      </div>

    </main>

  );

};

export default Home;