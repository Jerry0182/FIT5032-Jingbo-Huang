<template>
  <div id="app">
    <h1>Get All Books API</h1>
    <button @click="getAllBooks">Get All Books</button>
    <div v-if="error" class="error">
      <p>{{ error }}</p>
    </div>
  </div>
  <pre v-if="booksData">{{ booksData }}</pre>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const booksData = ref('')
const error = ref('')

const getAllBooks = async () => {
  try {
    error.value = ''
    console.log('Fetching all books...')
    

    const response = await axios.get('https://us-central1-fit5032-wk7-80896.cloudfunctions.net/getAllBooks')
    console.log('Response:', response.data)
    booksData.value = response.data
    
  } catch(e) {
    console.error('Error fetching books: ', e)
    error.value = 'Error fetching books data'
  }
}
</script>

<style scoped>
#app {
  text-align: center;
  padding: 20px;
}

h1 {
  color: #333;
  margin-bottom: 30px;
}

button {
  padding: 12px 24px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 20px;
}

button:hover {
  background-color: #0056b3;
}

pre {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  padding: 20px;
  text-align: left;
  overflow-x: auto;
  white-space: pre-wrap;
}

.error {
  color: #dc3545;
  margin: 20px 0;
}
</style>
