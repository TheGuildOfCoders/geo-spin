// src/api/weather.js
const fetchWeather = async (location) => {
  try {
    const response = await fetch(`http://localhost:3001/api/weather/${encodeURIComponent(location)}`);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(`HTTP error! Status: ${response.status} - ${errorData.error || response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch weather in api/weather.js:", error);
    throw error;
  }
};

export { fetchWeather };