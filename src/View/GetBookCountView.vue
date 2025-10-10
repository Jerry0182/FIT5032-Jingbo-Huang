<template>
  <div>
    <h1>Book Counter</h1>
    <button @click="getBookCount">Get Book Count</button>
    <div v-if="count !== null && !error">
      <p>Total number of books: {{ count }}</p>
    </div>
    <div v-if="error">
      <p>error</p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import axios from 'axios'

export default {
  name: 'GetBookCountView',
  setup() {
    const count = ref(null)
    const error = ref(false)

    const getBookCount = async () => {
      try {
        error.value = false
        count.value = null
        
        // We will cover the URL in 9.4 Write cloud function section
        const response = await axios.get('https://us-central1-fit5032-wk7-80896.cloudfunctions.net/countBooks')
        count.value = response.data.count
      } catch (err) {
        error.value = true
        count.value = null
        console.error('Error getting book count:', err)
      }
    }

    return {
      count,
      error,
      getBookCount
    }
  }
}
</script>

<style scoped>
button {
  padding: 10px 20px;
  font-size: 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin: 10px 0;
}

button:hover {
  background-color: #0056b3;
}

h1 {
  color: #333;
}
</style>
