<template>
  <div class="container">
    <div class="header">
      <h1>WEATHER APP</h1>
    </div>
    <div class="search-bar">
      <input
        type="text"
        v-model="city"
        placeholder="Enter city name"
        class="search-input"
      />
      <button @click="searchByCity" class="search-button">Search</button>
    </div>
    
    <div v-if="weatherData.name">
      <h2>{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
      <h3>{{ Math.round(weatherData.main.temp - 273.15) }}°C</h3>
      <p>{{ weatherData.weather[0].description }}</p>
      <div class="weather-icon">
        <img :src="`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`" 
             :alt="weatherData.weather[0].description">
      </div>
    </div>
    
    <div v-if="!weatherData.name && city">
      <p>No weather data available</p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import axios from 'axios'

export default {
  name: "WeatherView",
  setup() {
    const apiKey = "21437e84ca395707fab22a4b046226f7"
    const city = ref("")
    const weatherData = ref({
      name: "",
      main: { temp: 0 },
      sys: { country: "" },
      weather: [{ description: "" }]
    })

    const searchByCity = async () => {
      try {
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=${apiKey}`)
        weatherData.value = response.data
      } catch (error) {
        console.error("Error fetching weather data:", error)
        weatherData.value = { name: "", main: { temp: 0 }, sys: { country: "" }, weather: [{ description: "" }] }
      }
    }

    const fetchCurrentLocationWeather = async () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords
          const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}`
          try {
            const response = await axios.get(url)
            weatherData.value = response.data
          } catch (error) {
            console.error("Error fetching weather data:", error)
          }
        })
      }
    }

    return {
      city,
      weatherData,
      searchByCity,
      fetchCurrentLocationWeather
    }
  }
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header h1 {
  text-align: center;
  margin-bottom: 30px;
  font-size: 2.5rem;
  color: #333;
}

.search-bar {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
  gap: 10px;
}

.search-input {
  padding: 12px 16px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  width: 300px;
  outline: none;
}

.search-input:focus {
  border-color: #007bff;
}

.search-button {
  padding: 12px 24px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
}

.search-button:hover {
  background-color: #0056b3;
}

h2, h3 {
  text-align: center;
  margin: 15px 0;
}

h2 {
  font-size: 1.8rem;
  color: #333;
}

h3 {
  font-size: 2.2rem;
  color: #007bff;
  font-weight: bold;
}

p {
  text-align: center;
  text-transform: capitalize;
  font-size: 1.2rem;
  color: #666;
  margin: 10px 0;
}

.weather-icon {
  text-align: center;
  margin: 20px 0;
}

.weather-icon img {
  width: 100px;
  height: 100px;
}
</style>
