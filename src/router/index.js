import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../View/HomeView.vue'
import AboutView from '../View/AboutView.vue'
import FirebaseSigninView from '../View/FirebaseSigninView.vue'
import FirebaseRegisterView from '../View/FirebaseRegisterView.vue'
import LogoutView from '../View/LogoutView.vue'
import AddBookView from '../View/AddBookView.vue'
import GetBookCountView from '../View/GetBookCountView.vue'
import WeatherView from '../View/WeatherView.vue'
import CountBookAPI from '../View/CountBookAPI.vue'
import GetAllBookAPI from '../View/GetAllBookAPI.vue'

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
  },
  {
    path: '/getbookcount',
    name: 'GetBookCount',
    component: GetBookCountView
  },
  {
    path: '/WeatherCheck',
    name: 'WeatherCheck',
    component: WeatherView
  },
  {
    path: '/CountBookAPI',
    name: 'CountBookAPI',
    component: CountBookAPI
  },
  {
    path: '/GetAllBookAPI',
    name: 'GetAllBookAPI',
    component: GetAllBookAPI
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router