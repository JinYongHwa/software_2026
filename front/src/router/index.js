import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Write from "../views/Write.vue"
import Item from "../views/Item.vue"
import Modify from "../views/Modify.vue"
import Login from "../views/Login.vue"
import Join from "../views/Join.vue"
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path:"/write",
    component:Write
  },
  {
    path:"/article/:no",
    component:Item
  },
  { //글 수정화면
    path:"/article/modify/:no",
    component:Modify
  },
  { //로그인창
    path:"/login",
    component:Login
  },{
    path:"/join",
    component: Join
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
