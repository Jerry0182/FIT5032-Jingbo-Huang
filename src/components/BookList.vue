<template>
  <div>
    <h2>Book List</h2>
    <div v-if="books.length === 0">
      <p>No books available</p>
    </div>
    <ul v-else>
      <li v-for="book in books" :key="book.id">
        <strong>ISBN:</strong> {{ book.isbn }} - <strong>Name:</strong> {{ book.name }}
      </li>
    </ul>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import db from '../firebase/init.js'
import { collection, getDocs } from 'firebase/firestore'

export default {
  name: 'BookList',
  setup() {
    const books = ref([])

    const fetchBooks = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'books'))
        books.value = []
        querySnapshot.forEach((doc) => {
          books.value.push({
            id: doc.id,
            ...doc.data()
          })
        })
      } catch (error) {
        console.error('Error fetching books: ', error)
      }
    }

    onMounted(() => {
      fetchBooks()
    })

    return {
      books,
      fetchBooks
    }
  }
}
</script>
