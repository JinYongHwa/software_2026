import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Write from "../views/Write.vue"
//var Write =require("../views/Write.vue")
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path:"/write",
    component:Write
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
