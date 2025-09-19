import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../View/HomeView.vue'
import AboutView from '../View/AboutView.vue'
import FirebaseSigninView from '../View/FirebaseSigninView.vue'
import FirebaseRegisterView from '../View/FirebaseRegisterView.vue'
import LogoutView from '../View/LogoutView.vue'
import AddBookView from '../View/AddBookView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView
  },
  {
    path: '/FireLogin',
    name: 'FireLogin',
    component: FirebaseSigninView
  },
  {
    path: '/FireRegister',
    name: 'FireRegister',
    component: FirebaseRegisterView
  },
  {
    path: '/logout',
    name: 'Logout',
    component: LogoutView
  },
  {
    path: '/addbook',
    name: 'AddBook',
    component: AddBookView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router