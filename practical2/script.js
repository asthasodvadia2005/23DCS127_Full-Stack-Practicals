// Hardcoded weather data
const weatherData = {
    "Delhi": "35°C, Hot",
    "Ahmedabad": "38°C, Sunny",
    "Surat": "36°C, Humid",
    "Bangalore": "30°C, Pleasant",
    "Mumbai": "32°C, Humid",
    "Chennai": "34°C, Hot",
    "Kolkata": "33°C, Rainy",
    "Hyderabad": "31°C, Cloudy" 
 };
  
  // Event listener for button click
  document.getElementById("getWeatherBtn").addEventListener("click", () => {
    const cityInput = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("weatherResult");
  
    if (cityInput in weatherData) {
      resultDiv.textContent = `Weather in ${cityInput}: ${weatherData[cityInput]}`;
    } else {
      resultDiv.textContent = `Weather data not found for "${cityInput}".`;
    }
  });
  