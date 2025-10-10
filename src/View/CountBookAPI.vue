<template>
  <div id="app">
    <h1>API Counter</h1>
    <button @click="showAPICount">Show API Count</button>
    <p v-if="showCount">Total APIs used in this website: {{ totalAPIs }}</p>
  </div>
  <pre v-if="showCount">{{ apiData }}</pre>
</template>

<script setup>
import { ref } from 'vue'

const showCount = ref(false)
const totalAPIs = ref(0)
const apiData = ref('')

const websiteAPIs = [
  'OpenWeatherMap API (Weather data)',
  'Firebase Cloud Functions - countBooks',
  'Firebase Cloud Functions - addBook',
  'Firebase Authentication API',
  'Firebase Firestore API'
]

const showAPICount = () => {
  showCount.value = true
  totalAPIs.value = websiteAPIs.length

  apiData.value = {
    "totalAPIs": totalAPIs.value
  }
}
</script>