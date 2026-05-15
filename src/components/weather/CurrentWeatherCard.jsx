import React from 'react'
import { Droplets,Wind,Gauge,Thermometer,MapPin } from 'lucide-react'

const CurrentWeatherCard = ({weatherData}) => {

  return (
   <section className='mt-10 w-full rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl'>
      <div className='flex flex-col gap-6 md:flex-row md:items-center md:justify-between'>
        
        <div>

         <h2 className='text-5xl font-bold'>{weatherData.main.temp}°C</h2>   

          <div className='mt-3 flex items-center gap-2'>
            <MapPin size={22}/>
            <p className='text-2xl font-semibold'>{weatherData.name}</p>
          </div>
          <p className='mt-2 capitalize text-gray-300'>{weatherData.weather[0].description}</p>
        </div>

        <div className='grid grid-cols-2 gap-4'>
            <div className='rounded-2xl bg-black/20 p-4'>
                <div className='flex items-center gap-2 text-gray-300'>
                    <Droplets size={18}/>

                    <p className='text-sm'>Humidity</p>
                </div>
                <h3 className='mt-2 text-2xl font-bold'>{weatherData.main.humidity}%</h3>
            </div>

            <div className='rounded-2xl bg-black/20 p-4'>
                <div className='flex items-center gap-2 text-gray-300'>
                    <Wind size={18}/>
                    <p className='text-sm'>Wind Speed</p>
                </div>
                <h3 className='mt-2 text-2xl font-bold'>{weatherData.wind.speed}m/s</h3>
            </div>

            <div className='rounded-2xl bg-black/20 p-4'>
                <div className='flex items-center gap-2 text-gray-300'>
                    <Thermometer size={18}/>
                    <p className='text-sm'>Feels Like</p>
                </div>
                <h3 className='mt-2 text-2xl font-bold'>{weatherData.main.feels_like}°C</h3>
            </div>

            <div className='rounded-2xl bg-black/20 p-4'>
                <div className='flex items-center gap-2 text-gray-300'>
                    <Gauge size={18}/>
                    <p className='text-sm'>Pressure</p>
                </div>

                <h3 className='mt-2 text-2xl font-bold'>{weatherData.main.pressure} hpa</h3>
            </div>
        </div>
      </div>
   </section>
  )
}

export default CurrentWeatherCard
