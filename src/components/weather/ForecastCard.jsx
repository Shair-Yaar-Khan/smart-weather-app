import React from "react";

import {
  Cloud,
  CloudRain,
  Sun,
} from "lucide-react";

const ForecastCard = ({ forecastData }) => {

const filteredForecast = forecastData.filter((item) =>
  item.dt_txt.includes("12:00:00")
);

  const getDayName = (dateString) => {

    const date = new Date(dateString);

    return date.toLocaleDateString("en-US", {
      weekday: "short",
    });

  };

  const getWeatherIcon = (weather) => {

    const condition = weather.toLowerCase();

    if (condition.includes("rain")) {
      return <CloudRain size={40} />;
    }

    if (condition.includes("clear")) {
      return <Sun size={40} />;
    }

    return <Cloud size={40} />;

  };

  return (

    <section className="mt-12 w-full rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl">

      <div>

        <h2 className="text-3xl font-bold">
          5-Day Forecast
        </h2>

        <p className="mt-2 text-gray-300">
          Weather forecast for upcoming days
        </p>

      </div>

      <div className="mt-8 flex gap-5 overflow-x-auto pb-4 scrollbar-hide">

        {filteredForecast.map((item, index) => (

          <div
            key={index}
            className="min-w-[220px] rounded-3xl border border-white/10 bg-black/20 p-6 backdrop-blur-lg transition-all duration-300 hover:scale-105 hover:bg-black/30"
          >

            <div className="flex items-center justify-between">

              <h3 className="text-2xl font-bold">
                {getDayName(item.dt_txt)}
              </h3>

              <div className="text-yellow-300">
                {getWeatherIcon(item.weather[0].main)}
              </div>

            </div>

            <div className="mt-8">

              <h2 className="text-5xl font-bold">
                {Math.round(item.main.temp)}°C
              </h2>

              <p className="mt-4 text-lg capitalize text-gray-300">
                {item.weather[0].description}
              </p>

            </div>

            <div className="mt-8 flex items-center justify-between text-sm text-gray-300">

              <p>
                Humidity
              </p>

              <p>
                {item.main.humidity}%
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

};

export default ForecastCard;