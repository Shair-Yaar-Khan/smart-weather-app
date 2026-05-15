import axios from 'axios'

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

const FORECAST_BASE_URL = "https://api.openweathermap.org/data/2.5/forecast"

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

export const fetchWeatherData = async (city)=>{

    try {

      const response = await axios.get(
        `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
      )

      console.log(response.data)

      return response.data

    } catch (error) {

      console.log(error)

    }

}

export const fetchForecastData = async (city)=>{

    try {

      const response = await axios.get(
        `${FORECAST_BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
      )

      console.log(response.data)

      return response.data

    } catch (error) {

      console.log(error)

    }

}

const GEO_BASE_URL = "https://api.openweathermap.org/geo/1.0/direct"

export const fetchCitySuggestions = async (city)=>{

     try {

        const response = await axios.get(
          `${GEO_BASE_URL}?q=${city},IN&limit=5&appid=${API_KEY}`
        )

        console.log(response.data)

        return response.data

     } catch (error) {

        console.log(error)

        return []

     }

}