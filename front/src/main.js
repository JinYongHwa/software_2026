import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'
import axios from "axios"

axios.defaults.baseURL="/api"

loadFonts()

//App.vue 파일 가져와서 여러 라이브러리 설정
var app=createApp(App)
  .use(router)
  .use(store)
  .use(vuetify)

//app 에 axios 라이브러리 전역으로 쓸수있게 설정
app.config.globalProperties.$axios=axios
//id=app DIV 에 app 연결
app.mount('#app')
