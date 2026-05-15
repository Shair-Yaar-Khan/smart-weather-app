import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { fetchWeatherData,fetchCitySuggestions } from "../../services/weatherApi";

const SearchBar = ({ handleSearch }) => {

  const [inputValue, setInputValue] = useState("");

  const [suggestions,setSuggestions] = useState([])

  const handleSubmit = ()=>{
    handleSearch(inputValue)
  }
   
   useEffect(()=>{
    
    const getSuggestions = async ()=>{
      if(!inputValue){
        setSuggestions([])
        return
      }
      const data = await fetchCitySuggestions(inputValue)
         
      if(data[0]?.name?.toLowerCase() === inputValue.toLowerCase()){
        setSuggestions([])
      }
      else{
        setSuggestions(data)
      }
    }
    getSuggestions();
   },[inputValue])

  return (
    <div className="mt-8 flex flex-col gap-4">

      <div className="flex  items-center gap-4">
        <div className="flex-1 rounded-2xl border border-white/10 bg-black/20 px-4 py-4">

        <div className="flex items-center gap-3">
          <Search className="text-gray-300" />
          <input
            type="text"
            placeholder="Search city..."
            className="w-full bg-transparent text-white outline-none placeholder:text-gray-300"
            value={inputValue}
            onChange={(e)=>setInputValue(e.target.value)}
          />
        </div>

      </div>

      <button className="rounded-2xl bg-red-500 px-6 py-4 font-semibold transition-all duration-300 hover:bg-red-600"
      onClick={handleSubmit}
      >
        Search
      </button>
      </div>

      <div className="space-y-2">
        
        {suggestions.map((city)=>(
          <div
          key={`${city.lat}-${city.lon}`}
          className="cursor-pointer rounded-xl bg-white/10 p-3 hover:bg-white/20"
          onClick={()=>{
            setInputValue(city.name)
            handleSearch(city.name)
            setSuggestions([])
          }}
          >
            <p className="text-white font-semibold">{city.name}</p>
            <p className="text-sm text-gray-300">{city.state ? `${city.state}`:""}
              {city.country}
            </p>
          </div>
        ))}
         
      </div>

    </div>
  );
};

export default SearchBar;
