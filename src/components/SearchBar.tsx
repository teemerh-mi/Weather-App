import React, { useState } from "react";

interface SearchBarProps {
  fetchWeather: (city: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ fetchWeather }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
      setCity("");
    }
  };

  return (
    <form className="flex" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 p-2 border border-gray-300 rounded-lg outline-none border-r-0"
      />
      <button
        className="bg-blue-400 border cursor-pointer p-2 hover:bg-blue-600 border-l-0 rounded-r-lg"
        type="submit"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;