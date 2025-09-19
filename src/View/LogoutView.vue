<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <h3 class="text-center">User Logout</h3>
          </div>
          <div class="card-body text-center">
            <div v-if="currentUser" class="mb-4">
              <h5>Current User Information:</h5>
              <div class="alert alert-info">
                <p><strong>Email:</strong> {{ currentUser.email }}</p>
                <p><strong>User ID:</strong> {{ currentUser.uid }}</p>
                <p><strong>Created:</strong> {{ formatDate(currentUser.metadata.creationTime) }}</p>
                <p><strong>Last Sign In:</strong> {{ formatDate(currentUser.metadata.lastSignInTime) }}</p>
              </div>
            </div>
            
            <div v-if="!currentUser" class="alert alert-warning">
              <p>No user currently logged in</p>
            </div>
            
            <button 
              v-if="currentUser" 
              @click="logout" 
              class="btn btn-danger me-2"
              :disabled="isLoading"
            >
              <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
              {{ isLoading ? 'Logging out...' : 'Logout' }}
            </button>
            
            <router-link to="/FireLogin" class="btn btn-primary">
              Back to Login
            </router-link>
            
            <div v-if="message" class="alert alert-success mt-3">
              {{ message }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAuth, signOut, onAuthStateChanged } from 'firebase/auth'
import { useRouter } from 'vue-router'

const auth = getAuth()
const router = useRouter()
const currentUser = ref(null)
const message = ref('')
const isLoading = ref(false)

// Monitor user authentication state
onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    currentUser.value = user
    if (user) {
      console.log('Current logged in user:', user)
      console.log('User email:', user.email)
      console.log('User ID:', user.uid)
    } else {
      console.log('No user logged in')
    }
  })
})

// Format date function
const formatDate = (dateString) => {
  if (!dateString) return 'Unknown'
  return new Date(dateString).toLocaleString('en-US')
}

// Logout function
const logout = async () => {
  isLoading.value = true
  try {
    await signOut(auth)
    message.value = 'Logout successful!'
    console.log('User successfully logged out')
    
    // Redirect to login page after 2 seconds
    setTimeout(() => {
      router.push('/FireLogin')
    }, 2000)
  } catch (error) {
    console.error('Logout failed:', error)
    message.value = 'Logout failed, please try again'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.card {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

.card-header {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
  border-radius: 10px 10px 0 0 !important;
}

.btn-danger {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  border: none;
}

.btn-danger:hover {
  background: linear-gradient(135deg, #c82333 0%, #a71e2a 100%);
}
</style>
